'use client';

import { ExternalLink, List } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { MotionItem } from '@/components/common/MotionPrimitives';
import { Badge } from '@/components/ui/badge';

const ProjectCard = ({ project }) => {
   return (
      <MotionItem className="h-full">
         <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="glass-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-0 transition-colors duration-300 hover:border-amber-500/40"
         >
            {/* Subtle Gradient Top Accent on Hover */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 bg-brand-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Project Image Wrapper */}
            <Link href={`/projects/${project.id}`} className="block">
               <div className="relative bg-white/60 p-2.5 transition-colors duration-300 dark:bg-white/[0.02]">
                  <div className="relative aspect-video cursor-pointer overflow-hidden rounded-xl border border-slate-200/70 shadow-sm dark:border-white/10">
                     <Image
                        src={project?.image}
                        alt={project?.title}
                        fill
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                     />
                     <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
               </div>
            </Link>

            {/* Project Content */}
            <div className="flex grow flex-col p-5">
               <div className="mb-3 flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                     {project?.title}
                  </h3>

                  <Badge
                     variant="outline"
                     className="shrink-0 border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400"
                  >
                     {project?.type}
                  </Badge>
               </div>

               <p className="mb-5 line-clamp-3 text-[14px] font-medium leading-relaxed text-muted dark:font-normal">
                  {project?.description}
               </p>

               {/* Tech Tags */}
               <div className="mb-6 flex flex-wrap gap-1.5">
                  {project?.tags?.map((tag, i) => (
                     <span
                        key={i}
                        className="rounded-md border border-slate-200/80 bg-white/80 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                     >
                        {tag}
                     </span>
                  ))}
               </div>

               {/* Buttons Row */}
               <div className="mt-auto flex items-center gap-2.5">
                  <a
                     href={project?.liveLink}
                     target="_blank"
                     rel="noopener noreferrer"
                     title="Live Demo"
                     className="bg-brand-gradient flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-white shadow-[0_6px_18px_rgba(249,115,22,0.25)] transition-all duration-300 hover:opacity-95 hover:shadow-[0_8px_22px_rgba(249,115,22,0.4)] active:scale-95"
                  >
                     <ExternalLink size={14} /> Live
                  </a>

                  <Link
                     href={`/projects/${project.id}`}
                     title="Details"
                     className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-amber-500/25 bg-amber-500/8 py-2.5 text-xs font-semibold text-amber-700 transition-all duration-300 hover:border-amber-500/50 hover:bg-amber-500/15 active:scale-95 dark:text-amber-400"
                  >
                     <List size={14} /> Details
                  </Link>
               </div>
            </div>
         </motion.div>
      </MotionItem>
   );
};

export default ProjectCard;
