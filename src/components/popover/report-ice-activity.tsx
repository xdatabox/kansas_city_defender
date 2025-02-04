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
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { ScrollArea } from '../ui/scroll-area';

export const ReportIceActivity = () => {
  return (
    <div>
      <Popover>
        <PopoverTrigger className='flex items-center gap-1 text-sm bg-transparent text-black shadow-none hover:text-black hover:bg-transparent'>
          <div className='bg-[#FF1616] text-white hover:bg-[#FF1616] rounded-md p-3'>
            REPORT ICE ACTIVITY
          </div>
        </PopoverTrigger>
        <PopoverContent className='w-[400px] h-[600px] p-0 overflow-hidden'>
          <div>
            <div className='p-5'>
              <Image
                className='absolute right-4 cursor-pointer'
                src={Close}
                alt='close'
                width={16}
                height={16}
              />
              <div className='font-bold text-[24px]'>REPORT ICE ACTIVITY</div>
            </div>
            <ScrollArea className='h-[500px] w-full rounded-md px-5'>
              <div className='text-[#64748b] py-2'>
                Report ICE activity instantly with location, type, and optional media—stay anonymous
                and help protect.
              </div>
              <div className='flex flex-col gap-6 w-full mt-3'>
                <div className='flex flex-col gap-2 w-auto mx-1'>
                  <label>Location</label>
                  <Input />
                  <div className='flex w-full flex-row-reverse'>
                    <Button variant={'secondary'} className='bg-[#f1f5f9]'>
                      Use Live Location
                      <Image src={LocationIcon} alt='location' width={20} height={20} />
                    </Button>
                  </div>
                </div>
                <div className='flex flex-col gap-2 w-auto mx-1'>
                  <label>Activity Type</label>
                  <Select>
                    <SelectTrigger className='w-full bg-white'>
                      <SelectValue className='text-gray-300' placeholder='Select activity type' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='light'>Light</SelectItem>
                      <SelectItem value='dark'>Dark</SelectItem>
                      <SelectItem value='system'>System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className='flex flex-col gap-2 w-auto mx-1'>
                  <label>Upload Photos, Videos</label>
                  <div className='flex justify-center items-center flex-col rounded-md border-dashed min-h-[100px] border-2 bg-[#f1f5f9] p-5 gap-2'>
                    <Image src={UploadIcon} alt='upload' width={32} height={32} />
                    <label className='text-gray-700'>Browse Files</label>
                    <label className='italic font-thin text-center text-[12px] text-gray-500 px-5'>
                      Supported formats Video (MP4, MOV, WMV, AVI), Photo (JPEG, PNG, TIFF)
                    </label>
                  </div>
                </div>
                <div className='flex flex-col gap-2 w-auto mx-1'>
                  <label>Notes</label>
                  <Textarea placeholder='Additional note' className='min-h-[90px]' />
                </div>
                <Button className='flex w-auto mx-1 text-[14px] font-bold'>REPORT ACTIVITY</Button>
              </div>
            </ScrollArea>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
