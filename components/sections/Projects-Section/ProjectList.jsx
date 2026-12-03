import React from 'react';
import { MotionStagger } from '@/components/common/MotionPrimitives';
import ProjectCard from './ProjectCard';

export default async function ProjectList({ projects }) {
   return (
      <MotionStagger className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
         {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
         ))}
      </MotionStagger>
   );
}
