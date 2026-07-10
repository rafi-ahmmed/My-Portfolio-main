'use client';
import React from 'react';
import { Card, CardContent } from '../ui/card';
import Image from 'next/image';

const SkillCard = ({ skill, index }) => {
   return (
      <Card
         key={index}
         className="relative bg-slate-100/80 dark:bg-gray-900 border border-slate-200/60 dark:border-border pt-14 pb-8 px-5 group hover:bg-white dark:hover:bg-gray-900 transition-all duration-300 border-b-4 hover:border-b-amber-500 shadow-[0_4px_25px_rgba(0,0,0,0.03)] dark:shadow-xl dark:shadow-black/40 w-[270px] sm:w-[45%] lg:w-[23%] flex flex-col justify-between"
      >
         {/* Floating Icon Holder - Smooth Dynamic Borders */}
         <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-white dark:bg-slate-800 rounded-full p-3 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-2xl z-10 border-4 border-white dark:border-slate-950 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
            <div className="relative w-full h-full">
               <Image
                  src={skill?.icon}
                  alt={skill?.name}
                  fill
                  className="object-contain"
                  sizes="48px"
               />
            </div>
         </div>

         <CardContent className="text-center p-0 pt-2">
            <h3 className="text-xl font-bold text-amber-600 dark:text-amber-500 mb-3 tracking-wide transition-colors">
               {skill?.name}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-3">
               {skill?.desc}
            </p>
         </CardContent>
      </Card>
   );
};

export default SkillCard;
