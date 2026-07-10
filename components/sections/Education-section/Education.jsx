import ContainerLayout from '@/components/layout/ContainerLayout';
import { Building2, GraduationCap, MapPin } from 'lucide-react';
import React from 'react';

const Education = () => {
   return (
      <ContainerLayout id="education">
         {/* Section Header */}
         <div className="flex flex-col items-center justify-center text-center mb-12">
            <div className="flex items-center gap-2.5 bg-amber-500/10 text-amber-600 dark:text-amber-500 px-4 py-1.5 rounded-full border border-amber-500/20 text-xs font-bold uppercase tracking-widest mb-3">
               <GraduationCap size={14} /> Qualifications
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
               My Academic <span className="text-amber-500">Journey</span>
            </h2>
            <div className="w-16 h-1 bg-amber-500 rounded-full mt-3" />
         </div>

         {/* Timeline Content */}
         <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 md:ml-6 space-y-10">
            {/* Diploma Card (Studying) */}
            <div className="relative pl-6 sm:pl-8 group">
               {/* Timeline Node dot - Dynamic ring color for light/dark */}
               <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-amber-500 border-4 border-white dark:border-slate-950 ring-4 ring-amber-500/20 group-hover:scale-125 group-hover:ring-amber-500/40 transition-all duration-300" />

               {/* Card Background - Matched with Project Card style */}
               <div className="bg-slate-100/80 dark:bg-gray-900 border border-slate-200/60 dark:border-border rounded-2xl p-5 md:p-6 hover:border-amber-500/30 dark:hover:border-amber-500/30 transition-all duration-300 shadow-[0_4px_25px_rgba(0,0,0,0.03)] dark:shadow-xl dark:shadow-black/40 backdrop-blur-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

                  {/* Badge with Studying status */}
                  <span className="inline-block text-[10px] bg-amber-500/10 text-amber-600 dark:text-amber-500 px-2.5 py-1 rounded-full uppercase tracking-wider font-bold border border-amber-500/20">
                     Studying | 7th Semester (Final Year)
                  </span>

                  <h3 className="text-lg md:text-2xl font-bold text-foreground mt-3 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                     Diploma in Computer Science and Technology
                  </h3>

                  <div className="flex items-center gap-2 text-muted text-sm font-medium mt-1.5">
                     <Building2 size={15} className="text-amber-500/70" />
                     <span>Institute of Information Technology, Bogura</span>
                  </div>

                  {/* Info Row (Tags) - Eye-soothing Contrast */}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400 mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800/60">
                     <span className="bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800/50 px-2.5 py-1 rounded-md text-slate-600 dark:text-slate-300 font-medium">
                        Start Year:{' '}
                        <span className="text-amber-600 dark:text-amber-400 font-semibold">
                           2022
                        </span>
                     </span>
                     <span className="bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800/50 px-2.5 py-1 rounded-md text-slate-600 dark:text-slate-300 font-medium">
                        Passing Year:{' '}
                        <span className="text-slate-400 dark:text-amber-400/50">
                           —
                        </span>
                     </span>
                     <span className="flex items-center gap-1.5 bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800/50 px-2.5 py-1 rounded-md text-slate-600 dark:text-slate-300">
                        <MapPin
                           size={13}
                           className="text-amber-600 dark:text-amber-400"
                        />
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
