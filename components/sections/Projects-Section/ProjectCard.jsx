'use client';
import { ExternalLink, Layout, List, Server } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'motion/react';
import Link from 'next/link';

const ProjectCard = ({ project }) => {
   return (
      <motion.div
         whileHover={{
            scale: 1.02,
         }}
         transition={{
            duration: 0.1,
            ease: 'easeInOut',
         }}
         className="bg-slate-100/80 dark:bg-gray-900 border border-slate-200/60 dark:border-border p-0 rounded-2xl overflow-hidden shadow-[0_4px_25px_rgba(0,0,0,0.03)] dark:shadow-xl dark:shadow-black/40 hover:border-amber-500/30 dark:hover:border-amber-500/30 transition-all duration-300 flex flex-col group"
      >
         {/* Project Image Wrapper - Fixed Separation for Light Mode */}
         <Link href={`/projects/${project.id}`}>
            <div className="relative p-2.5 bg-white dark:bg-transparent transition-colors duration-300">
               <div className="relative overflow-hidden aspect-video cursor-pointer rounded-xl border border-slate-200/60 dark:border-slate-800/80 shadow-[0_2px_10px_rgba(0,0,0,0.02)] dark:shadow-none">
                  <Image
                     src={project?.image}
                     alt={project?.title}
                     fill
                     className="object-cover object-top "
                     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
               </div>
            </div>
         </Link>

         {/* Project Content */}
         <div className="p-5 flex flex-col grow">
            <div className="flex justify-between items-start mb-3">
               <h3 className="text-lg font-bold text-amber-600 dark:text-amber-500 transition-colors">
                  {project?.title}
               </h3>

               {/* Category Badge */}
               <span className="text-[10px] bg-amber-600/15 dark:bg-amber-500/10 text-amber-700 dark:text-amber-500 px-2.5 py-1 rounded-full uppercase tracking-wider font-bold border border-amber-600/20 dark:border-amber-500/20 shadow-sm shadow-amber-600/5 dark:shadow-none transition-colors">
                  {project?.type}
               </span>
            </div>

            <p className="text-muted dark:font-normal font-medium text-[14px] leading-relaxed mb-5 line-clamp-3">
               {project?.description}
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-1.5 mb-6">
               {project?.tags?.map((tag, i) => (
                  <span
                     key={i}
                     className="text-xs bg-white dark:bg-slate-800/40 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-md border border-slate-200/80 dark:border-slate-800/50 font-medium transition-colors"
                  >
                     {tag}
                  </span>
               ))}
            </div>

            {/* Buttons Row */}
            <div className="mt-auto flex items-center gap-2">
               {/* Live Demo Button */}
               <a
                  href={project?.liveLink}
                  target="_blank"
                  title="Live Demo"
                  className="flex-1 flex items-center justify-center gap-1.5 bg-amber-600/90 hover:bg-amber-600 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold py-2 rounded-lg transition-all text-[11px] shadow-sm"
               >
                  <ExternalLink size={14} /> Live
               </a>

               <a
                  href={`/projects/${project.id}`}
                  title="Details"
                  className="flex-1 flex items-center justify-center gap-1.5 bg-amber-500/5 dark:bg-amber-500/5 border border-amber-500/20 text-amber-600 dark:text-amber-500 hover:bg-amber-500/10 hover:border-amber-500/40 font-semibold py-2 rounded-lg transition-all text-[11px]"
               >
                  <List size={14} /> Details
               </a>
            </div>
         </div>
      </motion.div>
   );
};

export default ProjectCard;
