'use client';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import Image from 'next/image';
import RingVolumeIcon from '@/components/svg/rign-volume.svg';
// import CallIcon from '@/components/svg/call.svg';
// import HandshakeIcon from '@/components/svg/handshake.svg';
// import ApartmentIcon from '@/components/svg/apartment.svg';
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
import { Separator } from '@radix-ui/react-separator';

export const RapidResponseHub = () => {
  const [isVisible, setVisible] = useState<boolean>(false);
  const { isMobile } = useMainStore();

  return isMobile ? (
    <Drawer modal={false}>
      <DrawerTrigger
        id='tour-rapid-response-hub'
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
          <div className='text-[#64748b] py-2  text-[14px]'>
            Need immediate support? Our Verified Org Partners offer Hotlines, Community Defense,
            Know Your Rights, & Support Networks. Tap below to connect!
          </div>
          <div className='flex flex-col gap-1 w-full mt-3'>
            <Button className='flex w-full text-[14px] font-bold'>
              {/* <Image src={CallIcon} alt='call' width={24} height={24} /> */}
              <a target='_blank' href='https://airrkc.org/'>
                AIRR
              </a>
            </Button>
            <div className='text-[12px] mt-1 text-gray-500'>
              {`Community Defense, Advocacy, Organizing & Hotline to Report local ICE activity
              (`}
              <a className='text-blue-600 hover:underline' href='tel:9139992398' target='_blank'>
                913.999.2398
              </a>
              {`)(`}
              <a
                className='text-blue-600 hover:underline'
                href='https://airrkc.org/donate'
                target='_blank'
              >
                Donate
              </a>
              {`)`}
            </div>
            <Separator className='my-1  border-t border-gray-300 ' />

            <Button variant={'outline'} className='flex w-full text-[14px] font-bold'>
              {/* <Image src={ApartmentIcon} alt='call' width={24} height={24} /> */}
              <a href='https://www.ksmoda.org/about' target='_blank'>
                KCMODA
              </a>
            </Button>
            <div className='text-[12px] mt-1 text-gray-500'>
              {`DACA Clinic + advocate for immigrant rights and higher education for undocumented youth`}
            </div>
            <Separator className='my-1  border-t border-gray-300 ' />

            <Button variant={'outline'} className='flex w-full text-[14px] font-bold'>
              {/* <Image src={HandshakeIcon} alt='call' width={24} height={24} /> */}
              <a href='https://www.loudlight.org/' target='_blank'>
                New Frontiers
              </a>
            </Button>
            <div className='text-[12px] mt-1 text-gray-500'>
              Organizing, Policy & Advocacy, Direct Action & Rapid Response {` (`}
              <a className='text-blue-600 hover:underline' href='tel:9012319819' target='_blank'>
                (901)-231-9819
              </a>
              {`)(`}
              <a
                className='text-blue-600 hover:underline'
                href='https://www.instagram.com/ournewfrontiers'
                target='_blank'
              >
                @ournewfrontiers
              </a>
              {`)`}
            </div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  ) : (
    <div className='max-sm:flex max-sm:w-full'>
      <Popover open={isVisible} onOpenChange={setVisible}>
        <PopoverTrigger
          id='tour-rapid-response-hub'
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
            <div className='text-[#64748b] py-2 text-[14px]'>
              Need immediate support? Our Verified Org Partners offer Hotlines, Community Defense,
              Know Your Rights, & Support Networks. Tap below to connect!
            </div>
            <div className='flex flex-col gap-1 w-full mt-3'>
              <Button className='flex w-full text-[14px] font-bold'>
                {/* <Image src={CallIcon} alt='call' width={24} height={24} /> */}
                <a target='_blank' href='https://airrkc.org/'>
                  AIRR
                </a>
              </Button>
              <div className='text-[12px] mt-1 text-gray-500'>
                {`Community Defense, Advocacy, Organizing & Hotline to Report local ICE activity
              (`}
                <a className='text-blue-600 hover:underline' href='tel:9139992398' target='_blank'>
                  913.999.2398
                </a>
                {`)(`}
                <a
                  className='text-blue-600 hover:underline'
                  href='https://airrkc.org/donate'
                  target='_blank'
                >
                  Donate
                </a>
                {`)`}
              </div>
              <Separator className='my-1  border-t border-gray-300 ' />

              <Button variant={'outline'} className='flex w-full text-[14px] font-bold'>
                {/* <Image src={ApartmentIcon} alt='call' width={24} height={24} /> */}
                <a href='https://www.ksmoda.org/about' target='_blank'>
                  KCMODA
                </a>
              </Button>
              <div className='text-[12px] mt-1 text-gray-500'>
                {`DACA Clinic + advocate for immigrant rights and higher education for undocumented youth`}
              </div>

              <Separator className='my-1  border-t border-gray-300 ' />

              <Button variant={'outline'} className='flex w-full text-[14px] font-bold'>
                {/* <Image src={HandshakeIcon} alt='call' width={24} height={24} /> */}
                <a href='https://www.loudlight.org/' target='_blank'>
                  New Frontiers
                </a>
              </Button>
              <div className='text-[12px] mt-1 text-gray-500'>
                Organizing, Policy & Advocacy, Direct Action & Rapid Response{` (`}
                <a className='text-blue-600 hover:underline' href='tel:9012319819' target='_blank'>
                  (901)-231-9819
                </a>
                {`)(`}
                <a
                  className='text-blue-600 hover:underline'
                  href='https://www.instagram.com/ournewfrontiers'
                  target='_blank'
                >
                  @ournewfrontiers
                </a>
                {`)`}
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
