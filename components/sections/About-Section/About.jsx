import { BookOpen, Heart, User } from 'lucide-react';
import React from 'react';
import {
   MotionItem,
   MotionStagger,
   SectionHeader,
} from '@/components/common/MotionPrimitives';
import ContainerLayout from '../../layout/ContainerLayout';
import AboutVisuals from './AboutVisuals';

export default function About() {
   return (
      <ContainerLayout id="about">
         <div>
            <SectionHeader
               badge="Who I Am"
               badgeIcon={<User size={13} />}
               title="About"
               highlight="Me"
               align="left"
            />

            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
               {/* Left Side: Text Content */}
               <MotionStagger className="space-y-6">
                  <MotionItem>
                     <p className="mb-6 max-w-2xl text-justify text-base font-medium leading-relaxed text-muted dark:font-normal md:text-left md:text-lg">
                        Hi there! I&apos;m{' '}
                        <strong className="font-semibold text-foreground">
                           Rafi Ahmmed
                        </strong>
                        , a Full Stack Developer specializing in the{' '}
                        <strong className="text-brand-gradient font-semibold">
                           MERN Stack, Next.js, Prisma, and PostgreSQL
                        </strong>
                        . My journey in programming began with a curiosity to
                        learn how things work on the web, and it has grown into
                        a passion for building modern, scalable web applications
                        that are reliable and user-friendly. I enjoy solving
                        real-world problems, continuously learning new
                        technologies, and creating meaningful digital
                        experiences with attention to detail.
                     </p>
                  </MotionItem>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                     {/* Education Info */}
                     <MotionItem>
                        <div className="glass-card group flex h-full items-start gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40">
                           <div className="shrink-0 rounded-xl bg-gradient-to-br from-amber-500/15 to-orange-500/15 p-3 text-amber-500 transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:shadow-md">
                              <BookOpen size={22} />
                           </div>
                           <div>
                              <h4 className="mb-1 font-bold text-foreground">
                                 Education
                              </h4>
                              <p className="text-sm font-medium text-muted dark:font-normal">
                                 Diploma in Computer Science &amp; Technology
                              </p>
                           </div>
                        </div>
                     </MotionItem>

                     {/* Passion Info */}
                     <MotionItem>
                        <div className="glass-card group flex h-full items-start gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40">
                           <div className="shrink-0 rounded-xl bg-gradient-to-br from-amber-500/15 to-orange-500/15 p-3 text-orange-500 transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:shadow-md">
                              <Heart size={22} />
                           </div>
                           <div>
                              <h4 className="mb-1 font-bold text-foreground">
                                 Hobbies
                              </h4>
                              <p className="text-sm font-medium text-muted dark:font-normal">
                                 Traveling, Bike riding
                              </p>
                           </div>
                        </div>
                     </MotionItem>
                  </div>
               </MotionStagger>

               {/* Right Side: Visual Display */}
               <AboutVisuals />
            </div>
         </div>
      </ContainerLayout>
   );
}
