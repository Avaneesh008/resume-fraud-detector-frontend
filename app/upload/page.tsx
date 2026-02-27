'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, File, X, Loader2, CheckCircle2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const STEPS = [
  "Parsing Document Structure...",
  "Running Face/ID Check...",
  "Analyzing Employment Timeline...",
  "Mass Duplicate Search...",
  "AI Inference Stage..."
];

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [isDragActive, setIsDragActive] = useState(false);

  const startSimulation = async () => {
    if (!file) return;
    setIsUploading(true);
    for (let i = 0; i < STEPS.length; i++) {
      setStepIndex(i);
      await new Promise(r => setTimeout(r, 1000));
    }
    router.push('/results/analysis-001');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-6">
      <AnimatePresence mode="wait">
        {!isUploading ? (
          <motion.div
            key="interface"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-2xl"
          >
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Initialize Fraud Analysis</h1>
              <p className="text-gray-400">Secure transmission for PDF and DOCX documents.</p>
            </div>

            <Card
              onDragOver={(e) => { e.preventDefault(); setIsDragActive(true); }}
              onDragLeave={() => setIsDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragActive(false);
                if (e.dataTransfer.files?.[0]) setFile(e.dataTransfer.files[0]);
              }}
              className={cn(
                "p-16 border-2 border-dashed transition-all duration-300 glass flex flex-col items-center justify-center relative",
                isDragActive ? "border-blue-500 bg-blue-500/10 scale-[1.02]" : "border-white/10 hover:border-white/20"
              )}
            >
              {!file ? (
                <>
                  <div className="mb-6 p-6 rounded-full bg-blue-500/10 text-blue-400 glow-blue">
                    <Upload className="w-12 h-12" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Drag & Drop Resume</h3>
                  <p className="text-sm text-gray-500 mb-8">Supported: .pdf, .docx (Max 10MB)</p>
                  <label className="px-8 py-3 bg-white text-black font-bold rounded-xl cursor-pointer hover:bg-gray-200 transition-colors">
                    Browse Local Files
                    <input type="file" className="hidden" accept=".pdf,.docx" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                  </label>
                </>
              ) : (
                <div className="w-full">
                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 mb-8">
                     <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400">
                        <File className="w-8 h-8" />
                     </div>
                     <div className="flex-1 overflow-hidden">
                        <p className="font-bold truncate">{file.name}</p>
                        <p className="text-xs text-gray-500 uppercase">{(file.size/1024).toFixed(1)} KB • READY</p>
                     </div>
                     <button onClick={() => setFile(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <X className="w-5 h-5 text-gray-400" />
                     </button>
                  </div>
                  <button 
                    onClick={startSimulation}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all glow-blue"
                  >
                    Execute AI Scan
                  </button>
                </div>
              )}
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="processor"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-12 w-full max-w-md"
          >
            <div className="relative w-40 h-40">
               <svg className="w-full h-full -rotate-90">
                  <circle cx="80" cy="80" r="70" className="stroke-white/5 fill-none" strokeWidth="12" />
                  <motion.circle 
                    cx="80" cy="80" r="70" 
                    className="stroke-blue-500 fill-none" 
                    strokeWidth="12" 
                    strokeDasharray="440"
                    initial={{ strokeDashoffset: 440 }}
                    animate={{ strokeDashoffset: 440 - (440 * ((stepIndex + 1) / STEPS.length)) }}
                    transition={{ duration: 0.8 }}
                  />
               </svg>
               <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="w-12 h-12 text-blue-400 animate-spin" />
               </div>
            </div>

            <div className="text-center space-y-4">
               <motion.h4 
                 key={stepIndex}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
               >
                 {STEPS[stepIndex]}
               </motion.h4>
               <div className="flex justify-center gap-1.5">
                  {STEPS.map((_, i) => (
                    <div key={i} className={cn("w-2 h-2 rounded-full transition-colors", i <= stepIndex ? "bg-blue-500" : "bg-white/10")} />
                  ))}
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
