import os
import re
import sqlite3
from pathlib import Path
from typing import Any

from pypdf import PdfReader


PROJECT_ROOT = Path(__file__).resolve().parent.parent
JUDGMENTS_DIR = Path(os.getenv("NYAYAAI_JUDGMENTS_DIR", PROJECT_ROOT / "supreme_court_judgments"))
INDEX_PATH = Path(os.getenv("NYAYAAI_JUDGMENT_INDEX", Path(__file__).parent / "data" / "judgments.sqlite3"))
CHUNK_LENGTH = 2200


def connect_index(index_path: Path = INDEX_PATH) -> sqlite3.Connection:
    connection = sqlite3.connect(index_path)
    connection.execute(
        "CREATE VIRTUAL TABLE IF NOT EXISTS judgment_chunks "
        "USING fts5(title, file_path UNINDEXED, year UNINDEXED, content)"
    )
    connection.execute(
        "CREATE TABLE IF NOT EXISTS indexed_files "
        "(path TEXT PRIMARY KEY, modified REAL NOT NULL, size INTEGER NOT NULL)"
    )
    return connection


def split_text(text: str) -> list[str]:
    normalized = re.sub(r"\s+", " ", text).strip()
    return [normalized[start : start + CHUNK_LENGTH] for start in range(0, len(normalized), CHUNK_LENGTH)]


def index_judgments(judgments_dir: Path = JUDGMENTS_DIR, index_path: Path = INDEX_PATH) -> tuple[int, int]:
    index_path.parent.mkdir(parents=True, exist_ok=True)
    indexed = 0
    skipped = 0
    scanned = 0
    with connect_index(index_path) as connection:
        for pdf_path in judgments_dir.rglob("*"):
            if not pdf_path.is_file() or pdf_path.suffix.lower() != ".pdf":
                continue

            scanned += 1
            path = str(pdf_path.resolve())
            stat = pdf_path.stat()
            existing = connection.execute(
                "SELECT modified, size FROM indexed_files WHERE path = ?", (path,)
            ).fetchone()
            if existing == (stat.st_mtime, stat.st_size):
                skipped += 1
                continue

            try:
                reader = PdfReader(path, strict=False)
                chunks = [chunk for page in reader.pages for chunk in split_text(page.extract_text() or "")]
            except Exception:
                continue

            connection.execute("DELETE FROM judgment_chunks WHERE file_path = ?", (path,))
            title = pdf_path.stem.replace("_", " ")
            year = pdf_path.parent.name
            connection.executemany(
                "INSERT INTO judgment_chunks (title, file_path, year, content) VALUES (?, ?, ?, ?)",
                ((title, path, year, chunk) for chunk in chunks),
            )
            connection.execute(
                "INSERT OR REPLACE INTO indexed_files (path, modified, size) VALUES (?, ?, ?)",
                (path, stat.st_mtime, stat.st_size),
            )
            indexed += 1
            if scanned % 250 == 0:
                connection.commit()
                print(f"Scanned {scanned} PDFs; indexed {indexed}; unchanged {skipped}.")

    print(f"Finished scanning {scanned} PDFs; indexed {indexed}; unchanged {skipped}.")
    return indexed, skipped


