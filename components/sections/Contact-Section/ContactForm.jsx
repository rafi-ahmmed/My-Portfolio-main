'use client';

import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { motion } from 'motion/react';

const ContactForm = () => {
   const [submitted, setSubmitted] = useState(false);

   const handleSubmit = (e) => {
      e.preventDefault();
      setSubmitted(true);
      e.currentTarget.reset();
      setTimeout(() => setSubmitted(false), 4000);
   };

   const inputClasses =
      'w-full rounded-xl border border-slate-200/80 bg-white/85 px-4 py-3 text-sm text-foreground placeholder:text-slate-400 transition-all duration-200 focus:border-amber-500/60 focus:outline-none focus:ring-2 focus:ring-amber-500/15 dark:border-white/10 dark:bg-white/5 dark:placeholder:text-slate-500 dark:focus:border-amber-400/60 md:text-base';

   return (
      <div className="glass-card relative overflow-hidden rounded-2xl p-6 transition-colors duration-300 md:p-8">
         <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500 opacity-80" />

         <form onSubmit={handleSubmit} className="space-y-4">
            <input
               type="text"
               required
               placeholder="Your Name"
               className={inputClasses}
            />
            <input
               type="email"
               required
               placeholder="Your Email"
               className={inputClasses}
            />
            <input
               type="tel"
               placeholder="Phone / WhatsApp Number"
               className={inputClasses}
            />
            <textarea
               required
               placeholder="Your Message"
               rows="4"
               className={`${inputClasses} resize-none`}
            ></textarea>

            <motion.button
               type="submit"
               whileHover={{ y: -2 }}
               whileTap={{ scale: 0.98 }}
               className="bg-brand-gradient group flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(249,115,22,0.28)] transition-all hover:opacity-95 hover:shadow-[0_12px_32px_rgba(249,115,22,0.4)] md:text-base"
            >
               {submitted ? (
                  <>
                     <CheckCircle2 size={18} />
                     Message Ready to Send!
                  </>
               ) : (
                  <>
                     Send Message
                     <Send
                        size={16}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5"
                     />
                  </>
               )}
            </motion.button>
         </form>
      </div>
   );
};

export default ContactForm;
