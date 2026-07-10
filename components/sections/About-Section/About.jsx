import React from 'react';
import { BookOpen, Code, Heart, Laptop } from 'lucide-react';
import ContainerLayout from '../../layout/ContainerLayout';
import AboutVisuals from './AboutVisuals';

export default function About() {
   return (
      <ContainerLayout id="about">
         <div>
            {/* Section Header */}
            <div className="mb-12 text-center md:text-left ">
               <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 ">
                  About <span className="text-amber-500">Me</span>
               </h2>
               <div className="h-1 w-20 bg-amber-500 rounded-full mb-8 md:mx-0 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
               {/* Left Side: Text Content */}
               <div className="space-y-6">
                  <p className="text-muted text-base md:text-lg dark:font-normal font-medium leading-relaxed mb-8 max-w-2xl text-justify md:text-left">
                     Hi there! I'm{' '}
                     <strong className="font-semibold text-shadow-slate-950 text-foreground">
                        Rafi Ahmmed
                     </strong>
                     , a Full Stack Developer specializing in the{' '}
                     <strong className="font-semibold text-foreground">
                        MERN Stack, Next.js, Prisma, and PostgreSQL
                     </strong>
                     . My journey in programming began with a curiosity to learn
                     how things work on the web, and it has grown into a passion
                     for building modern, scalable web applications that are
                     reliable and user-friendly. I enjoy solving real-world
                     problems, continuously learning new technologies, and
                     creating meaningful digital experiences with attention to
                     detail.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                     {/* Education Info */}
                     <div className="flex items-start gap-4 p-4 bg-slate-100/90 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 rounded-2xl hover:border-amber-500/30 dark:hover:border-amber-500/30 transition-all shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] dark:shadow-none group">
                        <div className="p-3 bg-amber-500/10 rounded-xl text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all shrink-0">
                           <BookOpen size={24} />
                        </div>
                        <div>
                           <h4 className="text-slate-800 dark:text-white font-bold mb-1">
                              Education
                           </h4>
                           <p className="text-slate-500 dark:text-slate-400 text-sm font-medium dark:font-normal">
                              Diploma in Computer Science & Technology
                           </p>
                        </div>
                     </div>

                     {/* Passion Info */}
                     <div className="flex items-start gap-4 p-4 bg-slate-100/90 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 rounded-2xl hover:border-amber-500/30 dark:hover:border-amber-500/30 transition-all shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] dark:shadow-none group">
                        <div className="p-3 bg-amber-500/10 rounded-xl text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all shrink-0">
                           <Heart size={24} />
                        </div>
                        <div>
                           <h4 className="text-slate-800 dark:text-white font-bold mb-1">
                              Hobbies
                           </h4>
                           <p className="text-slate-500 dark:text-slate-400 text-sm font-medium dark:font-normal">
                              Traveling, Bike riding
                           </p>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Right Side: Visual Display */}
               <AboutVisuals />
            </div>
         </div>
      </ContainerLayout>
   );
}
