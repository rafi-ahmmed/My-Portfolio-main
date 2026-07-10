import React from 'react';
import {
   ExternalLink,
   Github,
   ArrowLeft,
   CheckCircle2,
   Globe,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

import projects from '@/data/project.json';
import ContainerLayout from '@/components/layout/ContainerLayout';
import BottomBoxes from '@/components/sections/projectDetails-section/BottomBoxes';

export default async function ProjectDetailsPage({ params }) {
   const { id } = await params;
   const project = projects.find((p) => p.id === Number(id)) || {};

   return (
      <ContainerLayout className="py-6">
         {/* Back Button - Fixed text visibility in Light Mode */}
         <div className="mb-8">
            <Link
               href="/#projects"
               className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground hover:text-amber-600 dark:hover:text-amber-500 transition-colors group"
            >
               <ArrowLeft
                  size={16}
                  className="text-amber-600 dark:text-amber-500 transform group-hover:-translate-x-1 transition-transform"
               />
               Back to Projects
            </Link>
         </div>

         {/* ---------------- Main Split Section ---------------- */}
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Side: Mockup Image + Challenges & Plans  */}
            <div className="lg:col-span-7 space-y-8 lg:sticky lg:top-6">
               {/* Project Image - Fixed Background and Separation for Light Mode */}
               <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-800 bg-white dark:bg-[#0b1329]/40 shadow-[0_4px_25px_rgba(0,0,0,0.03)] dark:shadow-2xl p-2.5 transition-colors duration-300">
                  <div className="relative w-full h-full rounded-xl overflow-hidden border border-slate-100 dark:border-slate-900">
                     <Image
                        src={
                           project.image ||
                           'https://images.unsplash.com/photo-1555066931-4365d14bab8c'
                        }
                        alt={project.title || 'Project Banner'}
                        fill
                        className="object-cover object-top"
                        priority
                     />
                  </div>
               </div>

               <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                  <BottomBoxes project={project} />
               </div>
            </div>

            {/* Right Side: Title, Desc, Tags, Features, Links */}
            <div className="lg:col-span-5 space-y-6">
               <div>
                  {/* Badge Category Tag */}
                  <span className="text-[10px] bg-amber-600/15 dark:bg-amber-500/10 text-amber-700 dark:text-amber-500 px-2.5 py-1 rounded-full uppercase tracking-widest font-bold border border-amber-600/20 dark:border-amber-500/20">
                     {project.type || 'Full Stack Project'}
                  </span>
                  <h1 className="text-3xl md:text-4xl font-extrabold text-amber-600 dark:text-amber-500 mt-3 tracking-tight">
                     {project.title || 'Project Name'}
                  </h1>
               </div>

               {/* Brief Description */}
               <p className="text-muted text-sm md:text-base dark:font-normal font-medium leading-relaxed">
                  {project.description || 'Project description goes here.'}
               </p>

               {/* Technology Stack (Dynamic inline tags for light mode compatibility) */}
               <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags?.map((tech, index) => (
                     <span
                        key={index}
                        className="text-xs bg-sky-500/10 dark:bg-sky-500/10 border border-sky-500/20 dark:border-sky-500/20 text-sky-700 dark:text-sky-300 px-3 py-1.5 rounded-lg font-semibold tracking-wide"
                     >
                        {tech}
                     </span>
                  ))}
               </div>

               {/* Key Features Section */}
               <div className="border-t border-slate-200/80 dark:border-slate-800/60 pt-5">
                  <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-3">
                     Key Features
                  </h3>
                  <ul className="space-y-2.5 text-slate-600 dark:text-slate-400 text-sm">
                     {project.features?.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                           <CheckCircle2
                              className="text-amber-600 dark:text-amber-500 shrink-0 mt-0.5"
                              size={16}
                           />
                           <span className="dark:font-normal font-medium">
                              {feature}
                           </span>
                        </li>
                     ))}
                  </ul>
               </div>

               {/* Action Buttons - Fully Dynamic For Both Modes */}
               <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200/80 dark:border-slate-800/60 pb-4">
                  {/* Repo Button */}
                  <a
                     href={project.clientLink || '#'}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="flex-1 flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-slate-600 dark:text-slate-200 hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-500 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all shadow-[0_2px_8px_rgba(0,0,0,0.02)] dark:shadow-lg"
                  >
                     <Github size={16} /> Client Repo
                  </a>

                  {/* Live Button */}
                  <a
                     href={project.liveLink || '#'}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="flex-1 flex items-center justify-center gap-2 bg-amber-600/90 hover:bg-amber-600 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm shadow-amber-600/10 dark:shadow-lg dark:shadow-amber-500/10"
                  >
                     <Globe size={16} /> Live Demo <ExternalLink size={12} />
                  </a>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/60 lg:hidden">
                  <BottomBoxes project={project} />
               </div>
            </div>
         </div>
      </ContainerLayout>
   );
}
