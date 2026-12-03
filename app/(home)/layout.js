import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';

export default function HomeLayout({ children }) {
   return (
      <div className="relative min-h-screen overflow-x-clip">
         {/* 2-Color Ambient Gradient Background */}
         <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
         >
            <div className="absolute -top-36 -left-20 h-[36rem] w-[36rem] rounded-full bg-amber-400/18 dark:bg-amber-500/15 blur-[130px]" />
            <div className="absolute top-1/3 -right-24 h-[34rem] w-[34rem] rounded-full bg-orange-400/16 dark:bg-orange-500/15 blur-[135px]" />
            <div className="absolute -bottom-36 left-1/4 h-[32rem] w-[32rem] rounded-full bg-amber-500/12 dark:bg-amber-500/10 blur-[140px]" />
         </div>

         <header className="sticky top-3 z-50 px-3 sm:px-6">
            <Navbar />
         </header>
         <main>{children}</main>
         <footer>
            <Footer />
         </footer>
      </div>
   );
}
