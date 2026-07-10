'use client';
import { Send } from 'lucide-react';
import { motion } from 'motion/react';

const ContactForm = () => {
   return (
      <div className="bg-slate-100/80 dark:bg-gray-900 border border-slate-200/60 dark:border-border p-5 md:p-8 rounded-2xl shadow-[0_4px_25px_rgba(0,0,0,0.03)] dark:shadow-xl dark:shadow-black/40 transition-colors duration-300">
         <form className="space-y-5">
            {/* Input Name */}
            <input
               type="text"
               placeholder="Your Name"
               className="bg-white dark:bg-gray-950 border border-slate-200 dark:border-slate-800/80 text-foreground placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500/60 dark:focus:border-amber-500/50 transition-colors w-full text-sm md:text-base shadow-[0_2px_8px_rgba(0,0,0,0.01)] dark:shadow-none"
            />
            {/* Input Email */}
            <input
               type="email"
               placeholder="Your Email"
               className="bg-white dark:bg-gray-950 border border-slate-200 dark:border-slate-800/80 text-foreground placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500/60 dark:focus:border-amber-500/50 transition-colors w-full text-sm md:text-base shadow-[0_2px_8px_rgba(0,0,0,0.01)] dark:shadow-none"
            />
            {/* Input Phone */}
            <input
               type="tel"
               placeholder="Phone / Whatsapp Number"
               className="bg-white dark:bg-gray-950 border border-slate-200 dark:border-slate-800/80 text-foreground placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500/60 dark:focus:border-amber-500/50 transition-colors w-full text-sm md:text-base shadow-[0_2px_8px_rgba(0,0,0,0.01)] dark:shadow-none"
            />

            {/* Input Message */}
            <textarea
               placeholder="Your Message"
               rows="4"
               className="bg-white dark:bg-gray-950 border border-slate-200 dark:border-slate-800/80 text-foreground placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500/60 dark:focus:border-amber-500/50 transition-colors w-full resize-none text-sm md:text-base shadow-[0_2px_8px_rgba(0,0,0,0.01)] dark:shadow-none"
            ></textarea>

            {/* Micro Motion Triggered Button */}
            <motion.button
               whileTap={{ scale: 0.98 }}
               className="w-full bg-amber-600/90 hover:bg-amber-600 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all group shadow-sm shadow-amber-600/10 dark:shadow-none text-sm md:text-base"
            >
               Send Message
               <Send
                  size={16}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
               />
            </motion.button>
         </form>
      </div>
   );
};

export default ContactForm;
