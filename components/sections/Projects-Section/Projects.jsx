import { FolderKanban } from 'lucide-react';
import { Suspense } from 'react';
import { SectionHeader } from '@/components/common/MotionPrimitives';
import projects from '@/data/project.json';
import ContainerLayout from '../../layout/ContainerLayout';
import ProjectList from './ProjectList';

export default function Projects() {
   return (
      <ContainerLayout id="projects">
         <div>
            <SectionHeader
               badge="Portfolio"
               badgeIcon={<FolderKanban size={13} />}
               title="My Creative"
               highlight="Projects"
               description="A selection of my recent works where I've applied my MERN stack and Next.js skills to solve real-world problems."
            />

            <Suspense
               fallback={
                  <div className="py-10 text-center text-muted">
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
