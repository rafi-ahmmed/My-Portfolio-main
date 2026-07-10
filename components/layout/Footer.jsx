import SocialLinks from '../common/SocialLinks';

export default function Footer() {
   const currentYear = new Date().getFullYear();

   return (
      <footer className="border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 px-6 transition-colors duration-300">
         <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
               {/* Brand/About Section */}
               <div className="flex flex-col gap-4">
                  <h2 className="text-2xl font-bold text-foreground text-center md:text-start lg:text-start">
                     Rafi<span className="text-amber-500"> Ahmmed.</span>
                  </h2>
                  {/* Changed description to text-slate-700 for better light mode contrast */}
                  <p className="text-slate-700 dark:text-slate-400 text-sm leading-relaxed max-w-xs mx-auto md:mx-0 lg:mx-0 text-center md:text-start lg:text-start dark:font-normal font-medium">
                     A passionate web Developer building modern and scalable web
                     applications with a focus on user experience and clean
                     code.
                  </p>
               </div>

               {/* Quick Links */}
               <div className="flex flex-col gap-4">
                  <h3 className="text-foreground font-semibold uppercase tracking-wider text-sm text-center md:text-start lg:text-start">
                     Quick Links
                  </h3>
                  {/* Applied dynamic high contrast text layout for links */}
                  <ul className="flex flex-col gap-2 text-slate-700 dark:text-slate-400 text-sm font-medium text-center md:text-start lg:text-start">
                     <li>
                        <a
                           href="#home"
                           className="hover:text-amber-600 dark:hover:text-amber-500 transition-colors"
                        >
                           Home
                        </a>
                     </li>
                     <li>
                        <a
                           href="#about"
                           className="hover:text-amber-600 dark:hover:text-amber-500 transition-colors"
                        >
                           About Me
                        </a>
                     </li>
                     <li>
                        <a
                           href="#skills"
                           className="hover:text-amber-600 dark:hover:text-amber-500 transition-colors"
                        >
                           Skills
                        </a>
                     </li>
                     <li>
                        <a
                           href="#education"
                           className="hover:text-amber-600 dark:hover:text-amber-500 transition-colors"
                        >
                           Education
                        </a>
                     </li>
                     <li>
                        <a
                           href="#projects"
                           className="hover:text-amber-600 dark:hover:text-amber-500 transition-colors"
                        >
                           Projects
                        </a>
                     </li>
                     <li>
                        <a
                           href="#contact"
                           className="hover:text-amber-600 dark:hover:text-amber-500 transition-colors"
                        >
                           Contact
                        </a>
                     </li>
                  </ul>
               </div>

               {/* Social Media */}
               <div className="flex flex-col gap-4 items-center md:items-start">
                  <h3 className="text-foreground font-semibold uppercase tracking-wider text-sm text-center md:text-start lg:text-start mb-1">
                     Connect with me
                  </h3>

                  <SocialLinks />
                  <p className="text-slate-600 dark:text-slate-400 text-xs mt-2 italic text-center md:text-start lg:text-start">
                     Available for new opportunities.
                  </p>
               </div>
            </div>

            {/* Divider Line - Clean Light Color */}
            <div className="h-px w-full bg-slate-200 dark:bg-slate-800/80 mb-8"></div>

            {/* Bottom Section */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-slate-600 dark:text-slate-400 text-xs md:text-sm font-medium">
               <p className="text-center">
                  © {currentYear} Rafi Ahmmed. All Rights Reserved.
               </p>
            </div>
         </div>
      </footer>
   );
}
