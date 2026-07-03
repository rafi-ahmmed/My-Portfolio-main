import ContainerLayout from '@/components/layout/ContainerLayout';
import { Building2, GraduationCap, MapPin } from 'lucide-react';
import React from 'react';

const Education = () => {
   return (
      <ContainerLayout id="education">
         {/* Section Header */}
         <div className="flex flex-col items-center justify-center text-center mb-12">
            <div className="flex items-center gap-2.5 bg-amber-500/10 text-amber-500 px-4 py-1.5 rounded-full border border-amber-500/20 text-xs font-bold uppercase tracking-widest mb-3">
               <GraduationCap size={14} /> Qualifications
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight">
               My Academic <span className="text-amber-500">Journey</span>
            </h2>
            <div className="w-16 h-1 bg-amber-500 rounded-full mt-3" />
         </div>

         {/* Timeline Content */}
         <div className="relative border-l border-slate-800 ml-4 md:ml-6 space-y-10">
            {/* Diploma Card (Studying) */}
            <div className="relative pl-6 sm:pl-8 group">
               {/* Timeline Node dot */}
               <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-amber-500 border-4 border-[#030712] ring-4 ring-amber-500/20 group-hover:scale-125 group-hover:ring-amber-500/40 transition-all duration-300" />

               <div className="bg-[#0b1329]/40 border border-slate-800/80 rounded-2xl p-5 md:p-6 hover:border-amber-500/30 transition-all duration-300 shadow-xl backdrop-blur-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

                  {/* Badge with Studying status */}
                  <span className="inline-block text-[10px] bg-amber-500/10 text-amber-500 px-2.5 py-2 rounded-full uppercase tracking-wider font-bold border border-amber-500/20">
                     Studying | 7th Semester (Final Year)
                  </span>

                  <h3 className="text-lg md:text-2xl font-bold text-slate-200 mt-3 group-hover:text-amber-400 transition-colors">
                     Diploma in Computer Science and Technology
                  </h3>

                  <div className="flex items-center gap-2 text-slate-400 text-sm font-medium mt-1.5">
                     <Building2 size={15} className="text-amber-500/70" />
                     <span>Institute of Information Technology, Bogura</span>
                  </div>

                  {/* Info Row (Start Year & Expected Passing Year placeholders) */}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-5 pt-3 border-t border-slate-800/60">
                     <span className="bg-slate-900/60 border border-slate-800/80 px-2.5 py-1 rounded-md text-slate-300 font-medium">
                        Start Year: <span className="text-amber-400">2022</span>
                     </span>
                     <span className="bg-slate-900/60 border border-slate-800/80 px-2.5 py-1 rounded-md text-slate-300 font-medium">
                        Passing Year:{' '}
                        <span className="text-amber-400/50">—</span>{' '}
                        {/* আপনি চাইলে এখানে Expected Year বসাতে পারেন */}
                     </span>
                     <span className="flex items-center gap-1.5 bg-slate-900/60 border border-slate-800/80 px-2.5 py-1 rounded-md">
                        <MapPin size={13} className="text-amber-400" />
                        Bogura, Bangladesh
                     </span>
                  </div>
               </div>
            </div>
         </div>
      </ContainerLayout>
   );
};

export default Education;
