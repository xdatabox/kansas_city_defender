import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import Image from 'next/image';
import Person from '@/components/svg/person.svg';
import { Input } from '@/components/ui/input';
import { Button } from '../ui/button';

const Login = () => {
  return (
    <div className='border-[#E2E8F0] rounded-[8px] bg-white'>
      <h1>
        <strong>LOGIN</strong>
      </h1>
      <h4>Enter your email below to login to your account</h4>
      <div>
        <h3>Email</h3>
        <Input placeholder='m@example' />
      </div>

      <div>
        <div className='flex justify-between'>
          <h3>Password</h3>
          <h3 className='text-gray-400'>Forgot your password?</h3>
        </div>
        <Input placeholder='' />
      </div>

      <div>
        <h6 className='text-[11px]'>
          By continuing, you agree to User Agreement, Privacy Policy, and Cookies
        </h6>
        <Button>LOGIN</Button>
        <div className='flex'>
          <h3>{`Don't have an account?`} </h3>
          <Button>Sign up</Button>
        </div>
      </div>
    </div>
  );
};

export const Authentication = () => {
  return (
    <div>
      <Popover>
        <PopoverTrigger className='bg-[#F1F5F9] shadow-none p-2.5 hover:bg-[#F1F5F9] rounded-md h-[40px]'>
          <Image src={Person} alt='Person' width={20} height={20} />
        </PopoverTrigger>
        <PopoverContent className='w-[400px]'>
          <Login />
        </PopoverContent>
      </Popover>
    </div>
  );
};
