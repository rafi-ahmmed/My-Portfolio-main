import { Suspense } from 'react';
import ContainerLayout from '../../layout/ContainerLayout';
import ProjectList from './ProjectList';
import projects from '@/data/project.json';

export default function Projects() {
   return (
      <ContainerLayout id="projects">
         <div>
            {/* Section Heading */}
            <div className="mb-16 flex flex-col items-center justify-center text-center">
               <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  My Creative <span className="text-amber-500">Projects</span>
               </h2>
               <div className="h-1 w-20 bg-amber-500 rounded-full mb-6"></div>
               <p className="text-muted max-w-2xl text-sm md:text-base">
                  A selection of my recent works where I&apos;ve applied my MERN
                  stack skills to solve real-world problems.
               </p>
            </div>

            {/* Suspense Wrapper to optimize loading states if dynamic list switches */}
            <Suspense
               fallback={
                  <div className="text-center text-muted py-10">
                     Loading Projects...
                  </div>
               }
            >
               <ProjectList projects={projects} />
            </Suspense>
         </div>
      </ContainerLayout>
   );
}
