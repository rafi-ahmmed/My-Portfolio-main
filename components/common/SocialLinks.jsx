'use client';

import { Facebook, Github } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';
import { FaLinkedin } from 'react-icons/fa';
import { FiTwitter } from 'react-icons/fi';

const links = [
   {
      label: 'GitHub',
      href: 'https://github.com/rafi-ahmmed',
      icon: <Github size={20} />,
   },
   {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/rafi-ahmmed-061a1a357/',
      icon: <FaLinkedin className="size-4.5" />,
   },
   {
      label: 'Facebook',
      href: 'https://www.facebook.com/rafi.ahmmed.96742',
      icon: <Facebook size={20} />,
   },
   {
      label: 'Twitter',
      href: 'https://x.com/RafiAhmmed920',
      icon: <FiTwitter size={19} />,
   },
];

const SocialLinks = ({ py = '' }) => {
   return (
      <div
         className={`flex items-center justify-center gap-3 md:justify-start ${py}`}
      >
         {links.map((link, idx) => (
            <motion.a
               key={idx}
               href={link.href}
               target="_blank"
               rel="noopener noreferrer"
               aria-label={link.label}
               whileHover={{ y: -3, scale: 1.06 }}
               whileTap={{ scale: 0.94 }}
               transition={{ type: 'spring', stiffness: 400, damping: 20 }}
               className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-all duration-300 hover:border-amber-500/50 hover:text-amber-500 hover:shadow-[0_6px_20px_rgba(245,158,11,0.18)] dark:text-slate-300 dark:hover:border-amber-400/50 dark:hover:text-amber-400"
            >
               {link.icon}
            </motion.a>
         ))}
      </div>
   );
};

export default SocialLinks;
