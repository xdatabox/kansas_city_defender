'use client';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import Image from 'next/image';
import Notifications from '@/components/svg/notifications.svg';
import Close from '@/components/svg/close.svg';
import ReadAllIcon from '@/components/svg/read-all.svg';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface INotificationProps {
  className?: string;
}

const NotificationItem = () => {
  return (
    <div className='flex w-full border-2'>
      <div className='flex w-[20%] py-2 justify-center items-start'>asdf</div>
      <div className='flex flex-col w-full border-2'>
        <div>5h ago</div>
        <h2>High-Risk Zone Detected Nearby</h2>
        <div>contentasdfasdfasdfasdf&nbsp; asdfasdfsadfsfdaf</div>
        <div>Thursday 25, Feb</div>
      </div>
    </div>
  );
};
export const Notification = (props: INotificationProps) => {
  const { className } = props;
  const [isVisible, setVisible] = useState<boolean>(false);

  return (
    <div>
      <Popover open={isVisible} onOpenChange={setVisible}>
        <PopoverTrigger
          onClick={() => setVisible(true)}
          className={cn(
            className,
            'bg-[#F1F5F9] shadow-none p-2.5 hover:bg-[#F1F5F9] rounded-md h-[40px]'
          )}
        >
          <Image src={Notifications} alt='Person' width={20} height={20} />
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
            <div className='flex w-full justify-between'>
              <div className='font-bold'>NOTIFICATIONS</div>
            </div>
            <div className='flex flex-row-reverse w-full'>
              Mark All As Read
              <Image src={ReadAllIcon} className='mr-3' alt='read-all' width={24} height={24} />
            </div>
            <div className='flex w-full'>
              <NotificationItem />
            </div>
          </div>
          <div className='bg-black text-white py-2 flex justify-center text-[14px] font-bold'>
            VIEW ALL
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
