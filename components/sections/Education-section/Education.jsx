import { Building2, GraduationCap, MapPin } from 'lucide-react';
import React from 'react';
import {
   MotionItem,
   MotionStagger,
   SectionHeader,
} from '@/components/common/MotionPrimitives';
import ContainerLayout from '@/components/layout/ContainerLayout';

const Education = () => {
   return (
      <ContainerLayout id="education">
         <SectionHeader
            badge="Qualifications"
            badgeIcon={<GraduationCap size={14} />}
            title="My Academic"
            highlight="Journey"
         />

         {/* Timeline Content */}
         <MotionStagger className="relative mx-auto max-w-6xl pl-6 md:pl-8">
            {/* Gradient Timeline Line */}
            <div
               aria-hidden="true"
               className="absolute top-2 bottom-2 left-2.5 w-0.5 rounded-full bg-gradient-to-b from-amber-500 to-orange-500/30"
            />

            {/* Diploma Card (Studying) */}
            <MotionItem className="group relative pl-4 sm:pl-6">
               {/* Timeline Node Dot */}
               <div className="absolute -left-[22px] top-6 h-4 w-4 rounded-full border-4 border-background bg-brand-gradient ring-4 ring-amber-500/20 transition-all duration-300 group-hover:scale-125 group-hover:ring-amber-500/40" />

               <div className="glass-card relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 md:p-8">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-brand-gradient opacity-70" />
                  <div className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-amber-500/10 blur-3xl" />

                  {/* Badge with Studying status */}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                     <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                     Studying | 7th Semester (Final Year)
                  </span>

                  <h3 className="mt-3.5 text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400 md:text-2xl">
                     Diploma in Computer Science and Technology
                  </h3>

                  <div className="mt-2 flex items-center gap-2 text-sm font-medium text-muted">
                     <Building2 size={15} className="shrink-0 text-amber-500" />
                     <span>Institute of Information Technology, Bogura</span>
                  </div>

                  {/* Info Row */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-4 text-xs text-slate-600 dark:border-white/10 dark:text-slate-300">
                     <span className="rounded-lg border border-slate-200/80 bg-white/80 px-3 py-1.5 font-medium dark:border-white/10 dark:bg-white/5">
                        Start Year:{' '}
                        <span className="font-semibold text-amber-600 dark:text-amber-400">
                           2022
                        </span>
                     </span>
                     <span className="rounded-lg border border-slate-200/80 bg-white/80 px-3 py-1.5 font-medium dark:border-white/10 dark:bg-white/5">
                        Passing Year:{' '}
                        <span className="text-slate-400 dark:text-amber-400/60">
                           —
                        </span>
                     </span>
                     <span className="flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/80 px-3 py-1.5 font-medium dark:border-white/10 dark:bg-white/5">
                        <MapPin
                           size={13}
                           className="text-amber-600 dark:text-amber-400"
                        />
                        Bogura, Bangladesh
                     </span>
                  </div>
               </div>
            </MotionItem>
         </MotionStagger>
      </ContainerLayout>
   );
};

export default Education;
