'use client';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import Image from 'next/image';
import Close from '@/components/svg/close.svg';
import LocationIcon from '@/components/svg/location.svg';
import UploadIcon from '@/components/svg/upload.svg';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { ScrollArea } from '../ui/scroll-area';
import { useState } from 'react';
import { ACTITIVITY_TYPE } from '@/consts/trans.const';
import _ from 'lodash';
import { CitySearch } from '../city-search';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { useMainStore } from '@/store/main.store';

const IceContent = () => {
  return (
    <div>
      <div className='p-5'>
        <div className='font-bold text-[24px] text-black'>REPORT ICE ACTIVITY</div>
      </div>
      <ScrollArea className='sm:h-[500px] w-full rounded-md px-5 mb-3 max-sm:max-h-[80vh] overflow-auto '>
        <div className='text-[#64748b] py-2'>
          Report ICE activity instantly with location, type, and optional media—stay anonymous and
          help protect.
        </div>
        <div className='flex flex-col gap-6 w-full mt-3'>
          <div className='flex flex-col gap-2 w-auto mx-1'>
            <label className='text-black'>Location</label>
            <CitySearch className='w-full' />

            <div className='flex w-full flex-row-reverse'>
              <Button variant={'secondary'} className='bg-[#f1f5f9]'>
                Use Live Location
                <Image src={LocationIcon} alt='location' width={20} height={20} />
              </Button>
            </div>
          </div>
          <div className='flex flex-col gap-2 w-auto mx-1'>
            <label className='text-black'>Activity Type</label>
            <Select>
              <SelectTrigger className='w-full bg-white'>
                <SelectValue className='text-gray-300' placeholder='Select activity type' />
              </SelectTrigger>
              <SelectContent>
                {_.map(ACTITIVITY_TYPE, (item, key) => (
                  <SelectItem value={item.TYPE} key={key}>
                    {item.TYPE}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className='flex flex-col gap-2 w-auto mx-1'>
            <label className='text-black'>Upload Photos, Videos</label>
            <div className='flex justify-center items-center flex-col rounded-md border-dashed min-h-[100px] border-2 bg-[#f1f5f9] p-5 gap-2'>
              <Image src={UploadIcon} alt='upload' width={32} height={32} />
              <label className='text-gray-700'>Browse Files</label>
              <label className='italic font-thin text-center text-[12px] text-gray-500 px-5'>
                Supported formats Video (MP4, MOV, WMV, AVI), Photo (JPEG, PNG, TIFF)
              </label>
            </div>
          </div>
          <div className='flex flex-col gap-2 w-auto mx-1'>
            <label className='text-black'>Notes</label>
            <Textarea placeholder='Additional note' className='min-h-[90px]' />
          </div>
          <Button className='flex w-auto mx-1 text-[14px] font-bold'>REPORT ACTIVITY</Button>
        </div>
      </ScrollArea>
    </div>
  );
};
export const ReportIceActivity = () => {
  const [isVisible, setVisible] = useState<boolean>(false);
  const { isMobile } = useMainStore();

  return isMobile ? (
    <Drawer>
      <DrawerTrigger className='flex items-center gap-1 text-sm bg-transparent text-black shadow-none hover:text-black hover:bg-transparent justify-center  max-sm:w-full max-sm:rounded-md '>
        <div
          className='bg-[#FF1616] text-white hover:bg-[#FF1616] rounded-md p-3 max-sm:w-full flex justify-center'
          onClick={() => setVisible(true)}
        >
          REPORT ICE ACTIVITY
        </div>
      </DrawerTrigger>
      <DrawerContent className='w-auto p-0 overflow-hidden mx-2'>
        <DrawerHeader className='hidden'>
          <DrawerTitle></DrawerTitle>
          <DrawerDescription></DrawerDescription>
        </DrawerHeader>
        <IceContent />
      </DrawerContent>
    </Drawer>
  ) : (
    <div className='max-sm:flex max-sm:w-full'>
      <Popover open={isVisible} onOpenChange={setVisible}>
        <PopoverTrigger className='flex items-center gap-1 text-sm bg-transparent text-black shadow-none hover:text-black hover:bg-transparent justify-center  max-sm:w-full max-sm:rounded-md '>
          <div
            className='bg-[#FF1616] text-white hover:bg-[#FF1616] rounded-md p-3 max-sm:w-full flex justify-center'
            onClick={() => setVisible(true)}
          >
            REPORT ICE ACTIVITY
          </div>
        </PopoverTrigger>
        <PopoverContent className='w-[400px] h-[600px] p-0 overflow-hidden'>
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
          <IceContent />
        </PopoverContent>
      </Popover>
    </div>
  );
};
