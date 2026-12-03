import Link from 'next/link';
import SocialLinks from '../common/SocialLinks';

const quickLinks = [
   { label: 'Home', href: '/#home' },
   { label: 'About Me', href: '/#about' },
   { label: 'Skills', href: '/#skills' },
   { label: 'Education', href: '/#education' },
   { label: 'Projects', href: '/#projects' },
   { label: 'Contact', href: '/#contact' },
];

export default function Footer() {
   const currentYear = new Date().getFullYear();

   return (
      <footer className="relative px-6 pt-16 pb-8 transition-colors duration-300">
         {/* Top Gradient Divider */}
         <div
            aria-hidden="true"
            className="mx-auto mb-14 h-px max-w-7xl bg-gradient-to-r from-transparent via-amber-500/40 to-transparent"
         />

         <div className="container mx-auto max-w-6xl">
            <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-3">
               {/* Brand/About Section */}
               <div className="flex flex-col gap-4">
                  <h2 className="text-center text-2xl font-extrabold text-foreground md:text-start">
                     Rafi<span className="text-brand-gradient"> Ahmmed.</span>
                  </h2>
                  <p className="mx-auto max-w-xs text-center text-sm font-medium leading-relaxed text-muted dark:font-normal md:mx-0 md:text-start">
                     A passionate web Developer building modern and scalable web
                     applications with a focus on user experience and clean
                     code.
                  </p>
               </div>

               {/* Quick Links */}
               <div className="flex flex-col gap-4">
                  <h3 className="text-center text-sm font-semibold uppercase tracking-wider text-foreground md:text-start">
                     Quick Links
                  </h3>
                  <ul className="flex flex-col gap-2 text-center text-sm font-medium text-muted md:text-start">
                     {quickLinks.map((link) => (
                        <li key={link.href}>
                           <Link
                              href={link.href}
                              className="transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                           >
                              {link.label}
                           </Link>
                        </li>
                     ))}
                  </ul>
               </div>

               {/* Social Media */}
               <div className="flex flex-col items-center gap-4 md:items-start">
                  <h3 className="mb-1 text-center text-sm font-semibold uppercase tracking-wider text-foreground md:text-start">
                     Connect with me
                  </h3>

                  <SocialLinks />
                  <p className="mt-2 text-center text-xs italic text-muted md:text-start">
                     Available for new opportunities.
                  </p>
               </div>
            </div>

            <div className="mb-8 h-px w-full bg-slate-200/80 dark:bg-white/10" />

            <div className="flex flex-col items-center justify-center gap-4 text-xs font-medium text-muted md:flex-row md:text-sm">
               <p className="text-center">
                  © {currentYear}{' '}
                  <span className="text-brand-gradient font-semibold">
                     Rafi Ahmmed
                  </span>
                  . All Rights Reserved.
               </p>
            </div>
         </div>
      </footer>
   );
}
