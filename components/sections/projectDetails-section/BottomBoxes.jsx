import React from 'react';
import { AlertTriangle, Lightbulb } from 'lucide-react';

const BottomBoxes = ({ project }) => (
   <>
      {/* Challenges Faced Section */}
      <div className="bg-slate-100/80 dark:bg-gray-900 border border-slate-200/60 dark:border-border rounded-2xl p-5 shadow-[0_4px_25px_rgba(0,0,0,0.03)] dark:shadow-xl dark:shadow-black/40 relative overflow-hidden group hover:border-red-500/30 dark:hover:border-red-500/20 transition-all duration-300">
         <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-3 flex items-center gap-2 pb-2 border-b border-slate-200/80 dark:border-slate-800/60">
            <AlertTriangle
               className="text-red-500 dark:text-red-400"
               size={16}
            />{' '}
            Challenges Faced
         </h2>
         <p className="text-slate-600 dark:text-muted text-sm md:text-[14px] leading-relaxed whitespace-pre-line">
            {project.challenges ||
               'Detail the technical hurdles you encountered here.'}
         </p>
      </div>

      {/* Future Improvements & Plans */}
      <div className="bg-slate-100/80 dark:bg-gray-900 border border-slate-200/60 dark:border-border rounded-2xl p-5 shadow-[0_4px_25px_rgba(0,0,0,0.03)] dark:shadow-xl dark:shadow-black/40 relative overflow-hidden group hover:border-amber-500/30 dark:hover:border-amber-500/20 transition-all duration-300">
         <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-3 flex items-center gap-2 pb-2 border-b border-slate-200/80 dark:border-slate-800/60">
            <Lightbulb
               className="text-amber-600 dark:text-amber-400"
               size={16}
            />{' '}
            Future Plans
         </h2>
         <p className="text-slate-600 dark:text-muted text-sm md:text-[14px] leading-relaxed whitespace-pre-line">
            {project.futurePlans ||
               'Outline future feature additions or optimizations here.'}
         </p>
      </div>
   </>
);

export default BottomBoxes;
