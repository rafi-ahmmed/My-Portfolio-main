import {
   ArrowLeft,
   CheckCircle2,
   ExternalLink,
   Github,
   Globe,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import ContainerLayout from '@/components/layout/ContainerLayout';
import BottomBoxes from '@/components/sections/projectDetails-section/BottomBoxes';
import { Badge } from '@/components/ui/badge';
import projects from '@/data/project.json';

export default async function ProjectDetailsPage({ params }) {
   const { id } = await params;
   const project = projects.find((p) => p.id === Number(id)) || {};

   return (
      <ContainerLayout className="py-8">
         {/* Back Button */}
         <div className="mb-8">
            <Link
               href="/#projects"
               className="glass-card group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-foreground transition-all hover:border-amber-500/40 hover:text-amber-600 dark:hover:text-amber-400"
            >
               <ArrowLeft
                  size={15}
                  className="text-amber-500 transition-transform group-hover:-translate-x-1"
               />
               Back to Projects
            </Link>
         </div>

         {/* Main Split Section */}
         <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Side: Mockup Image + Challenges & Plans */}
            <div className="space-y-8 lg:sticky lg:top-8 lg:col-span-7">
               <div className="glass-card relative aspect-video w-full overflow-hidden rounded-2xl p-2.5 transition-colors duration-300">
                  <div className="relative h-full w-full overflow-hidden rounded-xl border border-slate-200/70 dark:border-white/10">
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

               <div className="hidden grid-cols-1 gap-5 pt-2 md:grid-cols-2 lg:grid">
                  <BottomBoxes project={project} />
               </div>
            </div>

            {/* Right Side: Title, Desc, Tags, Features, Links */}
            <div className="space-y-6 lg:col-span-5">
               <div>
                  <Badge
                     variant="outline"
                     className="border-amber-500/25 bg-amber-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400"
                  >
                     {project.type || 'Full Stack Project'}
                  </Badge>
                  <h1 className="text-brand-gradient mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
                     {project.title || 'Project Name'}
                  </h1>
               </div>

               <p className="text-sm font-medium leading-relaxed text-muted dark:font-normal md:text-base">
                  {project.description || 'Project description goes here.'}
               </p>

               {/* Technology Stack */}
               <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags?.map((tech, index) => (
                     <span
                        key={index}
                        className="rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-amber-700 dark:text-amber-300"
                     >
                        {tech}
                     </span>
                  ))}
               </div>

               {/* Key Features Section */}
               <div className="border-t border-slate-200/80 pt-5 dark:border-white/10">
                  <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-foreground">
                     Key Features
                  </h3>
                  <ul className="space-y-2.5 text-sm text-muted">
                     {project.features?.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                           <CheckCircle2
                              className="mt-0.5 shrink-0 text-amber-500"
                              size={16}
                           />
                           <span className="font-medium dark:font-normal">
                              {feature}
                           </span>
                        </li>
                     ))}
                  </ul>
               </div>

               {/* Action Buttons */}
               <div className="grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-4 pb-4 dark:border-white/10 lg:grid-cols-3">
                  <a
                     href={project.clientLink || '#'}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="glass-card flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-foreground transition-all hover:border-amber-500/40 hover:text-amber-600 dark:hover:text-amber-400"
                  >
                     <Github size={16} />
                     Client Repo
                  </a>

                  {project.serverLink && (
                     <a
                        href={project.serverLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-card flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-foreground transition-all hover:border-amber-500/40 hover:text-amber-600 dark:hover:text-amber-400"
                     >
                        <Github size={16} />
                        Server Repo
                     </a>
                  )}

                  <a
                     href={project.liveLink || '#'}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="bg-brand-gradient col-span-2 flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow-[0_8px_22px_rgba(249,115,22,0.28)] transition-all hover:opacity-95 lg:col-span-1"
                  >
                     <Globe size={16} />
                     Live Demo
                     <ExternalLink size={12} />
                  </a>
               </div>

               <div className="grid grid-cols-1 gap-6 border-t border-slate-200/80 pt-6 dark:border-white/10 md:grid-cols-2 lg:hidden">
                  <BottomBoxes project={project} />
               </div>
            </div>
         </div>
      </ContainerLayout>
   );
}
