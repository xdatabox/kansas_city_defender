import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useMainStore } from '@/store/main.store';
import { ScrollArea, ScrollBar } from '../ui/scroll-area';
import { ACTIVITY_ICONS } from '@/consts/trans.const';
import { supabase } from '@/lib/supabase.lib';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';
import { formatDate, timeAgo } from '@/utils/time.utils';
import { Dispatch, ReactElement, SetStateAction, useEffect, useState } from 'react';
import {
  Pagination,
  PaginationContent,
  // PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { IActivity } from '@/store/main.type';
import _ from 'lodash';
import { Switch } from '../ui/switch';
import TrustedSourceIcon from '@/components/svg/trusted-source.svg';
import Image from 'next/image';
import { Button } from '../ui/button';
import LocationIcon from '@/components/svg/location.svg';

interface INotificationProps {
  id?: string;
  title?: string;
  description?: string;
  icon?: ReactElement;
  time?: string;
  location?: string;
  activityType?: string;
  verificationStatus?: boolean | null;
  note?: string;
  className?: string;
  read?: boolean;
  lng: number;
  lat: number;
  setLegendVisible: Dispatch<SetStateAction<boolean>>;
}

const NotificationItem = (props: INotificationProps) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { title, icon, time, note, read, id, verificationStatus, lng, lat, setLegendVisible } =
    props;
  const { userInfo, userActivities, removeUserActivity, isAdmin, map } = useMainStore();
  const [verifiedOn, setVerifiedOn] = useState<boolean>(verificationStatus as boolean);

  const handleVerifiedOnChange = async (checked: boolean) => {
    const { error } = await supabase.from('activities').update({ verified: checked }).eq('id', id);
    if (error) console.log('check verification failed error:', error);
    else {
      setVerifiedOn(checked);
    }
  };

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

  const handleFly = () => {
    console.log('asdfasdf:', lng, lat);
    if (map) {
      map.flyTo({ center: [lng, lat], zoom: 15 });
      setLegendVisible(false);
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
      <div className='absolute flex items-center gap-3 right-0 mr-2'>
        {!read ? (
          <Badge variant='default' className=''>
            New
          </Badge>
        ) : null}
        <Button variant={'secondary'} className='p-0 px-2' onClick={handleFly}>
          <Image src={LocationIcon} alt='location' width={20} height={20} />
        </Button>
      </div>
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
        <div className='flex w-full justify-between items-center'>
          <label className='text-gray-500 text-[12px]'>Verification Status</label>
          <div className='flex items-center justify-between gap-3 w-fit rounded-full h-[34px] bg-[#fbfbff] px-2'>
            <label className='font-bold text-[12px]'>
              {verifiedOn ? (
                <div className='flex gap-1 items-center'>
                  Trusted Source <Image src={TrustedSourceIcon} alt='' />
                </div>
              ) : (
                'Unverified'
              )}
            </label>
            {isAdmin ? (
              <Switch
                checked={verifiedOn}
                onCheckedChange={(checked) => handleVerifiedOnChange(checked)}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

interface ILegendContentProps {
  setLegendVisible: Dispatch<SetStateAction<boolean>>;
}

export const LegendContent = (props: ILegendContentProps) => {
  const { setLegendVisible } = props;
  const { activities } = useMainStore();
  const [pageCurrent, setPageCurrent] = useState<number>(1);
  // const [pageFrom, setPageFrom] = useState<number>(1);
  // const [pageTo, setPageTo] = useState<number>(1);
  const countPerPage = 10;
  const [pagesCount, setPagesCount] = useState<number>(1);
  const [legends, setLegends] = useState<IActivity[]>([]);
  const [displays, setDisplays] = useState<IActivity[]>([]);

  const handleValueChange = (value: string) => {
    let result: IActivity[] = [];
    switch (value) {
      case 'all':
        setLegends([...activities]);
        break;
      case 'raid':
        result = activities.filter((activity) => activity.activity_type === 1);
        setLegends([...result]);
        break;
      case 'checkpoint':
        result = activities.filter((activity) => activity.activity_type === 2);
        setLegends([...result]);
        break;
      case 'sighting':
        result = activities.filter((activity) => activity.activity_type === 3);
        setLegends([...result]);
        break;
      case 'deportation':
        result = activities.filter((activity) => activity.activity_type === 4);
        setLegends([...result]);
        break;
      case 'shelter':
        result = activities.filter((activity) => activity.activity_type === 5);
        setLegends([...result]);
        break;
      case 'mutual-aid':
        result = activities.filter((activity) => activity.activity_type === 6);
        setLegends([...result]);
        break;
    }
  };

  useEffect(() => {
    const count = legends.length;
    setPagesCount(Math.ceil(count / countPerPage));
    setPageCurrent(1);
    setDisplays(_.slice(legends, 0, countPerPage));
  }, [legends]);

  useEffect(() => {
    setDisplays(_.slice(legends, (pageCurrent - 1) * countPerPage, pageCurrent * countPerPage));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageCurrent]);

  useEffect(() => {
    setLegends([...activities]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className='overflow-hidden'>
      <Tabs
        defaultValue='all'
        className='w-auto '
        orientation='horizontal'
        onValueChange={handleValueChange}
      >
        <ScrollArea className='whitespace-nowrap rounded-md '>
          <TabsList className='w-full max-sm:flex-row'>
            <TabsTrigger value='all'>All</TabsTrigger>
            <TabsTrigger value='raid'>Raid</TabsTrigger>
            <TabsTrigger value='checkpoint'>Checkpoint</TabsTrigger>
            <TabsTrigger value='sighting'>Sighting</TabsTrigger>
            <TabsTrigger value='deportation'>Deportation</TabsTrigger>
            <TabsTrigger value='shelter'>Shelter</TabsTrigger>
            <TabsTrigger value='mutual-aid'>Mutual Aid</TabsTrigger>
          </TabsList>
          <ScrollBar orientation='horizontal' />
        </ScrollArea>
        {['all', 'raid', 'checkpoint', 'sighting', 'deportation', 'shelter', 'mutual-aid'].map(
          (item) => (
            <TabsContent value={item} key={`key_${item}`}>
              <ScrollArea className='h-[60vh]'>
                <div className='flex flex-col gap-2 pb-1 mb-1'>
                  {displays.map((notification: IActivity, index: number) => (
                    <NotificationItem
                      id={notification.id}
                      title={notification.title}
                      description={notification.message}
                      // eslint-disable-next-line @next/next/no-img-element
                      icon={<img src={ACTIVITY_ICONS[notification.activity_type - 1]} alt='raid' />}
                      verificationStatus={notification.verified}
                      location={notification.location}
                      time={notification.created_at}
                      activityType='ICE Raid'
                      note={notification.message}
                      read={notification.is_read}
                      lng={notification.lng}
                      lat={notification.lat}
                      key={index}
                      setLegendVisible={setLegendVisible}
                    />
                  ))}
                </div>
                <ScrollBar orientation='vertical' />
              </ScrollArea>
            </TabsContent>
          )
        )}

        <TabsContent value='password'>Change your password here.</TabsContent>
      </Tabs>

      <Pagination className='mt-3'>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={() => (pageCurrent > 1 ? setPageCurrent(pageCurrent - 1) : null)}
              href='#'
            />
          </PaginationItem>

          {_.times(pagesCount, (index) => (
            <PaginationItem>
              <PaginationLink
                href='#'
                key={`page_${index}`}
                isActive={pageCurrent === index + 1}
                onClick={() => setPageCurrent(index + 1)}
              >
                {index + 1}
              </PaginationLink>
            </PaginationItem>
          ))}

          {/* <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem> */}
          <PaginationItem>
            <PaginationNext
              onClick={() => (pageCurrent < pagesCount ? setPageCurrent(pageCurrent + 1) : null)}
              href='#'
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};
