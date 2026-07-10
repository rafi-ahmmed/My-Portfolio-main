import { Facebook, Github } from 'lucide-react';
import React from 'react';
import { FaLinkedin } from 'react-icons/fa';
import { FiTwitter } from 'react-icons/fi';

const SocialLinks = ({ py = '' }) => {
   return (
      <div
         className={`flex items-center gap-3.5 justify-center md:justify-start ${py}`}
      >
         {[
            {
               href: 'https://github.com/rafi-ahmmed',
               icon: <Github size={22} />,
            },
            {
               href: 'https://www.linkedin.com/in/rafi-ahmmed-061a1a357/',
               icon: <FaLinkedin className="size-5" />,
            },
            {
               href: 'https://www.facebook.com/rafi.ahmmed.96742',
               icon: <Facebook size={22} />,
            },
            {
               href: 'https://x.com/RafiAhmmed920',
               icon: <FiTwitter size={20} />,
            },
         ].map((link, idx) => (
            <a
               key={idx}
               href={link.href}
               target="_blank"
               rel="noopener noreferrer"
               className="w-10 h-10 flex items-center justify-center rounded-xl border transition-all duration-300 
                          bg-slate-100 border-slate-200 text-slate-600 hover:bg-white hover:shadow-md
                          dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900/50
                          hover:text-amber-500 hover:border-amber-500/50 dark:hover:text-amber-500 dark:hover:border-amber-500/50"
            >
               {link.icon}
            </a>
         ))}
      </div>
   );
};

export default SocialLinks;
