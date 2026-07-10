'use client';
import Image from 'next/image';
import myImg from '@/public/squire.jpg';
import myImg2 from '@/public/edited.jpeg';
import { Download, FolderKanban } from 'lucide-react';
import AnimatedIntro from './AnimatedIntro';
import SocialLinks from '@/components/common/SocialLinks';
import ContainerLayout from '@/components/layout/ContainerLayout';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';

export default function Home() {
   // const { theme, setTheme } = useTheme();
   return (
      <ContainerLayout id={'home'}>
         <section className="flex items-center overflow-hidden py-0 md:py-5 lg:py-10">
            <div className="w-300 mx-auto flex flex-col md:flex-row-reverse items-center justify-between gap-5">
               <div className="relative flex-1 flex justify-center items-center">
                  {/* Large Circle - Dynamic Glassmorphism effect */}
                  <div className="absolute w-66 h-66 md:w-105 md:h-105 bg-slate-200/40 dark:bg-slate-900/70 rounded-full translate-x-10 opacity-50 hidden md:hidden lg:block blur-sm"></div>

                  {/* Image Container - Using border-border variable from your theme */}
                  <div className="relative z-10 w-70 h-70 md:w-105 md:h-105 rounded-full overflow-hidden border-8 md:border-15 border-border dark:border-slate-800 shadow-2xl transition-colors duration-300">
                     <Image
                        // src={theme === 'light' ? myImg2 : myImg}
                        src={myImg2}
                        alt="Profile Picture"
                        fill
                        placeholder="blur"
                        className=""
                        priority
                     />
                  </div>
               </div>

               {/* Text Content */}
               <div className="flex-1 text-center md:text-left">
                  <span className="inline-block text-amber-500 font-semibold tracking-widest text-md md:text-md bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 mb-4">
                     Hi I&apos;am
                  </span>

                  <h1 className="text-4xl md:text-5xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-4">
                     Rafi <span className="text-amber-500">Ahmmed</span>
                  </h1>

                  {/* Dynamic description intro subhead text color */}
                  <div className="text-xl md:text-2xl font-bold text-slate-700 dark:text-slate-300 mb-5">
                     <AnimatedIntro />
                  </div>

                  {/* Using your custom --color-muted (--text-muted) configuration */}
                  <p className="text-muted text-base md:text-lg dark:font-normal font-medium leading-relaxed mb-8 max-w-xl transition-colors duration-300">
                     I&apos;m passionate about creating clean and user-friendly
                     digital experiences. I enjoy continuously learning, solving
                     real-world problems, and building scalable, meaningful
                     applications with attention to detail.
                  </p>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
                     {/* Download CV - Clean dynamic button look */}
                     <Button
                        variant="outline"
                        className="border-2 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-700 hover:shadow-md px-6 py-6 rounded-xl font-bold text-lg transition-all active:scale-95 gap-2"
                     >
                        <Download className="w-5 h-5" />
                        Download CV
                     </Button>

                     {/* View Projects - Border logic handles contrast perfectly in light/dark */}
                     <a href="#projects">
                        <Button
                           variant="ghost"
                           className="text-amber-500 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-500/5 dark:hover:bg-transparent px-6 py-6 rounded-xl font-bold text-lg group gap-2 border border-amber-500/50 dark:border-none"
                        >
                           <FolderKanban className="w-5 h-5" />
                           <span>View Projects</span>
                           <span className="transition-transform group-hover:translate-x-1">
                              →
                           </span>
                        </Button>
                     </a>
                  </div>
                  {/* Social links */}
                  <SocialLinks py="py-15" />
               </div>
            </div>
         </section>
      </ContainerLayout>
   );
}
