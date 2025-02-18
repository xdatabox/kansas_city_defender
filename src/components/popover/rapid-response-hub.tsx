'use client';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import Image from 'next/image';
import RingVolumeIcon from '@/components/svg/rign-volume.svg';
import CallIcon from '@/components/svg/call.svg';
import HandshakeIcon from '@/components/svg/handshake.svg';
import ApartmentIcon from '@/components/svg/apartment.svg';
import Close from '@/components/svg/close.svg';
import { Button } from '../ui/button';
import { useState } from 'react';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { useMainStore } from '@/store/main.store';

export const RapidResponseHub = () => {
  const [isVisible, setVisible] = useState<boolean>(false);
  const { isMobile } = useMainStore();

  return isMobile ? (
    <Drawer>
      <DrawerTrigger
        onClick={() => setVisible(true)}
        className='flex items-center gap-1 text-sm bg-transparent text-black shadow-none hover:text-black hover:bg-transparent max-sm:w-full max-sm:border-2 max-sm:rounded-md max-sm:p-3 border-gray-200 justify-center'
      >
        <Image src={RingVolumeIcon} alt='Logo' width={20} height={20} />
        Rapid Response Hub
      </DrawerTrigger>
      <DrawerContent className='w-auto p-0 overflow-hidden mx-2'>
        <DrawerHeader className='hidden'>
          <DrawerTitle></DrawerTitle>
          <DrawerDescription></DrawerDescription>
        </DrawerHeader>
        <div className='p-5'>
          <div className='font-bold text-[24px] text-black'>RAPID RESPONSE HUB</div>
          <div className='text-[#64748b] py-2'>
            Get instant help from legal aid, shelters, and support networks.
          </div>
          <div className='flex flex-col gap-4 w-full mt-3'>
            <Button className='flex w-full text-[14px] font-bold'>
              <Image src={CallIcon} alt='call' width={24} height={24} />
              <a target='_blank' href='https://airrkc.org/'>
                AIRR
              </a>
            </Button>
            <Button variant={'outline'} className='flex w-full text-[14px] font-bold'>
              <Image src={HandshakeIcon} alt='call' width={24} height={24} />
              LoudLight
            </Button>
            <Button variant={'outline'} className='flex w-full text-[14px] font-bold'>
              <Image src={ApartmentIcon} alt='call' width={24} height={24} />
              KCMODA
            </Button>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  ) : (
    <div className='max-sm:flex max-sm:w-full'>
      <Popover open={isVisible} onOpenChange={setVisible}>
        <PopoverTrigger
          onClick={() => setVisible(true)}
          className='flex items-center gap-1 text-sm bg-transparent text-black shadow-none hover:text-black hover:bg-transparent max-sm:w-full max-sm:border-2 max-sm:rounded-md max-sm:p-3 justify-center'
        >
          <Image src={RingVolumeIcon} alt='Logo' width={20} height={20} />
          Rapid Response Hub
        </PopoverTrigger>
        <PopoverContent className='w-[400px] p-0 overflow-hidden'>
          <div className='absolute right-3 top-3 cursor-pointer rounded-full p-1 hover:bg-gray-300 transition-colors duration-300'>
            <Image
              className=''
              src={Close}
              alt='close'
              width={16}
              height={16}
              onClick={() => setVisible(false)}
            />
          </div>
          <div className='p-5'>
            <div className='font-bold text-[24px] text-black'>RAPID RESPONSE HUB</div>
            <div className='text-[#64748b] py-2'>
              Get instant help from legal aid, shelters, and support networks.
            </div>
            <div className='flex flex-col gap-4 w-full mt-3'>
              <Button className='flex w-full text-[14px] font-bold'>
                <Image src={CallIcon} alt='call' width={24} height={24} />
                <a target='_blank' href='https://airrkc.org/'>
                  AIRR
                </a>
              </Button>
              <Button variant={'outline'} className='flex w-full text-[14px] font-bold'>
                <Image src={HandshakeIcon} alt='call' width={24} height={24} />
                LoudLight
              </Button>
              <Button variant={'outline'} className='flex w-full text-[14px] font-bold'>
                <Image src={ApartmentIcon} alt='call' width={24} height={24} />
                KCMODA
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
