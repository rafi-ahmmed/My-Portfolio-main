import React from 'react';
import { Code2, Cpu, Server, Wrench } from 'lucide-react';
import Image from 'next/image';
import {
   MotionItem,
   MotionStagger,
   SectionHeader,
} from '@/components/common/MotionPrimitives';
import ContainerLayout from '@/components/layout/ContainerLayout';

const skillGroups = [
   {
      title: 'frontend',
      skills: [
         { name: 'HTML', url: 'https://i.ibb.co.com/3m8HYVhz/html-5.png' },
         { name: 'CSS', url: 'https://i.ibb.co.com/PZXj68h5/css-3.png' },
         { name: 'JavaScript', url: 'https://i.ibb.co.com/Xx2Hgv4Z/js.png' },
         {
            name: 'TypeScript',
            url: 'https://i.ibb.co.com/rRGZ6GpG/icons8-typescript-96.png',
         },
         {
            name: 'React.js',
            url: 'https://i.ibb.co.com/b5J9BdF8/react-JS.png',
         },
         {
            name: 'Next.js',
            url: 'https://i.ibb.co.com/vx4g4nPC/icons8-nextjs-100.png',
         },
         {
            name: 'TanStackQuery',
            url: 'https://i.ibb.co.com/VpVKQ5cC/logo-color-600.png',
         },
      ],
   },
   {
      title: 'backend',
      skills: [
         { name: 'Node.js', url: 'https://i.ibb.co.com/qYPZYsLJ/node-js.png' },
         {
            name: 'Express.js',
            url: 'https://i.ibb.co.com/bRQ08t6M/icons8-express-js-100.png',
         },
         {
            name: 'Firebase',
            url: 'https://i.ibb.co.com/yFmpBymN/icons8-firebase-144.png',
         },
         {
            name: 'MongoDB',
            url: 'https://i.ibb.co.com/wF0qmfR5/icons8-mongodb-96.png',
         },
         {
            name: 'Postgresql',
            url: 'https://i.ibb.co.com/bgGHn42B/icons8-postgresql-96.png',
         },
         {
            name: 'Prisma ORM',
            url: 'https://i.ibb.co.com/kd78cRZ/icons8-prisma-orm-100.png',
         },
      ],
   },
   {
      title: 'tools',
      skills: [
         {
            name: 'Git',
            url: 'https://i.ibb.co.com/Vc2tMrx3/icons8-git-144.png',
         },
         {
            name: 'GitHub',
            url: 'https://i.ibb.co.com/yFZnTq3C/icons8-github-120.png',
         },
         {
            name: 'Vercel',
            url: 'https://i.ibb.co.com/xqqn73Cs/icons8-vercel-100.png',
         },
         {
            name: 'Postman',
            url: 'https://i.ibb.co.com/Z1MvP2jf/icons8-postman-inc-96.png',
         },
      ],
   },
];

export default function Skills() {
   return (
      <ContainerLayout id="skills">
         <SectionHeader
            badge="Tech Stack"
            badgeIcon={<Cpu size={13} />}
            title="Technical"
            highlight="Expertise"
            description="I have demonstrated expertise in the following tools and frameworks of modern web technology to build responsive and scalable web applications."
         />

         <MotionStagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {skillGroups.map((group, index) => (
               <MotionItem key={index}>
                  <div className="glass-card group relative flex h-full flex-col items-center overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40">
                     <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-brand-gradient opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

                     <div className="mb-6 flex flex-col items-center">
                        <div className="mb-2.5 rounded-xl border border-amber-500/20 bg-gradient-to-br from-amber-500/15 to-orange-500/15 p-3 text-amber-500 transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:shadow-md">
                           {group?.title === 'frontend' && (
                              <Code2 className="h-5 w-5" />
                           )}
                           {group?.title === 'backend' && (
                              <Server className="h-5 w-5" />
                           )}
                           {group?.title === 'tools' && (
                              <Wrench className="h-5 w-5" />
                           )}
                        </div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-foreground/90">
                           {group.title}
                        </h3>
                     </div>

                     {/* Inner Skills Grid */}
                     <div className="grid w-full grid-cols-3 justify-center gap-2.5 md:grid-cols-2 lg:grid-cols-3">
                        {group.skills.map((skill, idx) => (
                           <div
                              key={idx}
                              className="group/tile flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 p-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/40 hover:bg-white hover:shadow-[0_6px_18px_rgba(245,158,11,0.12)] dark:border-white/8 dark:bg-white/5 dark:shadow-none dark:hover:bg-white/10"
                           >
                              <div className="relative flex h-10 w-10 items-center justify-center">
                                 {skill.url ? (
                                    <Image
                                       width={38}
                                       height={38}
                                       src={skill.url}
                                       alt={skill.name}
                                       className="h-8 w-8 object-contain transition-transform duration-300 group-hover/tile:scale-110"
                                    />
                                 ) : (
                                    <div className="h-8 w-8 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
                                 )}
                              </div>
                              <span className="text-center text-[11px] font-medium text-slate-600 transition-colors group-hover/tile:text-amber-600 dark:text-slate-300 dark:group-hover/tile:text-amber-400 md:text-[12px]">
                                 {skill.name}
                              </span>
                           </div>
                        ))}
                     </div>
                  </div>
               </MotionItem>
            ))}
         </MotionStagger>
      </ContainerLayout>
   );
}
