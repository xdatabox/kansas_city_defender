'use client';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import Image from 'next/image';
import Notifications from '@/components/svg/notifications.svg';
import Close from '@/components/svg/close.svg';
import ReadAllIcon from '@/components/svg/read-all.svg';
import { ReactElement, useState } from 'react';
import { cn } from '@/lib/utils';

interface INotificationProps {
  title?: string;
  description?: string;
  icon?: ReactElement;
  time?: number;
  location?: string;
  activityType?: string;
  verificationStatus?: string;
  note?: string;
  className?: string;
}

const NotificationItem = (props: INotificationProps) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { title, description, icon, time, location, activityType, verificationStatus, note } =
    props;

  return (
    <div className='flex w-full rounded-md border border-gray-200 p-3 bg-white gap-1 items-start'>
      <div className='flex w-[80px] mt-2'>{icon}</div>
      <div className='w-auto rounded-md flex flex-col gap-1'>
        <div className='flex flex-col justify-between'>
          <label className='text-gray-500 text-[14px]'>5 mins ago</label>
          <h2 className='font-bold text-[20px] text-black'>{title}</h2>
        </div>
        <div className='flex flex-col w-full justify-between'>
          <label className='text-black'>{note}</label>
        </div>
        <div className='flex flex-col w-full justify-between'>
          <label className='text-gray-400 text-[12px]'>Friday 25th, 1:36PM</label>
        </div>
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
              <div className='font-bold text-black'>NOTIFICATIONS</div>
            </div>
            <div className='flex flex-row-reverse w-full mb-3 text-black'>
              Mark All As Read
              <Image src={ReadAllIcon} className='mr-3' alt='read-all' width={24} height={24} />
            </div>
            <div className='flex w-full gap-2 flex-col'>
              <NotificationItem
                title='ICE RAID REPORTED'
                description='desc'
                icon={<img src='./images/notifications/ice-raid.png' alt='raid' />}
                verificationStatus='Community Verified'
                location='SE 40 Road'
                time={Date.now()}
                activityType='ICE Raid'
                note='ICE checkpoint near the gas station, multiple vehicles stopped'
              />
              <NotificationItem
                title='ICE RAID REPORTED'
                description='desc'
                icon={<img src='./images/notifications/ice-raid.png' alt='raid' />}
                verificationStatus='Community Verified'
                location='SE 40 Road'
                time={Date.now()}
                activityType='ICE Raid'
                note='ICE checkpoint near the gas station, multiple vehicles stopped'
              />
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
