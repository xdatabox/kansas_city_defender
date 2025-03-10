'use client';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import Image from 'next/image';
import Close from '@/components/svg/close.svg';
import LocationIcon from '@/components/svg/location.svg';
import FileUploader from '../@core/file-uploader.component';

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
import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import { ACTITIVITY_TYPE, IActivityTypeItem } from '@/consts/trans.const';
import _ from 'lodash';
import { CitySearch, CitySearchHandle } from '../city-search';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { useMainStore } from '@/store/main.store';
import { Input } from '../ui/input';
import { getLocationInfo } from '@/utils/mapbox.util';
import { LngLat } from 'mapbox-gl';
import { supabase } from '@/lib/supabase.lib';
import Spinner from '../@core/spinner.component';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { DatePicker } from '../@core/date-picker';
import { formatToISOString } from '@/utils/time.utils';

interface IErrorType {
  title?: boolean;
  note?: boolean;
  activityType?: boolean;
}

interface IIceContentProps {
  setVisible: Dispatch<SetStateAction<boolean>>;
}

const HappenSwitch = () => {
  const { dateMode, setDateMode } = useMainStore();
  return (
    <div
      id='tour-map-interaction-pin'
      className='flex z-50 items-center space-x-2 dark:bg-gray-700'
    >
      <Label htmlFor='airplane-mode'>Now/Past</Label>
      <Switch checked={dateMode} onCheckedChange={(checked) => setDateMode(checked)} />
    </div>
  );
};

