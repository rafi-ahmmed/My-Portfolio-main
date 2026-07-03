'use client';

import { Button } from '../../../components/ui/button';
import { FaGithub, FaGoogle } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { useRouter } from 'next/navigation';

const SignInBtn = () => {

   
   const router = useRouter();
   
   
   return (
      <div className="mt-8 space-y-4">
         {/* Google Login Button */}
         <Button
            // onClick={() => handleSocialLogin('google')}
            className={`w-full py-5 rounded-md bg-blue-400 hover:bg-blue-500 text-black`}
            variant="default"
         >
            <FaGoogle className="size-4 text-white" />
            Continue with Google
         </Button>

         {/* GitHub Login Button */}
         <Button
            
            className={`w-full py-5 rounded-md hover:bg-slate-500`}
            variant="outline"
         >
            <FaGithub className="size-5" />
            Continue with Github
         </Button>
      </div>
   );
};

export default SignInBtn;
