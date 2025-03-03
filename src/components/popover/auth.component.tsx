'use client';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import Image from 'next/image';
import Person from '@/components/svg/person.svg';
import { Input } from '@/components/ui/input';
import { Button } from '../ui/button';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase.lib';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useMainStore } from '@/store/main.store';
import { Separator } from '@radix-ui/react-select';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';

interface IModalProps {
  setLoginMode: Dispatch<SetStateAction<boolean>>;
  setVisible: Dispatch<SetStateAction<boolean>>;
}

const Login = (props: IModalProps) => {
  const { setVisible, setLoginMode } = props;
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const { toast } = useToast();
  const { setUserInfo } = useMainStore();

  const handleLogin = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      console.error('Signup error:', error);
      toast({
        title: 'FAIL',
        description: 'User login failed',
      });
    } else {
      console.log('data:', data);
      toast({
        title: 'SUCCESS',
        description: 'User signed in successfully',
      });
      setVisible(false);
      supabase.auth.setSession(data.session);
      setUserInfo(data.user);
    }
  };

  return (
    <div className='border-[#E2E8F0] rounded-[8px] bg-white flex flex-col gap-3'>
      <h1 className='text-black'>
        <strong>LOGIN</strong>
      </h1>
      <h4 className='text-[#64748b]'>Enter your email below to login to your account</h4>
      <div>
        <h3 className='text-black'>Email</h3>
        <Input
          placeholder='m@example'
          className='bg-white border-gray-200 text-black focus:border-black'
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <div className='flex justify-between'>
          <h3 className='text-black'>Password</h3>
          <h3 className='text-gray-400'>Forgot your password?</h3>
        </div>
        <Input
          placeholder='password'
          type='password'
          className='text-black focus:border-black border-gray-200'
          onChange={(e) => setPassword(e.target.value)}
        />
        <h6 className='text-[11px] text-[#64748b] mt-2'>
          By continuing, you agree to User Agreement, Privacy Policy, and Cookies
        </h6>
      </div>

      <div className='flex flex-col gap-3'>
        <Button className='text-white bg-black' onClick={handleLogin}>
          LOGIN
        </Button>
        <div className='flex justify-center items-center gap-3'>
          <h3 className='text-black'>{`Don't have an account?`} </h3>
          <Button
            variant={'link'}
            className='text-black font-bold px-0 underline'
            onClick={() => setLoginMode(false)}
          >
            Sign up
          </Button>
        </div>
      </div>
    </div>
  );
};

const Register = (props: IModalProps) => {
  const { setLoginMode } = props;
  const [email, setEmail] = useState<string>('');
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const { toast } = useToast();

  const handleRegister = async () => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: `${firstName} ${lastName}`,
        },
      },
    });

    if (error) {
      console.error('Signup error:', error);
      toast({
        title: 'FAIL',
        description: 'User registration failed',
      });
    } else {
      console.log('data:', data);
      toast({
        title: 'SUCCESS',
        description: 'User signed up successfully. Please confirm your email to sign in',
      });
      setLoginMode(true);
    }
  };

  return (
    <div className='border-[#E2E8F0] rounded-[8px] bg-white flex flex-col gap-3'>
      <h1 className='text-black'>
        <strong>REGISTER</strong>
      </h1>
      <h4 className='text-[#64748b]'>Create your account and stay informed instantly.</h4>

      <div>
        <h3 className='text-black'>First Name</h3>
        <Input
          placeholder=''
          className='bg-white border-gray-200 text-black focus:border-black'
          onChange={(e) => setFirstName(e.target.value)}
        />
      </div>

      <div>
        <h3 className='text-black'>Last Name</h3>
        <Input
          placeholder=''
          className='bg-white border-gray-200 text-black focus:border-black'
          onChange={(e) => setLastName(e.target.value)}
        />
      </div>

      <div>
        <h3 className='text-black'>Email</h3>
        <Input
          placeholder='m@example'
          className='bg-white border-gray-200 text-black focus:border-black'
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <h3 className='text-black'>Password</h3>
        <Input
          placeholder=''
          type='password'
          className='bg-white border-gray-200 text-black focus:border-black'
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div>
        <h3 className='text-black'>Confirm Password</h3>
        <Input
          placeholder=''
          type='password'
          className='bg-white border-gray-200 text-black focus:border-black'
          onChange={(e) => e.target.value}
        />
      </div>

      <div className='flex flex-col gap-3'>
        <Button className='text-white bg-black' onClick={handleRegister}>
          REGISTER
        </Button>
        <div className='flex justify-center items-center gap-3'>
          <h3 className='text-black'>{`Already have an account?`} </h3>
          <Button
            variant={'link'}
            className='text-black font-bold px-0 underline'
            onClick={() => setLoginMode(true)}
          >
            Sign in
          </Button>
        </div>
      </div>
    </div>
  );
};