const IceContent = (props: IIceContentProps) => {
  const { setVisible } = props;
  const searchRef = useRef<CitySearchHandle>(null);
  const { marker, setSelectedLocation, selectedLocation, fileUrl, userInfo, occuredDate } =
    useMainStore();
  const [activityType, setActivityTYpe] = useState<IActivityTypeItem | null>(null);
  const [title, setTitle] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [uploading, setUploading] = useState<boolean>(false);
  const [usingLive, setUsingLive] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<boolean>(false);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [errors, setErrors] = useState<IErrorType>({
    title: false,
    note: false,
    activityType: false,
  });
  const [openDialog, setOpenDialog] = useState<boolean>(false);

  const handleUseLiveLocationClick = async () => {
    setUsingLive(true);
    console.log('marker:', marker);
    if (!marker) {
      setOpenDialog(true);
      setUsingLive(false);
      return;
    }

    const { lat, lng } = marker?.getLngLat() as LngLat;
    const location = await getLocationInfo({ lat, lng });
    setSelectedLocation(location);
    if (searchRef.current) searchRef.current.setLocation(location.name);
    setUsingLive(false);
  };

  const handleSelectActivityType = (value: string) => {
    const findIndex: string = _.findKey(ACTITIVITY_TYPE, (item) => item.TYPE === value) as string;
    if (!findIndex) return;
    setActivityTYpe(ACTITIVITY_TYPE[findIndex as keyof typeof ACTITIVITY_TYPE]);
  };

  const handleReportActivity = async () => {
    setUploading(true);
    if (!(userInfo && userInfo.id)) {
      alert('Please sign in first');
      setUploading(false);
      return;
    }

    if (!marker) {
      setLocationError(true);
      setUploading(false);
      return;
    }

    if (!title || !note || !activityType) {
      setErrors({
        ...errors,
        title: title ? false : true,
        note: note ? false : true,
        activityType: activityType ? false : true,
      });
      console.log('title error', errors, title, note);
      setUploading(false);
      return;
    }

    const { data, error } = await supabase.from('activities').insert([
      {
        title,
        message: note,
        lat: selectedLocation.lat,
        lng: selectedLocation.lng,
        location: selectedLocation.name,
        activity_type: activityType.VALUE,
        file: fileUrl,
        user_id: userInfo.id,
        occured_at: formatToISOString(occuredDate ? occuredDate : new Date()),
      },
    ]);

    if (error) {
      console.error('Error inserting notification:', error.message);
    } else {
      console.log('Inserted notification:', data);
      setVisible(false);
      toast({
        title: 'SUCCESS',
        description: 'User signed up successfully. Please confirm your email to sign in',
      });
    }

    setUploading(false);
  };

  useEffect(() => {
    if (!loaded) return;
    setErrors({
      ...errors,
      title: title ? false : true,
      note: note ? false : true,
      activityType: activityType ? false : true,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, note, activityType]);

  useEffect(() => {
    if (!marker) return;
    setLocationError(false);
  }, [marker]);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div>
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        {/* <DialogTrigger>Open</DialogTrigger> */}
        <DialogContent className='flex w-[350px]'>
          <DialogHeader className='flex flex-col gap-3'>
            <DialogTitle>Warning</DialogTitle>
            <DialogDescription>Please pick the position on the map</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <div className='p-5'>
        <div className='font-bold text-[24px] text-black'>REPORT ICE ACTIVITY</div>
      </div>
      <ScrollArea className='sm:h-[500px] w-full rounded-md px-5 mb-3 max-sm:max-h-[80vh] overflow-auto '>
        {!(userInfo && userInfo.id) ? (
          <div className='bg-orange-300 w-full p-3 rounded-md font-bold'>
            Please sign in first to report your activity.
          </div>
        ) : null}
        <div className='text-[#64748b] py-2'>
          Report ICE activity instantly with location, type, and optional media—stay anonymous and
          help protect.
        </div>
        <div className='flex flex-col gap-6 w-full mt-3'>
          <div className='flex flex-col gap-2 w-auto mx-1'>
            <label className='text-black'>Location</label>
            <CitySearch ref={searchRef} className='w-full' error={locationError ? true : false} />

            <div className='flex w-full flex-row-reverse'>
              <Button
                variant={'secondary'}
                className='bg-[#f1f5f9]'
                onClick={handleUseLiveLocationClick}
              >
                Use Live Location
                {usingLive ? (
                  <Spinner size={16} color={'f1f5f9'} className='border-[#000000] p-2' />
                ) : (
                  <Image src={LocationIcon} alt='location' width={20} height={20} />
                )}
              </Button>
            </div>
          </div>
          <div className='flex flex-col gap-2 w-auto mx-1'>
            <label className='text-black'>Title</label>
            <Input
              placeholder='Enter your title'
              className=''
              onChange={(e) => setTitle(e.target.value)}
            />
            {errors.title ? (
              <label className='text-[#FF1616] text-[12px]'>*This field is required</label>
            ) : null}
          </div>
          <div className='flex flex-col gap-2 w-auto mx-1'>
            <label className='text-black'>Activity Type</label>
            <Select onValueChange={(value) => handleSelectActivityType(value)}>
              <SelectTrigger className='w-full bg-white'>
                <SelectValue className='text-gray-300' placeholder='Select activity type' />
              </SelectTrigger>
              {errors.activityType ? (
                <label className='text-[#FF1616] text-[12px]'>*This field is required</label>
              ) : null}
              <SelectContent
                onChange={() => console.log('****************changed************************')}
              >
                {_.map(ACTITIVITY_TYPE, (item, key) => (
                  <SelectItem value={item.TYPE} key={key}>
                    {item.TYPE}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className='flex flex-col gap-2 w-auto mx-1'>
            <label className='text-black'>Occured At</label>
            <div className='flex justify-between'>
              <DatePicker />
              <HappenSwitch />
            </div>
          </div>

          <FileUploader />
          <div className='flex flex-col gap-2 w-auto mx-1'>
            <label className='text-black'>Notes</label>
            <Textarea
              placeholder='Additional note'
              className='min-h-[90px]'
              onChange={(e) => setNote(e.target.value)}
            />
            {errors.note ? (
              <label className='text-[#FF1616] text-[12px]'>*This field is required</label>
            ) : null}
          </div>
          <Button
            disabled={userInfo && userInfo.id ? false : true}
            className='flex w-auto mx-1 text-[14px] font-bold'
            onClick={handleReportActivity}
          >
            REPORT ACTIVITY
            {uploading ? <Spinner size={16} color='000000' /> : null}
          </Button>
        </div>
      </ScrollArea>
    </div>
  );
};

export const ReportIceActivity = () => {
  const [isVisible, setVisible] = useState<boolean>(false);
  const { isMobile } = useMainStore();

  return isMobile ? (
    <Drawer modal={false}>
      <DrawerTrigger className='flex items-center gap-1 text-sm bg-transparent text-black shadow-none hover:text-black hover:bg-transparent justify-center  max-sm:w-full max-sm:rounded-md '>
        <div
          id='tour-report-activity'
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
        <IceContent setVisible={setVisible} />
      </DrawerContent>
    </Drawer>
  ) : (
    <div className='max-sm:flex max-sm:w-full'>
      <Popover open={isVisible} onOpenChange={setVisible}>
        <PopoverTrigger className='flex items-center gap-1 text-sm bg-transparent text-black shadow-none hover:text-black hover:bg-transparent justify-center  max-sm:w-full max-sm:rounded-md '>
          <div
            id='tour-report-activity'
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
          <IceContent setVisible={setVisible} />
        </PopoverContent>
      </Popover>
    </div>
  );
};
