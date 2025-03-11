'use client';
import Image from 'next/image';
import Logo from '@/components/svg/logo.svg';
import MenuIcon from '@/components/svg/menu.svg';
import { Authentication } from '../popover/auth.component';
import { Notification } from '../popover/notifications.component';
import { KnowYourRights } from '../popover/know-your-rights.component';
import { RapidResponseHub } from '../popover/rapid-response-hub';
import { ReportIceActivity } from '../popover/report-ice-activity';
import { CitySearch } from '../city-search';
import { useEffect, Fragment } from 'react';
import { Separator } from '../ui/separator';
import { useMainStore } from '@/store/main.store';
import { HelpCircle } from 'lucide-react';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import React from 'react';
import { cn } from '@/lib/utils';

const HeaderMobile = () => {
  const { setTourKey, mobileShowmoreOpened, setMobileShowmoreOpened, tourKey } = useMainStore();

  return (
    <div className='flex flex-col z-20 justify-between p-2 py-4 items-start w-full h-[143px] bg-[#F8FAFC] border-b-2 dark:border-gray-200'>
      <div className='flex gap-10 items-center w-full justify-between'>
        <Image priority={true} src={Logo} alt='Logo' width={80} height={40} />
        {/* <Image priority={true} src='/images/logo.webp' alt='Logo' width={80} height={40} /> */}

        <div className='flex gap3'>
          <div
            id='tour-map-help'
            className='relative bg-black shadow-none p-2.5 rounded-md h-[40px] overflow-visible mr-4'
          >
            <div
              className='relative flex items-center'
              onClick={() => setTourKey('map_interaction')}
            >
              <HelpCircle size={20} className='text-white' />
            </div>
          </div>
          <Notification className='mr-4' />
          <Authentication />
        </div>
      </div>

      <Separator className='my-4' />

      <div className='flex w-full justify-between items-center'>
        <CitySearch className='w-[350px]' />
        <Drawer
          open={mobileShowmoreOpened}
          onOpenChange={setMobileShowmoreOpened}
          modal={tourKey ? false : true}
        >
          <DrawerTrigger className='flex items-center gap-1 text-sm bg-transparent text-black shadow-none hover:text-black hover:bg-transparent'>
            <div
              id='tour-mobile-expand'
              className='w-[40px] h-[40px] flex justify-center items-center bg-black rounded-md'
              onTouchStart={() => console.log('touch started')}
              onTouchEnd={() => console.log('touch started')}
            >
              <Image src={MenuIcon} alt='menu' />
            </div>
          </DrawerTrigger>
          <DrawerContent className='w-auto p-0 overflow-hidden mx-2'>
            <DrawerHeader className='hidden'>
              <DrawerTitle></DrawerTitle>
              <DrawerDescription></DrawerDescription>
            </DrawerHeader>
            <div
              className={cn(
                'flex flex-col gap-3 justify-between items-center p-5',
                tourKey ? 'pointer-events-none' : ''
              )}
            >
              <RapidResponseHub />

              <KnowYourRights />

              <ReportIceActivity />
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </div>
  );
};

export const Header = () => {
  const { isMobile, setIsMobile, setTourKey } = useMainStore();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768); // Mobile is <= 768px
    };

    handleResize(); // Check on initial load
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Fragment>
      {isMobile ? (
        <HeaderMobile />
      ) : (
        <div className='flex z-20 justify-between px-4 items-center w-full h-[64px] bg-[#F8FAFC] border-b-2 dark:border-gray-200'>
          <div className='flex gap-10 items-center'>
            <Image priority={true} src={Logo} alt='Logo' width={80} height={40} />
            {/* <Image priority={true} src='/images/logo.webp' alt='Logo' width={80} height={40} /> */}

            <CitySearch />
            {/* <Select>
            <SelectTrigger className='w-[384px] h-[40px] bg-white'>
              <SelectValue placeholder='Search city, street or ZIP' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='light'>Light</SelectItem>
              <SelectItem value='dark'>Dark</SelectItem>
              <SelectItem value='system'>System</SelectItem>
            </SelectContent>
          </Select> */}
          </div>

          <div className='flex gap-10 justify-between items-center'>
            <RapidResponseHub />

            <KnowYourRights />

            <div className='flex gap-5'>
              <ReportIceActivity />

              <div className='w-[1px] border-l-[1px] h-[40px] dark:border-gray-200'></div>

              <div className='flex gap3 items-center'>
                <div className='relative bg-black shadow-none p-2.5 rounded-md h-[40px] overflow-visible mr-4'>
                  <div
                    id='tour-map-help'
                    className='relative flex items-center cursor-pointer'
                    onClick={() => setTourKey('map_interaction')}
                  >
                    <HelpCircle size={20} className='text-white' />
                  </div>
                </div>
                <Notification className='mr-4' />
                <Authentication />
              </div>
            </div>
          </div>
        </div>
      )}
    </Fragment>
  );
};
