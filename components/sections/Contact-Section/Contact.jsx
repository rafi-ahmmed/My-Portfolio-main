import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import ContactForm from './ContactForm';
import SocialLinks from '@/components/common/SocialLinks';
import ContainerLayout from '@/components/layout/ContainerLayout';

export default function Contact() {
   return (
      <ContainerLayout id="contact">
         <div className="max-w-6xl mx-auto">
            {/* Section Heading */}
            <div className="mb-16 flex flex-col items-center justify-center text-center">
               <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Get In <span className="text-amber-500">Touch</span>
               </h2>
               <div className="h-1 w-20 bg-amber-500 rounded-full mb-6"></div>
               <p className="text-muted max-w-xl">
                  Have a project in mind or just want to say hi? Feel free to
                  reach out! I am always open to discussing new opportunities.
               </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
               {/* Left Side: Contact Information */}
               <div className="space-y-8">
                  {/* Info Box Wrapper - Dynamic Slate Container to match previous cards */}
                  <div className="flex flex-col gap-6 bg-slate-100/80 dark:bg-gray-900 border border-slate-200/60 dark:border-border p-6 rounded-2xl shadow-[0_4px_25px_rgba(0,0,0,0.03)] dark:shadow-xl dark:shadow-black/40 transition-colors duration-300">
                     <h2 className="text-2xl font-bold text-amber-600 dark:text-amber-500">
                        Rafi Ahmmed
                     </h2>

                     {/* Email */}
                     <div className="flex items-center gap-5 group">
                        <div className="w-12 h-12 bg-white dark:bg-gray-800/40 border border-slate-200 dark:border-slate-800/50 rounded-2xl flex items-center justify-center text-amber-600 dark:text-amber-500 group-hover:border-amber-500/50 transition-all shadow-[0_2px_8px_rgba(0,0,0,0.02)] dark:shadow-none">
                           <Mail size={22} />
                        </div>
                        <div>
                           <p className="text-slate-400 dark:text-slate-500 text-xs uppercase tracking-widest font-bold">
                              Email Me
                           </p>
                           <p className="text-foreground font-medium break-all sm:break-words text-sm md:text-base">
                              rafi.ahmmed920@gmail.com
                           </p>
                        </div>
                     </div>

                     {/* Phone */}
                     <div className="flex items-center gap-5 group">
                        <div className="w-12 h-12 bg-white dark:bg-gray-800/40 border border-slate-200 dark:border-slate-800/50 rounded-2xl flex items-center justify-center text-amber-600 dark:text-amber-500 group-hover:border-amber-500/50 transition-all shadow-[0_2px_8px_rgba(0,0,0,0.02)] dark:shadow-none">
                           <Phone size={22} />
                        </div>
                        <div>
                           <p className="text-slate-400 dark:text-slate-500 text-xs uppercase tracking-widest font-bold">
                              Call or Whatsapp Me
                           </p>
                           <p className="text-foreground font-medium text-sm md:text-base">
                              +880 1815 321383
                           </p>
                        </div>
                     </div>

                     {/* Location */}
                     <div className="flex items-center gap-5 group">
                        <div className="w-12 h-12 bg-white dark:bg-gray-800/40 border border-slate-200 dark:border-slate-800/50 rounded-2xl flex items-center justify-center text-amber-600 dark:text-amber-500 group-hover:border-amber-500/50 transition-all shadow-[0_2px_8px_rgba(0,0,0,0.02)] dark:shadow-none">
                           <MapPin size={22} />
                        </div>
                        <div>
                           <p className="text-slate-400 dark:text-slate-500 text-xs uppercase tracking-widest font-bold">
                              Location
                           </p>
                           <p className="text-foreground font-medium text-sm md:text-base">
                              Bogura, Bangladesh
                           </p>
                        </div>
                     </div>
                  </div>

                  {/* Social Links Layout */}
                  <div className="space-y-2">
                     <p className="text-muted text-xs font-semibold uppercase tracking-wider">
                        Follow me on
                     </p>
                     <SocialLinks />
                  </div>
               </div>

               {/* Right Side: Contact Form */}
               <ContactForm />
            </div>
         </div>
      </ContainerLayout>
   );
}