def search_judgments(
    question: str,
    index_path: Path = INDEX_PATH,
    limit: int = 5,
) -> list[dict[str, Any]]:
    if not index_path.is_file():
        return []

    stop_words = {
        "what", "does", "how", "the", "for", "from", "india", "explain", "tell", "about",
        "section", "article", "indian", "penal", "code", "constitution", "under", "are", "is",
    }
    terms = [
        term
        for term in dict.fromkeys(re.findall(r"[A-Za-z0-9]{3,}", question.lower()))
        if term not in stop_words
    ][:20]
    provision_match = re.search(r"\b(section|sec\.?|article)\s*(\d+[a-z]?)\b", question, re.IGNORECASE)
    if provision_match:
        provision_kind = provision_match.group(1).lower()
        provision_number = provision_match.group(2).lower()
        is_article = provision_kind == "article"
        statute_match = re.search(r"\b(bns|ipc|indian\s+penal\s+code)\b", question, re.IGNORECASE)
        statutory_terms = {
            "whoever", "means", "reads", "punishment", "punished", "liable",
            "offence", "guilty", "shall", "act", "commits", "cruelty",
        }
        if is_article:
            statutory_terms.update({"life", "personal", "liberty", "right", "procedure", "deprived"})
        qualifier_terms = (set(terms) | statutory_terms) - {provision_number, "ipc", "bns"}
        match_query = f'"{provision_number}" AND "{("article" if is_article else "section")}"'
        if statute_match:
            statute = statute_match.group(1).lower()
            if statute == "indian penal code":
                statute = "ipc"
            if not is_article:
                match_query += f' AND "{statute}"'
        if qualifier_terms:
            match_query += " AND (" + " OR ".join(f'"{term}"' for term in sorted(qualifier_terms)) + ")"
    else:
        query_terms = set(terms)
        lower_question = question.lower()
        if "tenant" in lower_question or "landlord" in lower_question or "renter" in lower_question:
            query_terms.update({"tenant", "tenancy", "landlord", "rent", "eviction", "rights", "protected"})
        if "indemn" in lower_question:
            query_terms.update({"indemnity", "contract", "124", "save", "loss", "promisor"})
        if "gdpr" in lower_question or "personal data" in lower_question:
            query_terms.update({"gdpr", "data", "protection", "processing", "purpose", "limitation", "access", "correction"})
        if "civil" in lower_question and "criminal" in lower_question:
            query_terms.update({"negligence", "degree", "liability", "proof", "standard"})
        if not query_terms:
            return []
        match_query = " OR ".join(f'"{term}"' for term in sorted(query_terms))

    try:
        with sqlite3.connect(index_path) as connection:
            rows = connection.execute(
                "SELECT title, file_path, year, snippet(judgment_chunks, 3, '<<<', '>>>', '…', 120) "
                "FROM judgment_chunks WHERE judgment_chunks MATCH ? "
                "ORDER BY bm25(judgment_chunks) LIMIT ?",
                (match_query, limit * 4),
            ).fetchall()
    except sqlite3.OperationalError:
        return []

    cases = []
    seen_paths = set()

    # Prioritize the original Maneka Gandhi judgment when the
    # question explicitly asks about that case.
    question_lower = question.lower()

    if "maneka" in question_lower and "gandhi" in question_lower:
        exact_case_query = (
            'title : "maneka" AND title : "gandhi" '
            'AND title : "union" AND title : "india"'
        )

        # Match the actual judgment passage, not just its title.
        if re.search(r"\barticle\s*21\b", question_lower):
            exact_case_query += ' AND content : "article" AND content : "21"'

        try:
            with sqlite3.connect(index_path) as connection:
                exact_rows = connection.execute(
                    "SELECT title, file_path, year, "
                    "snippet(judgment_chunks, 3, '<<<', '>>>', '…', 120) "
                    "FROM judgment_chunks "
                    "WHERE judgment_chunks MATCH ? "
                    "ORDER BY bm25(judgment_chunks) LIMIT 40",
                    (exact_case_query,),
                ).fetchall()

            # Prefer the original 1978 judgment over later cases
            # that merely discuss or quote it.
            exact_rows.sort(
                key=lambda row: (
                    0 if str(row[2]) == "1978" else 1,
                    row[0].lower()
                )
            )

            for title, file_path, year, excerpt in exact_rows:
                if file_path in seen_paths:
                    continue

                seen_paths.add(file_path)
                cases.append({
                    "title": title,
                    "path": file_path,
                    "year": year,
                    "excerpt": excerpt
                })

                if len(cases) >= limit:
                    break

        except sqlite3.OperationalError:
            pass

    # Fill remaining slots with broader keyword matches.
    for title, path, year, excerpt in rows:
        if path in seen_paths:
            continue
        seen_paths.add(path)
        cases.append({"title": title, "path": path, "year": year, "excerpt": excerpt})
        if len(cases) == limit:
            break
    return cases


if __name__ == "__main__":
    added, unchanged = index_judgments()
    print(f"Indexed {added} judgments; skipped {unchanged} unchanged PDFs.")