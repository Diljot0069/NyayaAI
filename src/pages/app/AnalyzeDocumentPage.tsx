import { useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UploadCloud,
  FileText,
  X,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  FileSearch,
  Scale,
  ArrowRight,
  LockKeyhole,
  FileCheck2,
  ScanSearch,
  ChevronRight,
  Zap,
  FileImage,
} from 'lucide-react';
import { analyzeDocument } from '@/lib/ai-service';

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ACCEPTED_TYPES = ['application/pdf'];

const PROCESSING_STAGES = [
  { name: 'Reading document', icon: FileText },
  { name: 'Understanding structure', icon: ScanSearch },
  { name: 'Identifying important clauses', icon: Sparkles },
  { name: 'Checking potential concerns', icon: AlertCircle },
  { name: 'Preparing your explanation', icon: CheckCircle2 },
];

const FEATURES = [
  {
    icon: FileSearch,
    title: 'Understand every clause',
    description: 'Break down complex legal language into clear explanations.',
  },
  {
    icon: ShieldCheck,
    title: 'Spot potential risks',
    description: 'Identify clauses and terms that may deserve closer attention.',
  },
  {
    icon: Scale,
    title: 'Get legal clarity',
    description: 'Explore important provisions and questions to discuss with a lawyer.',
  },
];

