'use client';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import Notifications from '@/components/svg/notifications.svg';
import Close from '@/components/svg/close.svg';
import ReadAllIcon from '@/components/svg/read-all.svg';
import { ReactElement, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@radix-ui/react-scroll-area';
import { IActivity } from '@/store/main.type';
import { useMainStore } from '@/store/main.store';
import { ACTIVITY_ICONS } from '@/consts/trans.const';
import { formatDate, timeAgo } from '@/utils/time.utils';
import { supabase } from '@/lib/supabase.lib';
import Spinner from '../@core/spinner.component';

interface INotificationProps {
  id?: string;
  title?: string;
  description?: string;
  icon?: ReactElement;
  time?: string;
  location?: string;
  activityType?: string;
  verificationStatus?: string;
  note?: string;
  className?: string;
  read?: boolean;
}

const NotificationItem = (props: INotificationProps) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { title, icon, time, note, read, id } = props;
  const { userInfo, userActivities, removeUserActivity } = useMainStore();

  const handleNotificationClick = async () => {
    if (!(userInfo && userInfo.id)) return;
    if (read) return;

    const userId = userInfo.id;
    const { data, error } = await supabase
      .from('user_activities')
      .delete()
      .match({ user_id: userId, activity_id: id });
    if (error) {
      console.error('Error deleting record:', error);
    } else {
      const findIndex = userActivities.findIndex(
        (userActivity) => userActivity.user_id === userId && userActivity.activity_id === id
      );
      if (findIndex >= 0) {
        const userActivity = userActivities[findIndex];
        removeUserActivity(userActivity.id);
      }
      console.log('Record deleted successfully:', data);
    }
  };

  return (
    <div
      className={cn(
        'relative flex w-full rounded-md border border-gray-200 p-3 bg-white gap-1 items-start',
        !read ? 'hover:bg-gray-50 hover:shadow-md hover:cursor-pointer' : ''
      )}
      onClick={handleNotificationClick}
    >
      {!read ? (
        <Badge variant='default' className='absolute right-0 mr-2'>
          New
        </Badge>
      ) : null}
      <div className='flex w-[80px] mt-2'>{icon}</div>
      <div className='w-full rounded-md flex flex-col gap-1'>
        <div className='flex flex-col justify-between'>
          <label className='text-gray-500 text-[14px]'>{timeAgo(time as string)}</label>
          <h2 className='font-bold text-[20px] text-black'>{title}</h2>
        </div>
        <div className='flex flex-col w-full justify-between'>
          <label className='text-black'>{note}</label>
        </div>
        <div className='flex flex-col w-full justify-between'>
          <label className='text-gray-400 text-[12px]'>{formatDate(time as string)}</label>
        </div>
      </div>
    </div>
  );
};

export const Notification = (props: INotificationProps) => {
  const { className } = props;
  const [isVisible, setVisible] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<IActivity[]>([]);
  const {
    activities,
    userActivities,
    userInfo,
    setUnreadNotificationsCount,
    unreadNotificationsCount,
    setUserActivities,
  } = useMainStore();
  const [removing, setRemoving] = useState<boolean>(false);
  const handleRemoveAll = async () => {
    if (!(userInfo && userInfo.id)) return;
    if (!unreadNotificationsCount) return;

    try {
      setRemoving(true);
      const userId = userInfo.id;
      const { error } = await supabase.from('user_activities').delete().match({ user_id: userId });
      if (error) {
        console.error('Error deleting record:', error);
      } else {
        setUserActivities([]);
        setRemoving(false);
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      console.log('err:', err);
      setRemoving(false);
    }
  };

  useEffect(() => {
    if (!activities) return;

    let count = 0;
    const result = activities.map((activity) => {
      const { id } = activity;
      const index = userActivities.findIndex((userActivity) => userActivity.activity_id === id);
      if (index >= 0) {
        activity.is_read = false;
        count += 1;
        return activity;
      } else {
        activity.is_read = true;
      }

      return null;
    });
    const notifications = result.filter((activity) => activity !== null);
    setNotifications(notifications);
    setUnreadNotificationsCount(count);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activities, userActivities]);

  return (
    <div>
      <Popover open={isVisible} onOpenChange={setVisible}>
        <PopoverTrigger
          onClick={() => setVisible(true)}
          className={cn(
            className,
            'relative bg-black shadow-none p-2.5 hover:bg-black rounded-md h-[40px] overflow-visible'
          )}
        >
          {unreadNotificationsCount > 0 ? (
            <Badge
              hidden={true}
              variant='default'
              className='absolute z-50 min-w-[22px] justify-center top-[-6px] right-[-6px] bg-[#FF1616] hover:bg-[#FF1616] rounded-full px-1 py-0.5'
            >
              {unreadNotificationsCount}
            </Badge>
          ) : null}
          <div className='relative '>
            <Image
              src={Notifications}
              alt='Person'
              width={20}
              height={20}
              className='svg-icon filter invert'
            />
          </div>
        </PopoverTrigger>
        <PopoverContent className='w-[400px] p-0 overflow-hidden mr-3'>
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
          <ScrollArea className='max-h-[80vh] w-full rounded-md mb-3 overflow-auto'>
            <div className='p-5'>
              <div className='flex w-full justify-between'>
                <div className='font-bold text-black'>NOTIFICATIONS</div>
              </div>
              <div className='flex flex-row-reverse w-full mb-3 text-black'>
                <div
                  className={cn(
                    'flex flex-row-reverse items-center w-fit rounded-md p-2  text-black',
                    unreadNotificationsCount ? 'hover:bg-gray-50 hover:cursor-pointer' : ''
                  )}
                  onClick={handleRemoveAll}
                >
                  Mark All As Read
                  {removing ? (
                    <Spinner size={14} color='ffffff' className='border-black mx-3' />
                  ) : (
                    <Image
                      src={ReadAllIcon}
                      className='mr-3'
                      alt='read-all'
                      width={24}
                      height={24}
                    />
                  )}
                </div>
              </div>
              <div className='flex w-full gap-2 flex-col items-center'>
                {notifications.length ? (
                  notifications.map((notification, index) => (
                    <NotificationItem
                      id={notification.id}
                      title={notification.title}
                      description={notification.message}
                      // eslint-disable-next-line @next/next/no-img-element
                      icon={<img src={ACTIVITY_ICONS[notification.activity_type - 1]} alt='raid' />}
                      verificationStatus='Community Verified'
                      location={notification.location}
                      time={notification.occured_at}
                      activityType='ICE Raid'
                      note={notification.message}
                      read={notification.is_read}
                      key={index}
                    />
                  ))
                ) : (
                  <div className='text-gray-400'>No unread notifications</div>
                )}
              </div>
            </div>
          </ScrollArea>
          {/* <div className='bg-black text-white py-2 flex justify-center text-[14px] font-bold'>
            VIEW ALL
          </div> */}
        </PopoverContent>
      </Popover>
    </div>
  );
};
