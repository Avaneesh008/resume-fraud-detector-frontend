'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ShieldCheck, Search, Activity, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function LandingPage() {
  return (
    <div className="relative min-h-[calc(100vh-64px)] flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse delay-700" />

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="z-10 max-w-4xl"
      >
        <span className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8 inline-block">
          Hackathon Edition v1.0
        </span>
        <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tighter bg-gradient-to-br from-white via-white to-white/40 bg-clip-text text-transparent">
          AI Resume <br />
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text">Fraud Detector</span>
        </h1>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          The ultimate defensive layer for modern recruiting. Detect AI-generated resumes, timeline overlaps, and identity mismatches instantly.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/upload" className="group w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:scale-105 transition-all">
            Scan Resume <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-colors backdrop-blur-md">
            System Overview
          </Link>
        </div>
      </motion.div>

      {/* Feature Grid */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 z-10 max-w-6xl w-full"
      >
        <FeatureCard 
          icon={<ShieldCheck className="w-8 h-8 text-blue-400" />}
          title="Deep Verification"
          desc="AI-driven cross-referencing of employment history and digital footprint."
        />
        <FeatureCard 
          icon={<Search className="w-8 h-8 text-purple-400" />}
          title="Duplicate Logic"
          desc="Mass-compare resumes to identify templates and structural duplicates."
        />
        <FeatureCard 
          icon={<Activity className="w-8 h-8 text-emerald-400" />}
          title="Risk Scoring"
          desc="Real-time 0-100 fraud probability score with detailed AI reasoning."
        />
      </motion.div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: any) {
  return (
    <Card className="p-8 glass border-white/5 text-left group hover:border-blue-500/20 transition-all">
      <div className="mb-6 p-3 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-gray-400 leading-relaxed text-sm">{desc}</p>
    </Card>
  );
}
