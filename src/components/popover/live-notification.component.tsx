import React, { ReactElement } from 'react';
import { useMainStore } from '@/store/main.store';

interface ILiveNotificationProps {
  title?: string;
  description?: string;
  icon: ReactElement;
  time: number;
  location: string;
  activityType: string;
  verificationStatus: string;
  note: string;
}

export const LiveNotification = (props: ILiveNotificationProps) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { title, description, icon, time, location, activityType, verificationStatus, note } =
    props;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { isMobile } = useMainStore();

  return (
    <div className='fixed left-[50%] top-[50%] z-50 flex flex-col w-[350px] rounded-md shadow-md p-3 bg-white gap-3'>
      <div className='flex gap-3 mt-3'>
        {icon}
        <div className='flex flex-col justify-between'>
          <h2 className='font-bold text-[20px]'>{title}</h2>
          <label className='text-gray-500 text-[14px]'>5 mins ago</label>
        </div>
      </div>
      <div className='shadow-sm rounded-md flex flex-col p-3 gap-1'>
        <div className='flex w-full justify-between'>
          <label className='text-gray-500 text-[12px]'>location</label>
          <label className='font-bold'>{location}</label>
        </div>
        <div className='flex w-full justify-between'>
          <label className='text-gray-500 text-[12px]'>Activity Type</label>
          <label className='font-bold'>{activityType}</label>
        </div>
        <div className='flex w-full justify-between'>
          <label className='text-gray-500 text-[12px]'>Verification Status</label>
          <label className='font-bold'>{verificationStatus}</label>
        </div>
        <div className='flex flex-col w-full justify-between'>
          <label className='text-gray-500 text-[12px]'>Note</label>
          <label className='font-bold'>{note}</label>
        </div>
      </div>
    </div>
  );
};
