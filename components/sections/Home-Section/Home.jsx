'use client';

import { ArrowRight, Download, FolderKanban, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';
import SocialLinks from '@/components/common/SocialLinks';
import ContainerLayout from '@/components/layout/ContainerLayout';
import { Button } from '@/components/ui/button';
import myImg2 from '@/public/Professional Passport Portrait.png';
import AnimatedIntro from './AnimatedIntro';

const smoothEase = [0.22, 1, 0.36, 1];

export default function Home() {
   return (
      <ContainerLayout id="home" className="flex min-h-[calc(100vh-10rem)] items-center justify-center py-8 md:py-12">
         <section className="flex w-full items-center justify-center">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-10 md:flex-row-reverse md:gap-12 lg:gap-16">
               {/* Profile Image with Gradient Ring & Ambient Glow */}
               {/* Profile Image with Gradient Ring & Ambient Glow */}
{/* Profile Image - Stylish Offset Square Frame */}
<motion.div
   initial={{ opacity: 0, scale: 0.92 }}
   animate={{ opacity: 1, scale: 1 }}
   transition={{ duration: 0.7, ease: smoothEase }}
   className="group relative flex flex-1 items-center justify-center"
>
   {/* Ambient Glow Behind */}
   <motion.div
      animate={{
         scale: [1, 1.05, 1],
         opacity: [0.35, 0.6, 0.35],
      }}
      transition={{
         duration: 6,
         repeat: Infinity,
         ease: 'easeInOut',
      }}
      className="absolute h-64 w-64 rounded-3xl bg-gradient-to-tr from-amber-500/25 to-orange-500/25 blur-3xl sm:h-72 sm:w-72 md:h-96 md:w-96"
   />

   <div className="relative h-64 w-64 sm:h-72 sm:w-72 md:h-96 md:w-96">
      {/* Offset Gradient / Border Layer */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 border-amber-500/60 bg-gradient-to-br from-amber-500/15 via-transparent to-orange-500/20 transition-transform duration-500 ease-out group-hover:translate-x-2 group-hover:translate-y-2 md:translate-x-4 md:translate-y-4 md:group-hover:translate-x-2.5 md:group-hover:translate-y-2.5" />

      {/* Subtle Corner Accent */}
      <span className="pointer-events-none absolute -top-2 -left-2 z-20 h-6 w-6 rounded-tl-xl border-t-4 border-l-4 border-amber-500 transition-all duration-300 group-hover:scale-110" />
      <span className="pointer-events-none absolute -right-2 -bottom-2 z-20 h-6 w-6 rounded-br-xl border-r-4 border-b-4 border-orange-500 transition-all duration-300 group-hover:scale-110" />

      {/* Main Square Image Card */}
      <motion.div
         whileHover={{ scale: 1.015 }}
         transition={{ type: 'spring', stiffness: 260, damping: 22 }}
         className="relative z-10 h-full w-full overflow-hidden rounded-3xl border border-amber-500/30 bg-background shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
      >
         <Image
            src={myImg2}
            alt="Rafi Ahmmed Profile Picture"
            fill
            placeholder="blur"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
         />
      </motion.div>
   </div>
</motion.div>

               {/* Text Content */}
               <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                     hidden: {},
                     visible: {
                        transition: { staggerChildren: 0.09 },
                     },
                  }}
                  className="flex flex-2 flex-col items-center text-center md:items-start md:text-left"
               >
                  <motion.div
                     variants={{
                        hidden: { opacity: 0, y: 16 },
                        visible: {
                           opacity: 1,
                           y: 0,
                           transition: { duration: 0.5, ease: smoothEase },
                        },
                     }}
                  >
                     <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-600 shadow-[0_0_20px_rgba(245,158,11,0.1)] dark:text-amber-400">
                        <Sparkles className="size-3.5" />
                        Hi, I&apos;m
                     </span>
                  </motion.div>

                  <motion.h1
                     variants={{
                        hidden: { opacity: 0, y: 18 },
                        visible: {
                           opacity: 1,
                           y: 0,
                           transition: { duration: 0.55, ease: smoothEase },
                        },
                     }}
                     className="mb-2 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
                  >
                     Rafi <span className="text-brand-gradient">Ahmmed</span>
                  </motion.h1>

                  <motion.div
                     variants={{
                        hidden: { opacity: 0, y: 18 },
                        visible: {
                           opacity: 1,
                           y: 0,
                           transition: { duration: 0.55, ease: smoothEase },
                        },
                     }}
                  >
                     <AnimatedIntro />
                  </motion.div>

                  <motion.p
                     variants={{
                        hidden: { opacity: 0, y: 18 },
                        visible: {
                           opacity: 1,
                           y: 0,
                           transition: { duration: 0.55, ease: smoothEase },
                        },
                     }}
                     className="mx-auto mb-8 max-w-xl text-base font-medium leading-relaxed text-muted transition-colors duration-300 dark:font-normal md:mx-0 md:text-lg"
                  >
                     I&apos;m passionate about creating clean and user-friendly
                     digital experiences. I enjoy continuously learning, solving
                     real-world problems, and building scalable, meaningful
                     applications with attention to detail.
                  </motion.p>

                  {/* Action Buttons */}
                  <motion.div
                     variants={{
                        hidden: { opacity: 0, y: 18 },
                        visible: {
                           opacity: 1,
                           y: 0,
                           transition: { duration: 0.55, ease: smoothEase },
                        },
                     }}
                     className="mt-2 flex flex-wrap justify-center gap-4 md:justify-start"
                  >
                     <a
                        href="https://drive.google.com/file/d/1_hTe5HIrspqef1KMZ3ftvzzfFuOViLPc/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                     >
                        <Button
                           variant="outline"
                           className="glass-card h-auto rounded-xl px-6 py-3.5 text-base font-bold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/40 hover:bg-white/90 hover:shadow-[0_10px_25px_rgba(245,158,11,0.15)] active:scale-95 dark:hover:bg-white/10"
                        >
                           <Download className="size-4.5 text-amber-500" />
                           Download CV
                        </Button>
                     </a>

                     <a href="#projects">
                        <Button className="bg-brand-gradient group h-auto rounded-xl border-0 px-6 py-3.5 text-base font-bold text-white shadow-[0_10px_28px_rgba(249,115,22,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-[0_14px_34px_rgba(249,115,22,0.4)] active:scale-95">
                           <FolderKanban className="size-4.5" />
                           <span>View Projects</span>
                           <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Button>
                     </a>
                  </motion.div>

                  {/* Social links */}
                  <motion.div
                     variants={{
                        hidden: { opacity: 0, y: 16 },
                        visible: {
                           opacity: 1,
                           y: 0,
                           transition: { duration: 0.55, ease: smoothEase },
                        },
                     }}
                     className="mt-8"
                  >
                     <SocialLinks />
                  </motion.div>
               </motion.div>
            </div>
         </section>
      </ContainerLayout>
   );
}