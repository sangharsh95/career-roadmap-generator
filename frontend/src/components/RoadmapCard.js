"use client";
import { CheckCircle2, ChevronRight, Calendar, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RoadmapCard({ roadmap, onDelete, isHistoryView = false }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden group"
    >
      <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-500 to-emerald-400"></div>
      
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">{roadmap.targetRole}</h2>
          <div className="flex flex-wrap gap-2 text-sm">
            <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
              Exp: {roadmap.experienceLevel}
            </span>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20 truncate max-w-[200px]" title={roadmap.currentSkills}>
              Skills: {roadmap.currentSkills}
            </span>
          </div>
        </div>
        
        {isHistoryView && (
          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-1 text-slate-400 text-sm">
              <Calendar size={14} />
              <span>{new Date(roadmap.createdAt).toLocaleDateString()}</span>
            </div>
            {onDelete && (
              <button 
                onClick={() => onDelete(roadmap._id)}
                className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                title="Delete Roadmap"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>
        )}
      </div>

      <div className="mt-8 relative">
        <div className="absolute left-[15px] top-0 bottom-0 w-[2px] bg-slate-700"></div>
        <div className="space-y-6 relative z-10">
          {roadmap.steps.map((step, index) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              key={index} 
              className="flex gap-6 items-start"
            >
              <div className="w-8 h-8 rounded-full bg-slate-800 border-2 border-emerald-500 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                <span className="text-sm font-bold text-emerald-400">{index + 1}</span>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-4 flex-1 border border-slate-700/50 hover:border-slate-600 transition-colors shadow-sm">
                <p className="text-slate-200">{step}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
