import { AlertTriangle, Lightbulb } from 'lucide-react';

const BottomBoxes = ({ project }) => (
   <>
      {/* Challenges Faced Section */}
      <div className="bg-[#0b1329]/30 border border-slate-800/60 rounded-2xl p-5 shadow-xl relative overflow-hidden group hover:border-red-500/20 transition-all">
         <h2 className="text-md font-bold text-slate-200 mb-3 flex items-center gap-2 pb-2 border-b border-slate-800/60">
            <AlertTriangle className="text-red-400" size={16} /> Challenges
            Faced
         </h2>
         <p className="text-muted text-md leading-relaxed whitespace-pre-line">
            {project.challenges ||
               'Detail the technical hurdles you encountered here.'}
         </p>
      </div>

      {/* Future Improvements & Plans */}
      <div className="bg-[#0b1329]/30 border border-slate-800/60 rounded-2xl p-5 shadow-xl relative overflow-hidden group hover:border-amber-500/20 transition-all">
         <h2 className="text-md font-bold text-slate-200 mb-3 flex items-center gap-2 pb-2 border-b border-slate-800/60">
            <Lightbulb className="text-amber-400" size={16} /> Future Plans
         </h2>
         <p className="text-muted text-md leading-relaxed whitespace-pre-line">
            {project.futurePlans ||
               'Outline future feature additions or optimizations here.'}
         </p>
      </div>
   </>
);

export default BottomBoxes;
