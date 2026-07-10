import React from 'react';
import { Code2, Server, Wrench } from 'lucide-react';
import Image from 'next/image';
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
         {/* Heading section */}
         <div className="mb-12 flex flex-col items-center justify-center text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
               Technical <span className="text-amber-500">Expertise</span>
            </h2>
            <div className="h-1 w-20 bg-amber-500 rounded-full mb-6"></div>
            <p className="text-muted max-w-2xl leading-relaxed text-base md:text-lg">
               I have demonstrated expertise in the following tools and
               frameworks of modern web technology to build responsive and
               scalable web applications.
            </p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillGroups.map((group, index) => (
               /* Outer Card Group - Fixed Gray Base for Light Mode */
               <div
                  key={index}
                  className="bg-slate-100/80 dark:bg-gray-900 border border-slate-200/60 dark:border-border rounded-2xl p-5 flex flex-col items-center shadow-[0_4px_25px_rgba(0,0,0,0.03)] dark:shadow-xl dark:shadow-black/40 transition-all duration-300 hover:scale-[1.01]"
               >
                  <div className="flex flex-col items-center mb-6">
                     {/* Dynamic Header Icon Badge */}
                     <div className="p-2.5 bg-slate-200/60 dark:bg-slate-800 text-slate-700 dark:text-white rounded-xl mb-2 transition-colors">
                        {group?.title === 'frontend' && (
                           <Code2 className="w-5 h-5" />
                        )}
                        {group?.title === 'backend' && (
                           <Server className="w-5 h-5" />
                        )}
                        {group?.title === 'tools' && (
                           <Wrench className="w-5 h-5" />
                        )}
                     </div>
                     <h3 className="text-foreground font-bold tracking-wider uppercase text-xs opacity-80">
                        {group.title}
                     </h3>
                  </div>

                  {/* Inner Skills Grid */}
                  <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-2.5 w-full justify-center">
                     {group.skills.map((skill, idx) => (
                        /* Micro Skill Card - Pure White in light mode, dark slate inside dark mode */
                        <div
                           key={idx}
                           className="bg-white dark:bg-gray-800/30 border border-slate-200/80 dark:border-slate-800/50 p-2.5 rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-amber-500/30 dark:hover:border-amber-500/30 transition-all duration-300 group shadow-[0_2px_8px_rgba(0,0,0,0.02)] dark:shadow-none"
                        >
                           <div className="w-10 h-10 flex items-center justify-center relative">
                              {skill.url ? (
                                 <Image
                                    width={38}
                                    height={38}
                                    src={skill.url}
                                    alt={skill.name}
                                    className="w-8 h-8 object-contain group-hover:scale-110 transition-transform duration-300"
                                 />
                              ) : (
                                 <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
                              )}
                           </div>
                           <span className="text-[11px] md:text-[12px] text-slate-600 dark:text-slate-300 font-medium text-center group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                              {skill.name}
                           </span>
                        </div>
                     ))}
                  </div>
               </div>
            ))}
         </div>
      </ContainerLayout>
   );
}
