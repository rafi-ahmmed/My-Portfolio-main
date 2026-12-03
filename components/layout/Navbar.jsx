'use client';

import { useEffect, useState } from 'react';
import {
   Code2,
   FolderKanban,
   GraduationCap,
   Home,
   Mail,
   Menu,
   User,
} from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { ThemeToggleButton } from '../common/ThemeToggleButton';

const navItems = [
   { id: 'home', label: 'Home', href: '/#home',  },
   { id: 'about', label: 'About', href: '/#about',  },
   { id: 'skills', label: 'Skills', href: '/#skills', },
   { id: 'projects', label: 'Projects', href: '/#projects',  },
   { id: 'education', label: 'Education', href: '/#education', },
   { id: 'contact', label: 'Contact', href: '/#contact', },
];

export default function Navbar() {
   const pathname = usePathname();
   const [activeSection, setActiveSection] = useState('home');
   const currentActive = pathname.startsWith('/projects')
      ? 'projects'
      : activeSection;

   useEffect(() => {
      if (pathname.startsWith('/projects')) {
         return;
      }

      const sectionIds = navItems.map((item) => item.id);
      const elements = sectionIds
         .map((id) => document.getElementById(id))
         .filter(Boolean);

      if (elements.length === 0) return;

      const observer = new IntersectionObserver(
         (entries) => {
            const visible = entries
               .filter((entry) => entry.isIntersecting)
               .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

            if (visible.length > 0) {
               setActiveSection(visible[0].target.id);
            }
         },
         {
            rootMargin: '-25% 0px -55% 0px',
            threshold: [0.1, 0.25, 0.5],
         }
      );

      elements.forEach((el) => observer.observe(el));

      return () => observer.disconnect();
   }, [pathname]);

   return (
      <motion.nav
         initial={{ y: -24, opacity: 0 }}
         animate={{ y: 0, opacity: 1 }}
         transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
         className="mx-auto max-w-7xl"
      >
         <div className="flex items-center justify-between gap-2 rounded-full border border-slate-200/80 bg-white/80 px-3 py-2 shadow-[0_8px_32px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#110e1c]/85 dark:shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_24px_rgba(245,158,11,0.1)] sm:px-4">
            {/* Brand Name inside the pill */}
            <Link
               href="/#home"
               onClick={() => setActiveSection('home')}
               className="group flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-base font-bold tracking-tight text-foreground transition-opacity hover:opacity-90 sm:text-lg"
            >
               <span className="h-2 w-2 rounded-full bg-brand-gradient shadow-[0_0_10px_rgba(245,158,11,0.7)] transition-transform duration-300 group-hover:scale-125" />
               <span>
                  Rafi<span className="text-brand-gradient"> Ahmmed.</span>
               </span>
            </Link>

            {/* Desktop Pill Links */}
            <div className="hidden items-center gap-0.5 md:flex lg:gap-1">
               {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentActive === item.id;

                  return (
                     <Link
                        key={item.id}
                        href={item.href}
                        onClick={() => setActiveSection(item.id)}
                        className={`relative flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors duration-200 lg:px-3.5 lg:py-2 lg:text-sm ${
                           isActive
                              ? 'font-semibold text-foreground dark:text-white'
                              : 'text-slate-600 hover:text-foreground dark:text-slate-300/85 dark:hover:text-white'
                        }`}
                     >
                        {isActive && (
                           <motion.span
                              layoutId="navbar-active-pill"
                              transition={{
                                 type: 'spring',
                                 stiffness: 380,
                                 damping: 30,
                              }}
                              className="absolute inset-0 -z-10 rounded-full border border-amber-500/20 bg-amber-500/10 shadow-[0_0_16px_rgba(245,158,11,0.12)] dark:border-white/10 dark:bg-white/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                           />
                        )}
                        {/* <Icon
                           className={`size-3.5 transition-colors duration-200 lg:size-4 ${
                              isActive
                                 ? 'text-amber-500 dark:text-amber-400'
                                 : 'text-slate-500 dark:text-slate-400'
                           }`}
                        /> */}
                        <span>{item.label}</span>
                     </Link>
                  );
               })}
            </div>

            {/* Right Controls inside the pill */}
            <div className="flex shrink-0 items-center gap-1.5">
               <ThemeToggleButton />

               {/* Mobile Dropdown Menu */}
               <div className="md:hidden">
                  <DropdownMenu>
                     <DropdownMenuTrigger asChild>
                        <Button
                           variant="ghost"
                           size="icon"
                           aria-label="Open navigation menu"
                           className="h-9 w-9 rounded-full border border-slate-200/80 bg-slate-100/70 text-foreground hover:bg-slate-200/70 focus-visible:ring-0 focus-visible:ring-offset-0 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                        >
                           <Menu className="size-4.5" />
                        </Button>
                     </DropdownMenuTrigger>

                     <DropdownMenuContent
                        align="end"
                        sideOffset={10}
                        className="glass-card min-w-[180px] rounded-2xl p-1.5 text-foreground"
                     >
                        {navItems.map((item) => {
                           const Icon = item.icon;
                           const isActive = currentActive === item.id;

                           return (
                              <DropdownMenuItem
                                 key={item.id}
                                 asChild
                                 className={`cursor-pointer rounded-xl px-3 py-2.5 transition-colors focus:bg-amber-500/10 focus:text-amber-600 dark:focus:text-amber-400 ${
                                    isActive
                                       ? 'bg-amber-500/10 font-semibold text-amber-600 dark:bg-white/10 dark:text-amber-400'
                                       : ''
                                 }`}
                              >
                                 <Link
                                    href={item.href}
                                    onClick={() => setActiveSection(item.id)}
                                    className="flex items-center gap-2.5"
                                 >
                                    {/* <Icon className="size-4" /> */}
                                    <span>{item.label}</span>
                                 </Link>
                              </DropdownMenuItem>
                           );
                        })}
                     </DropdownMenuContent>
                  </DropdownMenu>
               </div>
            </div>
         </div>
      </motion.nav>
   );
}
