'use client';

import { motion } from 'motion/react';

const smoothEase = [0.22, 1, 0.36, 1];

export function MotionStagger({
   children,
   className = '',
   delay = 0,
   stagger = 0.08,
}) {
   return (
      <motion.div
         initial="hidden"
         whileInView="visible"
         viewport={{ once: true, amount: 0.12 }}
         variants={{
            hidden: {},
            visible: {
               transition: {
                  staggerChildren: stagger,
                  delayChildren: delay,
               },
            },
         }}
         className={className}
      >
         {children}
      </motion.div>
   );
}

export function MotionItem({
   children,
   className = '',
   y = 22,
   duration = 0.55,
}) {
   return (
      <motion.div
         variants={{
            hidden: { opacity: 0, y },
            visible: {
               opacity: 1,
               y: 0,
               transition: {
                  duration,
                  ease: smoothEase,
               },
            },
         }}
         className={className}
      >
         {children}
      </motion.div>
   );
}

export function SectionHeader({
   badge,
   badgeIcon,
   title,
   highlight,
   description,
   align = 'center',
}) {
   const isLeft = align === 'left';

   return (
      <motion.div
         initial={{ opacity: 0, y: 20 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, amount: 0.25 }}
         transition={{ duration: 0.55, ease: smoothEase }}
         className={`mb-12 flex flex-col ${
            isLeft
               ? 'items-center text-center md:items-start md:text-left'
               : 'items-center text-center'
         }`}
      >
         {badge && (
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-600 shadow-[0_0_20px_rgba(245,158,11,0.08)] dark:text-amber-400">
               {badgeIcon}
               <span>{badge}</span>
            </div>
         )}

         <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            {title} <span className="text-brand-gradient">{highlight}</span>
         </h2>

         <div
            className={`mt-4 h-1 w-20 rounded-full bg-brand-gradient shadow-[0_0_14px_rgba(249,115,22,0.45)] ${
               isLeft ? 'mx-auto md:mx-0' : 'mx-auto'
            }`}
         />

         {description && (
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
               {description}
            </p>
         )}
      </motion.div>
   );
}