export function AnalyzeDocumentPage() {
  const navigate = useNavigate();

  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [processingStage, setProcessingStage] = useState(0);
  const [stageProgress, setStageProgress] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // --------------------------------------------------
  // FILE VALIDATION
  // --------------------------------------------------

  const handleFile = useCallback((selectedFile: File | null) => {
    if (!selectedFile) return;

    if (
      !ACCEPTED_TYPES.includes(selectedFile.type) &&
      !selectedFile.name.match(/\.(pdf|png|jpg|jpeg)$/i)
    ) {
      setError(
        'Unsupported file format. Please choose a PDF, PNG, JPG or JPEG file.'
      );
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError(
        'Your file exceeds the 10MB limit. Please choose a smaller document.'
      );
      return;
    }

    if (selectedFile.size === 0) {
      setError('The selected file is empty.');
      return;
    }

    setError('');
    setFile(selectedFile);
    setUploadProgress(0);

    let progress = 0;

    const interval = window.setInterval(() => {
      progress += 10;
      setUploadProgress(Math.min(progress, 100));

      if (progress >= 100) {
        window.clearInterval(interval);
      }
    }, 80);
  }, []);

  // --------------------------------------------------
  // DRAG AND DROP
  // --------------------------------------------------

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files?.[0] || null);
  }

  function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragActive(true);
  }

  function handleDragLeave(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragActive(false);
  }

  // --------------------------------------------------
  // START REAL AI ANALYSIS
  // --------------------------------------------------

  async function startAnalysis() {
    if (!file || processing) return;

    setProcessing(true);
    setProcessingStage(0);
    setStageProgress(0);
    setError('');

    try {
      // Send the actual selected file to FastAPI.
      const result = await analyzeDocument(
        file,
        (stageName, progress) => {
          const stageIndex = PROCESSING_STAGES.findIndex(
            (stage) => stage.name === stageName
          );

          if (stageIndex >= 0) {
            setProcessingStage(stageIndex);
          }

          setStageProgress(progress);
        }
      );

      // Validate backend response.
      if (
        !result ||
        !result.document ||
        !result.document.id ||
        !result.document.analysis ||
        !Array.isArray(result.pages)
      ) {
        throw new Error(
          'The backend returned incomplete document analysis data.'
        );
      }

      // Generate a unique storage key.
      const storageKey = `nyayaai-analysis-${result.document.id}`;

      // Convert the complete response to JSON.
      const serializedResult = JSON.stringify(result);

      // Save the actual analysis in sessionStorage.
      try {
        sessionStorage.setItem(storageKey, serializedResult);
      } catch {
        throw new Error(
          'The analysis is too large to save in this browser tab. Please try a smaller PDF.'
        );
      }

      // Verify that the analysis was saved.
      const savedResult = sessionStorage.getItem(storageKey);

      if (!savedResult) {
        throw new Error(
          'The document analysis could not be saved. Please try again.'
        );
      }

      const parsedResult = JSON.parse(savedResult);

      if (
        parsedResult?.document?.id !== result.document.id ||
        !parsedResult?.document?.analysis
      ) {
        throw new Error(
          'The saved document analysis could not be verified.'
        );
      }

      console.log('NyayaAI: document analysis saved successfully', {
        id: result.document.id,
        name: result.document.name,
        pages: result.pages.length,
        storageKey,
      });

      // Navigate only after successful storage.
      navigate(`/app/analysis/${result.document.id}`);

    } catch (err) {
      console.error('NyayaAI document analysis failed:', err);

      setProcessing(false);

      setError(
        err instanceof Error
          ? err.message
          : 'We could not analyze this document. Please try again.'
      );
    }
  }

  // --------------------------------------------------
  // RESET UPLOAD
  // --------------------------------------------------

  function resetUpload() {
    setFile(null);
    setUploadProgress(0);
    setError('');
    setProcessing(false);
    setProcessingStage(0);
    setStageProgress(0);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  // --------------------------------------------------
  // FILE SIZE
  // --------------------------------------------------

  const fileSize = file
    ? file.size >= 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
      : `${(file.size / 1024).toFixed(0)} KB`
    : '';

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="min-h-full overflow-x-hidden bg-[#f8f7f3]">
      <div className="mx-auto max-w-[1440px] px-5 py-7 sm:px-8 sm:py-10 lg:px-12">

        {/* PAGE HEADING */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#eadfc9] bg-[#f8f0e3] px-3 py-1.5">
            <Sparkles size={13} className="text-[#b78635]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#986c28]">
              Document intelligence
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#201f1c] sm:text-4xl">
                Understand the fine print.

                <span className="block text-[#a87932]">
                  Make informed decisions.
                </span>
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#79746b] sm:text-base">
                Upload your legal document and let NyayaAI help you
                understand its clauses, identify potential concerns,
                and make sense of complex legal language.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#8a8378]">
              <LockKeyhole size={15} className="text-[#a77b35]" />
              Private document workspace
            </div>
          </div>
        </motion.div>

        {/* ERROR MESSAGE */}

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mb-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3"
            >
              <AlertCircle
                size={18}
                className="mt-0.5 shrink-0 text-rose-600"
              />

              <p className="flex-1 text-sm leading-6 text-rose-800">
                {error}
              </p>

              <button
                type="button"
                onClick={() => setError('')}
                className="text-rose-500 hover:text-rose-700"
                aria-label="Dismiss error"
              >
                <X size={17} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MAIN WORKSPACE */}

        {!processing && (
          <div className="grid items-stretch gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.8fr)]">

            {/* UPLOAD AREA */}

            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="overflow-hidden rounded-[24px] border border-[#e8e1d6] bg-white shadow-[0_12px_40px_rgba(35,29,19,0.045)]"
            >
              <div className="relative overflow-hidden bg-[#201f1c] px-6 py-7 sm:px-9 sm:py-8">

                <div className="pointer-events-none absolute -right-16 -top-32 h-72 w-72 rounded-full border border-[#c59a52]/20" />

                <div className="pointer-events-none absolute -right-5 -top-24 h-52 w-52 rounded-full border border-[#c59a52]/15" />

                <div className="pointer-events-none absolute bottom-0 right-28 h-32 w-32 rounded-full bg-[#b4863e]/10 blur-3xl" />

                <div className="relative flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d0ad70]">
                      Start your analysis
                    </p>

                    <h2 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                      Your document, understood.
                    </h2>

                    <p className="mt-2 max-w-md text-xs leading-6 text-[#c0b9ac] sm:text-sm">
                      Bring your agreement, contract or legal paperwork.
                      We will help you make sense of it.
                    </p>
                  </div>

                  <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#c69a50]/30 bg-[#c69a50]/10 text-[#e5bd72] sm:flex">
                    <Scale size={27} />
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-8">

                {/* NO FILE SELECTED */}

                {!file ? (
                  <>
                    <motion.div
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onClick={() => fileInputRef.current?.click()}
                      animate={{
                        borderColor: dragActive ? '#b78b45' : '#ded6c9',
                        backgroundColor: dragActive ? '#faf4e9' : '#fbfaf7',
                      }}
                      className={`group relative flex min-h-[320px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed px-5 py-10 text-center transition-all sm:min-h-[360px] ${
                        dragActive
                          ? 'scale-[1.005]'
                          : 'hover:border-[#c7a66e]'
                      }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={(e) =>
                          handleFile(e.target.files?.[0] || null)
                        }
                        className="hidden"
                      />

                      <div className="pointer-events-none absolute inset-0 opacity-[0.22]">
                        <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-[#e9d8b7] blur-3xl" />
                        <div className="absolute bottom-4 right-8 h-28 w-28 rounded-full bg-[#eadfc9] blur-3xl" />
                      </div>

                      <motion.div
                        animate={
                          dragActive
                            ? { y: -7, scale: 1.08 }
                            : { y: 0, scale: 1 }
                        }
                        transition={{
                          type: 'spring',
                          stiffness: 240,
                          damping: 14,
                        }}
                        className="relative mb-6"
                      >
                        <div className="flex h-20 w-20 items-center justify-center rounded-[25px] bg-[#211f1b] text-[#e9c47f] shadow-xl shadow-[#201f1c]/15">
                          <UploadCloud size={34} strokeWidth={1.7} />
                        </div>

                        <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#fbfaf7] bg-[#c49748] text-white shadow-md">
                          <PlusIcon />
                        </div>
                      </motion.div>

                      <h3 className="relative font-display text-xl font-bold text-[#25221e]">
                        {dragActive
                          ? 'Drop your document here'
                          : 'Drag and drop your document'}
                      </h3>

                      <p className="relative mt-2 max-w-sm text-sm leading-6 text-[#898276]">
                        Drop your file anywhere in this area, or browse
                        your device to select a document.
                      </p>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          fileInputRef.current?.click();
                        }}
                        className="relative mt-6 inline-flex items-center gap-2 rounded-xl bg-[#201f1c] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 hover:bg-[#39342d] hover:shadow-xl"
                      >
                        <UploadCloud size={17} className="text-[#e8bd70]" />
                        Choose a document
                        <ArrowRight size={15} className="ml-1 text-[#d7b779]" />
                      </button>

                      <div className="relative mt-7 flex flex-wrap items-center justify-center gap-2">
                        {[
                          { label: 'PDF', icon: FileText },
                          { label: 'PNG', icon: FileImage },
                          { label: 'JPG', icon: FileImage },
                          { label: 'JPEG', icon: FileImage },
                        ].map((format) => {
                          const Icon = format.icon;

                          return (
                            <span
                              key={format.label}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#e9e2d7] bg-white px-3 py-2 text-[10px] font-bold tracking-wide text-[#716b61]"
                            >
                              <Icon size={12} className="text-[#b48742]" />
                              {format.label}
                            </span>
                          );
                        })}
                      </div>

                      <p className="relative mt-3 text-[11px] text-[#aaa296]">
                        Maximum file size: 10 MB
                      </p>
                    </motion.div>

                    {/* SAMPLE DOCUMENT */}

                    <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-xl border border-[#eee7dc] bg-[#faf8f3] p-4 sm:flex-row">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#ad813d] shadow-sm">
                          <Sparkles size={18} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-[#39342d]">
                            Want to explore first?
                          </p>

                          <p className="mt-0.5 text-xs text-[#91897e]">
                            Try the sample rental agreement experience.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setError(
                            'The sample agreement is for preview only. Please upload a genuine PDF document for AI analysis.'
                          );
                        }}
                        className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#e4d4b6] bg-white px-4 py-2.5 text-xs font-semibold text-[#986c28] transition-colors hover:border-[#bd9149] hover:bg-[#fffdf9]"
                      >
                        Try sample <ArrowRight size={14} />
                      </button>
                    </div>
                  </>
                ) : (

                  /* FILE SELECTED */

                  <AnimatePresence mode="wait">
                    <motion.div
                      key="file-selected"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="py-5"
                    >
                      <div className="mb-7 text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#edf7f0] text-[#34825b]">
                          <FileCheck2 size={29} />
                        </div>

                        <h3 className="font-display text-xl font-bold text-[#25221e]">
                          Document selected
                        </h3>

                        <p className="mt-2 text-sm text-[#898276]">
                          Your file is ready for the next step.
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[#e8e1d6] bg-[#fbfaf7] p-4 sm:p-5">
                        <div className="flex items-center gap-4">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#211f1b] text-[#e7bd73]">
                            <FileText size={25} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-bold text-[#302c27]">
                              {file.name}
                            </p>

                            <p className="mt-1 text-xs text-[#91897e]">
                              {fileSize} · Document selected
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={resetUpload}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#aaa296] transition-colors hover:bg-rose-50 hover:text-rose-600"
                            aria-label="Remove file"
                          >
                            <X size={18} />
                          </button>
                        </div>

                        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[#e9e4db]">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${uploadProgress}%` }}
                            transition={{ duration: 0.25 }}
                            className="h-full rounded-full bg-gradient-to-r from-[#a77932] to-[#d5b16d]"
                          />
                        </div>

                        <p className="mt-2 text-[11px] text-[#8f887d]">
                          {uploadProgress < 100
                            ? `Preparing document · ${uploadProgress}%`
                            : 'Document validated successfully'}
                        </p>
                      </div>

                      {uploadProgress >= 100 ? (
                        <>
                          <div className="mt-5 rounded-xl border border-[#e9e2d7] bg-white p-4">
                            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#9a783e]">
                              Your analysis will cover
                            </p>

                            <div className="grid gap-3 sm:grid-cols-2">
                              {[
                                'Document type and structure',
                                'Important clauses',
                                'Potential risk indicators',
                                'Plain-language explanation',
                              ].map((item) => (
                                <div
                                  key={item}
                                  className="flex items-center gap-2 text-xs text-[#625c52]"
                                >
                                  <CheckCircle2
                                    size={14}
                                    className="shrink-0 text-[#45936b]"
                                  />
                                  {item}
                                </div>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={startAnalysis}
                            disabled={processing}
                            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#211f1b] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 hover:bg-[#39342d] disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            <Sparkles size={17} className="text-[#e9c47f]" />
                            Start AI analysis
                            <ArrowRight size={16} className="ml-1 text-[#e9c47f]" />
                          </button>
                        </>
                      ) : (
                        <p className="mt-5 text-center text-xs text-[#91897e]">
                          Preparing your document...
                        </p>
                      )}
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </motion.section>

            {/* RIGHT-SIDE FEATURE PANEL */}

            <motion.aside
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="flex flex-col gap-5"
            >
              <div className="overflow-hidden rounded-[24px] bg-[#211f1b] p-6 text-white shadow-[0_12px_35px_rgba(30,25,15,0.1)] sm:p-7">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c49a53]/30 bg-[#c49a53]/10 text-[#e5bd73]">
                    <Scale size={22} />
                  </div>

                  <span className="rounded-full border border-[#c49a53]/30 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#dfbd81]">
                    NyayaAI
                  </span>
                </div>

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d2ad6b]">
                  More than a document reader
                </p>

                <h3 className="mt-3 font-display text-2xl font-bold leading-tight">
                  Clarity behind
                  <br />
                  every clause.
                </h3>

                <p className="mt-3 text-xs leading-6 text-[#c0b9ac]">
                  Turn complicated legal paperwork into information
                  you can actually understand.
                </p>

                <div className="mt-7 space-y-5">
                  {FEATURES.map((feature) => {
                    const Icon = feature.icon;

                    return (
                      <div key={feature.title} className="flex gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#c49a53]/25 bg-[#c49a53]/10 text-[#e5bd73]">
                          <Icon size={17} />
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-white">
                            {feature.title}
                          </p>

                          <p className="mt-1 text-[11px] leading-5 text-[#aaa398]">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* REVIEW CARD */}

              <div className="rounded-2xl border border-[#e9e2d7] bg-white p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f8f0e3] text-[#a77a35]">
                    <ShieldCheck size={19} />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-[#302c27]">
                      Review with confidence
                    </h4>

                    <p className="mt-1 text-[11px] text-[#91897e]">
                      Understand before you decide.
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-[#eee8de] pt-4">
                  <p className="text-[11px] leading-5 text-[#91897e]">
                    AI-generated analysis is for general information.
                    Important legal decisions should be reviewed with
                    a qualified legal professional.
                  </p>
                </div>
              </div>
            </motion.aside>
          </div>
        )}

        {/* PROCESSING SCREEN */}

        <AnimatePresence>
          {processing && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-auto max-w-2xl overflow-hidden rounded-[24px] border border-[#e9e2d7] bg-white shadow-[0_15px_50px_rgba(30,25,15,0.07)]"
            >
              <div className="bg-[#211f1b] px-7 py-9 text-center sm:px-10">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#c49a53]/30 bg-[#c49a53]/10 text-[#e7bd73]"
                >
                  <Sparkles size={29} />
                </motion.div>

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d2ad6b]">
                  Document intelligence
                </p>

                <h2 className="mt-3 font-display text-2xl font-bold text-white">
                  Analyzing your document
                </h2>

                <p className="mt-2 text-sm text-[#bdb5a9]">
                  NyayaAI is working through your document.
                </p>
              </div>

              <div className="p-6 sm:p-9">
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#625c52]">
                    Analysis progress
                  </span>

                  <span className="font-bold tabular-nums text-[#a77932]">
                    {stageProgress}%
                  </span>
                </div>

                <div className="mb-8 h-2 overflow-hidden rounded-full bg-[#eee9e0]">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#a77932] to-[#d5b16d]"
                    animate={{ width: `${stageProgress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>

                <div className="space-y-4">
                  {PROCESSING_STAGES.map((stage, i) => {
                    const isComplete = i < processingStage;
                    const isCurrent = i === processingStage;
                    const Icon = stage.icon;

                    return (
                      <motion.div
                        key={stage.name}
                        animate={{
                          opacity: isComplete || isCurrent ? 1 : 0.4,
                        }}
                        className="flex items-center gap-3"
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            isComplete
                              ? 'bg-[#eaf6ee] text-[#37835c]'
                              : isCurrent
                                ? 'bg-[#f8f0e3] text-[#a77932]'
                                : 'bg-[#f3f1ec] text-[#aaa398]'
                          }`}
                        >
                          {isComplete ? (
                            <CheckCircle2 size={17} />
                          ) : isCurrent ? (
                            <motion.div
                              animate={{ scale: [1, 1.12, 1] }}
                              transition={{
                                duration: 1,
                                repeat: Infinity,
                              }}
                            >
                              <Icon size={17} />
                            </motion.div>
                          ) : (
                            <Icon size={17} />
                          )}
                        </div>

                        <span
                          className={`flex-1 text-sm ${
                            isCurrent
                              ? 'font-semibold text-[#302c27]'
                              : isComplete
                                ? 'text-[#777065]'
                                : 'text-[#aaa398]'
                          }`}
                        >
                          {stage.name}
                        </span>

                        {isComplete && (
                          <CheckCircle2
                            size={15}
                            className="text-[#45936b]"
                          />
                        )}

                        {isCurrent && (
                          <span className="text-[10px] font-bold uppercase tracking-wide text-[#a77932]">
                            In progress
                          </span>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FOOTER */}

        {!processing && (
          <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-[#e9e3d9] pt-5 sm:flex-row">
            <div className="flex items-center gap-2 text-[11px] text-[#969087]">
              <LockKeyhole size={13} className="text-[#ad813d]" />
              Supported formats: PDF, PNG, JPG and JPEG
            </div>

            <p className="text-[10px] text-[#aaa398]">
              NyayaAI provides legal information, not legal representation.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function PlusIcon() {
  return <Zap size={14} />;
}