export const Authentication = () => {
  const [loginMode, setLoginMode] = useState<boolean>(true);
  const [isVisible, setVisible] = useState<boolean>(false);
  const { userInfo } = useMainStore();
  const [avatar, setAvatar] = useState<string>('');
  const [loggedIn, setLoggedIn] = useState<boolean>(false);
  const { isMobile } = useMainStore();

  const getAvatarFallback = (name: string) => {
    const names = name.replace('.', ' ').replace('_', ' ').split(' ');
    return names[0][0].toUpperCase() + names[1][0].toUpperCase();
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.log('lgout error:', error);
    } else {
      console.log('logout success');
      setLoggedIn(false);
      setVisible(false);
    }
  };

  useEffect(() => {
    if (!userInfo) return;
    if (userInfo.user_metadata) {
      setLoggedIn(true);
      setAvatar(getAvatarFallback(userInfo.user_metadata.display_name));
    } else {
      setLoggedIn(false);
    }
  }, [userInfo]);

  return (
    <div>
      {loggedIn ? (
        isMobile ? (
          <Drawer open={isVisible} onOpenChange={setVisible}>
            <DrawerTrigger onClick={() => setVisible(true)}>
              <Avatar className=''>
                <AvatarFallback className='bg-black text-white font-bold'>{avatar}</AvatarFallback>
              </Avatar>
            </DrawerTrigger>
            <DrawerContent className='m-2 px-5 pb-5'>
              <DrawerHeader className='hidden'>
                <DrawerTitle></DrawerTitle>
                <DrawerDescription></DrawerDescription>
              </DrawerHeader>
              <div className='flex flex-col gap-3 w-full'>
                <h1 className='text-[24px] font-bold text-black'>
                  {userInfo?.user_metadata.display_name}
                </h1>
                <h1 className='font-bold text-black'>Email: {userInfo?.email}</h1>
                <h1 className='font-bold text-black'>
                  Phone Number: {userInfo?.phone ? userInfo.phone : 'N/A'}
                </h1>
                <Separator className='border border-gray-300 my-3' />
                <Button onClick={handleLogout}>LOGOUT</Button>
              </div>
            </DrawerContent>
          </Drawer>
        ) : (
          <Popover open={isVisible} onOpenChange={setVisible}>
            <PopoverTrigger onClick={() => setVisible(true)}>
              <Avatar className=''>
                <AvatarFallback className='bg-black text-white font-bold'>{avatar}</AvatarFallback>
              </Avatar>
            </PopoverTrigger>
            <PopoverContent className='w-[400px] bg-white border-gray-300 flex gap-3 flex-col'>
              <h1 className='text-[24px] font-bold text-black'>
                {userInfo?.user_metadata.display_name}
              </h1>
              <h1 className='font-bold text-black'>Email: {userInfo?.email}</h1>
              <h1 className='font-bold text-black'>
                Phone Number: {userInfo?.phone ? userInfo.phone : 'N/A'}
              </h1>
              <Separator className='border border-gray-300' />
              <Button onClick={handleLogout}>LOGOUT</Button>
            </PopoverContent>
          </Popover>
        )
      ) : isMobile ? (
        <Drawer open={isVisible} onOpenChange={setVisible}>
          <DrawerTrigger
            onClick={() => setVisible(true)}
            className='bg-black shadow-none p-2.5 hover:bg-black rounded-md h-[40px]'
          >
            <Image
              src={Person}
              alt='Person'
              width={20}
              height={20}
              className='svg-icon filter invert'
            />
          </DrawerTrigger>
          <DrawerContent className='m-2 px-5 pb-5'>
            <DrawerHeader>
              <DrawerTitle></DrawerTitle>
              <DrawerDescription></DrawerDescription>
            </DrawerHeader>
            {loginMode ? (
              <Login setLoginMode={setLoginMode} setVisible={setVisible} />
            ) : (
              <Register setLoginMode={setLoginMode} setVisible={setVisible} />
            )}
          </DrawerContent>
        </Drawer>
      ) : (
        <Popover open={isVisible} onOpenChange={setVisible}>
          <PopoverTrigger
            onClick={() => setVisible(true)}
            className='bg-black shadow-none p-2.5 hover:bg-black rounded-md h-[40px]'
          >
            <Image
              src={Person}
              alt='Person'
              width={20}
              height={20}
              className='svg-icon filter invert'
            />
          </PopoverTrigger>
          <PopoverContent
            className='w-[400px] bg-white border-gray-300
        '
          >
            {loginMode ? (
              <Login setLoginMode={setLoginMode} setVisible={setVisible} />
            ) : (
              <Register setLoginMode={setLoginMode} setVisible={setVisible} />
            )}
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
};
