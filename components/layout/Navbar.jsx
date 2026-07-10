'use client';
import { Menu } from 'lucide-react';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggleButton } from '../common/ThemeToggleButton';

export default function Navbar() {
   const pathname = usePathname();

   return (
      <nav className="bg-background/80 backdrop-blur-md border-b border-slate-200 dark:border-border/80 w-full sticky top-0 z-50 transition-colors duration-300">
         <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link
               href="/"
               className="text-xl font-semibold text-foreground tracking-tight"
            >
               Rafi<span className="text-amber-500"> Ahmmed.</span>
            </Link>

            {/* Desktop Menu - Custom Light Contrast Applied */}
            <div className="hidden md:flex items-center gap-6 text-slate-700 dark:text-slate-300 font-medium text-sm">
               <Link
                  href="#home"
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
               >
                  Home
               </Link>
               <Link
                  href="#about"
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
               >
                  About
               </Link>
               <Link
                  href="#skills"
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
               >
                  Skills
               </Link>
               <Link
                  href="#education"
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
               >
                  Education
               </Link>
               <Link
                  href="#projects"
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
               >
                  Projects
               </Link>
               <Link
                  href="#contact"
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
               >
                  Contact
               </Link>

               <ThemeToggleButton />
            </div>

            {/* Mobile dropdown */}
            <div className="flex items-center gap-2 md:hidden">
               <ThemeToggleButton />

               <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                     <Button
                        variant="ghost"
                        size="icon"
                        className="text-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
                     >
                        <Menu className="size-5" />
                     </Button>
                  </DropdownMenuTrigger>

                  {/* Mobile Menu Content - Fixed Layout Borders */}
                  <DropdownMenuContent
                     align="end"
                     className="bg-background text-foreground border-slate-200/80 dark:border-border min-w-[150px] rounded-xl shadow-md dark:shadow-black/20"
                  >
                     <DropdownMenuItem
                        asChild
                        className="focus:bg-amber-500/10 focus:text-amber-600 dark:focus:text-amber-500 cursor-pointer py-2"
                     >
                        <Link href="#home">Home</Link>
                     </DropdownMenuItem>
                     <DropdownMenuItem
                        asChild
                        className="focus:bg-amber-500/10 focus:text-amber-600 dark:focus:text-amber-500 cursor-pointer py-2"
                     >
                        <Link href="#about">About</Link>
                     </DropdownMenuItem>
                     <DropdownMenuItem
                        asChild
                        className="focus:bg-amber-500/10 focus:text-amber-600 dark:focus:text-amber-500 cursor-pointer py-2"
                     >
                        <Link href="#skills">Skills</Link>
                     </DropdownMenuItem>
                     <DropdownMenuItem
                        asChild
                        className="focus:bg-amber-500/10 focus:text-amber-600 dark:focus:text-amber-500 cursor-pointer py-2"
                     >
                        <Link href="#education">Education</Link>
                     </DropdownMenuItem>
                     <DropdownMenuItem
                        asChild
                        className="focus:bg-amber-500/10 focus:text-amber-600 dark:focus:text-amber-500 cursor-pointer py-2"
                     >
                        <Link href="#projects">Projects</Link>
                     </DropdownMenuItem>
                     <DropdownMenuItem
                        asChild
                        className="focus:bg-amber-500/10 focus:text-amber-600 dark:focus:text-amber-500 cursor-pointer py-2"
                     >
                        <Link href="#contact">Contact</Link>
                     </DropdownMenuItem>
                  </DropdownMenuContent>
               </DropdownMenu>
            </div>
         </div>
      </nav>
   );
}
