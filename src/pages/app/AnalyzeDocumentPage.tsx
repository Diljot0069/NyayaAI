import { useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileText, X, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { analyzeDocument } from '@/lib/ai-service';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_TYPES = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];

const PROCESSING_STAGES = [
  { name: 'Reading document', icon: FileText },
  { name: 'Understanding structure', icon: FileText },
  { name: 'Identifying important clauses', icon: Sparkles },
  { name: 'Checking potential concerns', icon: AlertCircle },
  { name: 'Preparing your explanation', icon: CheckCircle2 },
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

  const handleFile = useCallback((selectedFile: File | null) => {
    if (!selectedFile) return;

    if (!ACCEPTED_TYPES.includes(selectedFile.type) && !selectedFile.name.match(/\.(pdf|png|jpg|jpeg)$/i)) {
      setError('That file format isn\'t supported yet. Please upload a PDF, PNG, JPG, or JPEG file.');
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError('File size exceeds 10MB. Please upload a smaller file.');
      return;
    }

    setError('');
    setFile(selectedFile);

    // Simulate upload progress
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 80);
  }, []);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files?.[0] || null);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(true);
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(false);
  }

  async function startAnalysis() {
    if (!file) return;
    setProcessing(true);
    setProcessingStage(0);
    setStageProgress(0);

    await analyzeDocument(file.name, (stageName, progress) => {
      const stageIndex = PROCESSING_STAGES.findIndex((s) => s.name === stageName);
      if (stageIndex >= 0) setProcessingStage(stageIndex);
      setStageProgress(progress);
    });

    setProcessing(false);
    navigate('/app/analysis/demo-rental-001');
  }

  function resetUpload() {
    setFile(null);
    setUploadProgress(0);
    setError('');
    setProcessing(false);
    setProcessingStage(0);
    setStageProgress(0);
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-midnight-500 mb-2">Analyze a Legal Document</h1>
        <p className="text-slate-500">
          Upload a document and we'll help you understand what it says, what may deserve attention, and what questions
          you may want to ask.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-2.5 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 mb-5 animate-fade-in">
          <AlertCircle size={18} className="text-rose-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-rose-700">{error}</p>
        </div>
      )}

      {!file && !processing && (
        <>
          {/* Drop zone */}
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-2xl p-10 sm:p-16 text-center cursor-pointer transition-all ${
              dragActive
                ? 'border-indigo-soft bg-indigo-soft/5 scale-[1.01]'
                : 'border-slate-300 hover:border-indigo-soft/50 hover:bg-slate-50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={(e) => handleFile(e.target.files?.[0] || null)}
              className="hidden"
            />
            <motion.div
              animate={dragActive ? { y: -5 } : { y: 0 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-brand-soft mb-5"
            >
              <UploadCloud size={32} className="text-indigo-soft" />
            </motion.div>
            <h3 className="font-display text-lg font-semibold text-midnight-500 mb-2">Drop your document here</h3>
            <p className="text-sm text-slate-500 mb-4">or</p>
            <span className="btn-secondary inline-flex">Browse files</span>
            <div className="mt-6 flex items-center justify-center gap-3 text-xs text-slate-400">
              <span>PDF</span>
              <span>·</span>
              <span>PNG</span>
              <span>·</span>
              <span>JPG</span>
              <span>·</span>
              <span>JPEG</span>
              <span>·</span>
              <span>Max 10MB</span>
            </div>
          </div>

          {/* Try sample button */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500 mb-3">Don't have a document handy?</p>
            <button
              onClick={() => { setFile(new File([''], 'sample-lease.pdf', { type: 'application/pdf' })); }}
              className="btn-ghost text-sm"
            >
              <Sparkles size={16} className="text-indigo-soft" />
              Try with a sample document
            </button>
          </div>
        </>
      )}

      {/* File preview & upload progress */}
      {file && !processing && uploadProgress < 100 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center">
              <FileText size={24} className="text-rose-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-midnight-500 truncate">{file.name}</p>
              <p className="text-xs text-slate-400">{(file.size / 1024).toFixed(0)} KB</p>
            </div>
            <button onClick={resetUpload} className="text-slate-400 hover:text-slate-600">
              <X size={18} />
            </button>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-brand rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${uploadProgress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <p className="text-xs text-slate-400 mt-2">Uploading... {uploadProgress}%</p>
        </motion.div>
      )}

      {/* Ready to analyze */}
      {file && !processing && uploadProgress >= 100 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center">
                <CheckCircle2 size={24} className="text-emerald-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-midnight-500 truncate">{file.name}</p>
                <p className="text-xs text-emerald-600">File validated successfully</p>
              </div>
              <button onClick={resetUpload} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 mb-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Analysis will include</p>
              <ul className="space-y-1.5">
                {['Document classification & type detection', 'Clause segmentation & legal analysis', 'Risk & attention detection', 'Plain-English summary'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <button onClick={startAnalysis} className="btn-primary w-full">
              <Sparkles size={18} />
              Start AI Analysis
            </button>
          </div>
        </motion.div>
      )}

      {/* Processing animation */}
      {processing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card p-8"
        >
          <div className="text-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-brand-soft mb-4"
            >
              <Sparkles size={28} className="text-indigo-soft" />
            </motion.div>
            <h3 className="font-display text-lg font-bold text-midnight-500 mb-1">Analyzing your document</h3>
            <p className="text-sm text-slate-500">This may take a moment...</p>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-6">
            <motion.div
              className="h-full bg-gradient-brand rounded-full"
              animate={{ width: `${stageProgress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* Stages */}
          <div className="space-y-3">
            {PROCESSING_STAGES.map((stage, i) => {
              const isComplete = i < processingStage;
              const isCurrent = i === processingStage;
              const Icon = stage.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0.3 }}
                  animate={{ opacity: isComplete || isCurrent ? 1 : 0.3 }}
                  className="flex items-center gap-3"
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                    isComplete ? 'bg-emerald-50' : isCurrent ? 'bg-indigo-soft/10' : 'bg-slate-100'
                  }`}>
                    {isComplete ? (
                      <CheckCircle2 size={16} className="text-emerald-600" />
                    ) : isCurrent ? (
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }}>
                        <Icon size={16} className="text-indigo-soft" />
                      </motion.div>
                    ) : (
                      <Icon size={16} className="text-slate-400" />
                    )}
                  </div>
                  <span className={`text-sm ${isComplete ? 'text-slate-500' : isCurrent ? 'text-midnight-500 font-medium' : 'text-slate-400'}`}>
                    {stage.name}
                  </span>
                  {isCurrent && (
                    <motion.div
                      className="ml-auto flex gap-1"
                    >
                      {[0, 1, 2].map((j) => (
                        <motion.div
                          key={j}
                          className="w-1.5 h-1.5 rounded-full bg-indigo-soft"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 0.8, repeat: Infinity, delay: j * 0.2 }}
                        />
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
