import { AlertTriangle, Lightbulb } from 'lucide-react';
import React from 'react';

const BottomBoxes = ({ project }) => (
   <>
      {/* Challenges Faced Section */}
      <div className="glass-card group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500/40">
         <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500 opacity-70" />
         <h2 className="mb-3 flex items-center gap-2 border-b border-slate-200/80 pb-2 text-sm font-bold text-foreground dark:border-white/10">
            <AlertTriangle
               className="text-orange-500 dark:text-orange-400"
               size={16}
            />{' '}
            Challenges Faced
         </h2>
         <p className="whitespace-pre-line text-sm leading-relaxed text-muted md:text-[14px]">
            {project.challenges ||
               'Detail the technical hurdles you encountered here.'}
         </p>
      </div>

      {/* Future Improvements & Plans */}
      <div className="glass-card group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/40">
         <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-brand-gradient opacity-70" />
         <h2 className="mb-3 flex items-center gap-2 border-b border-slate-200/80 pb-2 text-sm font-bold text-foreground dark:border-white/10">
            <Lightbulb
               className="text-amber-600 dark:text-amber-400"
               size={16}
            />{' '}
            Future Plans
         </h2>
         <p className="whitespace-pre-line text-sm leading-relaxed text-muted md:text-[14px]">
            {project.futurePlans ||
               'Outline future feature additions or optimizations here.'}
         </p>
      </div>
   </>
);

export default BottomBoxes;
