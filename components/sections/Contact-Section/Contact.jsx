import React from 'react';
import { Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import {
   MotionItem,
   MotionStagger,
   SectionHeader,
} from '@/components/common/MotionPrimitives';
import SocialLinks from '@/components/common/SocialLinks';
import ContainerLayout from '@/components/layout/ContainerLayout';
import ContactForm from './ContactForm';

export default function Contact() {
   return (
      <ContainerLayout id="contact">
         <div className="mx-auto max-w-6xl">
            <SectionHeader
               badge="Contact"
               badgeIcon={<MessageSquare size={13} />}
               title="Get In"
               highlight="Touch"
               description="Have a project in mind or just want to say hi? Feel free to reach out! I am always open to discussing new opportunities."
            />

            <MotionStagger className="grid grid-cols-1 gap-10 lg:grid-cols-2">
               {/* Left Side: Contact Information */}
               <MotionItem className="space-y-8">
                  <div className="glass-card relative flex flex-col gap-6 overflow-hidden rounded-2xl p-6 transition-colors duration-300 md:p-8">
                     <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-brand-gradient opacity-80" />

                     <h3 className="text-brand-gradient text-2xl font-extrabold">
                        Rafi Ahmmed
                     </h3>

                     {/* Email */}
                     <div className="group flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/15 to-orange-500/15 text-amber-500 transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:shadow-md">
                           <Mail size={20} />
                        </div>
                        <div>
                           <p className="text-xs font-bold uppercase tracking-widest text-muted">
                              Email Me
                           </p>
                           <a
                              href="mailto:rafi.ahmmed920@gmail.com"
                              className="break-all text-sm font-medium text-foreground transition-colors hover:text-amber-500 sm:break-words md:text-base"
                           >
                              rafi.ahmmed920@gmail.com
                           </a>
                        </div>
                     </div>

                     {/* Phone */}
                     <div className="group flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/15 to-orange-500/15 text-orange-500 transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:shadow-md">
                           <Phone size={20} />
                        </div>
                        <div>
                           <p className="text-xs font-bold uppercase tracking-widest text-muted">
                              Call or WhatsApp Me
                           </p>
                           <a
                              href="tel:+8801815321383"
                              className="text-sm font-medium text-foreground transition-colors hover:text-amber-500 md:text-base"
                           >
                              +880 1815 321383
                           </a>
                        </div>
                     </div>

                     {/* Location */}
                     <div className="group flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/15 to-orange-500/15 text-amber-500 transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:shadow-md">
                           <MapPin size={20} />
                        </div>
                        <div>
                           <p className="text-xs font-bold uppercase tracking-widest text-muted">
                              Location
                           </p>
                           <p className="text-sm font-medium text-foreground md:text-base">
                              Bogura, Bangladesh
                           </p>
                        </div>
                     </div>
                  </div>

                  {/* Social Links Layout */}
                  <div className="space-y-3">
                     <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted md:text-left">
                        Follow me on
                     </p>
                     <SocialLinks />
                  </div>
               </MotionItem>

               {/* Right Side: Contact Form */}
               <MotionItem>
                  <ContactForm />
               </MotionItem>
            </MotionStagger>
         </div>
      </ContainerLayout>
   );
}
