'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { motion } from 'motion/react';
import { FaMoon } from 'react-icons/fa';
import { IoSunny } from 'react-icons/io5';

export function ThemeToggleButton({ className = '' }) {
   const { resolvedTheme, setTheme } = useTheme();

   const toggleTheme = () => {
      setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
   };

   return (
      <motion.button
         type="button"
         onClick={toggleTheme}
         whileHover={{ scale: 1.07 }}
         whileTap={{ scale: 0.92 }}
         transition={{ type: 'spring', stiffness: 400, damping: 20 }}
         aria-label="Toggle theme"
         className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-amber-500/35 bg-slate-100/80 text-slate-800 shadow-sm transition-colors duration-300 hover:border-orange-500/60 hover:bg-amber-500/10 dark:border-amber-400/35 dark:bg-white/5 dark:text-amber-400 dark:hover:border-orange-400/60 dark:hover:bg-white/10 ${className}`}
      >
         <IoSunny className="hidden size-4.5 text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.45)] dark:block" />
         <FaMoon className="block size-4 text-slate-800 dark:hidden" />
         <span className="sr-only">Toggle theme</span>
      </motion.button>
   );
}
