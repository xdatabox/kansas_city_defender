'use client';

import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import DarkIcon from '@/components/svg/control-dark.svg';
import LightIcon from '@/components/svg/light.svg';
import AimIcon from '@/components/svg/control-aim.svg';
import MapIcon from '@/components/svg/control-map.svg';
import ZoomInIcon from '@/components/svg/control-zoom-in.svg';
import ZoomOutIcon from '@/components/svg/control-zoom-out.svg';
import Image from 'next/image';
import { Separator } from '../ui/separator';
import { useTheme } from 'next-themes';
import { useMainStore } from '@/store/main.store';
import { MAP_ZOOM } from '@/consts/mapbox.const';
import { useEffect, useRef, useState } from 'react';
import Spinner from '../@core/spinner.component';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import React from 'react';
import { addDays } from 'date-fns';
import { DateRange } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { getSimpleDateFormat } from '@/utils/time.utils';
import { supabase } from '@/lib/supabase.lib';
import { IActivity } from '@/store/main.type';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { LegendContent } from '../popover/legend.component';

interface IControllerProps {
  icon?: StaticImport;
  iconGroup?: StaticImport[];
  changeZoom?: (increment: boolean) => void;
  loading?: boolean;
  isModal?: boolean;
  id?: string;
}

export const DatePickerWithRange = ({ className }: React.HTMLAttributes<HTMLDivElement>) => {
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(Date.now()),
    to: addDays(new Date(Date.now()), 3),
  });
  const { isMobile, setDateFrom, setDateTo } = useMainStore();

  useEffect(() => {
    if (!date) return;
    if (date.from) setDateFrom(date.from.getTime());
    else setDateFrom(0);

    if (date.to) setDateTo(date.to.getTime());
    else setDateTo(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);

  return (
    <div className={cn('grid gap-2', className)}>
      <Calendar
        initialFocus
        mode='range'
        defaultMonth={date?.from}
        selected={date}
        onSelect={(dates) => {
          setDate(dates);
          console.log('selected: dataes:', dates);
        }}
        numberOfMonths={isMobile ? 1 : 2}
      />
    </div>
  );
};

export const Controller = (props: IControllerProps) => {
  const { icon, iconGroup, changeZoom, loading, isModal, id } = props;
  const { isMobile } = useMainStore();
  const [isLegendVisible, setLegendVisible] = useState<boolean>(false);

  if (icon)
    return (
      <div
        id={id}
        className='bg-[#f1f5f9] p-1 rounded-md cursor-pointer shadow-md dark:bg-gray-700 flex justify-center items-center'
      >
        {loading ? (
          <Spinner
            size={14}
            className='border-[#000000] my-[0.32rem] mx-1.5 dark:invert dark:hue-rotate-180'
            color='ffffff'
          />
        ) : isModal ? (
          !isMobile ? (
            <Dialog open={isLegendVisible} onOpenChange={setLegendVisible}>
              <DialogTrigger>
                <Image src={icon} alt='icon' className='svg-icon dark:invert dark:hue-rotate-180' />
              </DialogTrigger>
              <DialogContent className='min-w-[585px] overflow-hidden'>
                <DialogHeader className='flex justify-center flex-col items-start'>
                  <DialogTitle className='text-[24px]'>LEGENDS</DialogTitle>
                  <DialogDescription>
                    A directory of all reported activities and services.
                  </DialogDescription>
                </DialogHeader>
                <LegendContent setLegendVisible={setLegendVisible} />
              </DialogContent>
            </Dialog>
          ) : (
            <Drawer open={isLegendVisible} onOpenChange={setLegendVisible}>
              <DrawerTrigger>
                <Image src={icon} alt='icon' className='svg-icon dark:invert dark:hue-rotate-180' />
              </DrawerTrigger>
              <DrawerContent className='p-3'>
                <DrawerHeader className='flex justify-center flex-col items-start'>
                  <DrawerTitle className='text-[24px]'>LEGENDS</DrawerTitle>
                  <DrawerDescription>
                    A directory of all reported activities and services.
                  </DrawerDescription>
                </DrawerHeader>
                <LegendContent setLegendVisible={setLegendVisible} />
              </DrawerContent>
            </Drawer>
          )
        ) : (
          <Image src={icon} alt='icon' className='svg-icon dark:invert dark:hue-rotate-180' />
        )}
      </div>
    );

  if (iconGroup)
    return (
      <div id={id} className='bg-[#f1f5f9] p-1 rounded-md shadow-md dark:bg-gray-700'>
        {iconGroup.map((icon, index: number) =>
          index !== iconGroup.length - 1 ? (
            <div className='' key={`group_${index}`}>
              <Image
                src={icon}
                alt='icon'
                className='cursor-pointer svg-icon dark:invert dark:hue-rotate-180'
                onClick={() => (changeZoom ? changeZoom(true) : null)}
              />
              <Separator className='my-1' />
            </div>
          ) : (
            <Image
              src={icon}
              alt='icon'
              key={`group_${index}`}
              onClick={() => (changeZoom ? changeZoom(false) : null)}
              className='cursor-pointer svg-icon dark:invert dark:hue-rotate-180'
            />
          )
        )}
      </div>
    );
};

export function SwitchDemo() {
  const { pinMode, setPinMode } = useMainStore();
  return (
    <div
      id='tour-map-interaction-pin'
      className='flex z-50 items-center space-x-2 dark:bg-gray-700'
    >
      <Label htmlFor='airplane-mode'>Pin Drop Mode</Label>
      <Switch checked={pinMode} onCheckedChange={(checked) => setPinMode(checked)} />
    </div>
  );
}

export const Category = () => {
  return (
    <div className='flex gap-5 p-1 bg-[#f1f5f9] m-4 rounded-lg px-3 shadow-md dark:bg-gray-700 max-sm:flex-col max-sm:gap-2 opacity-0'>
      <div className='flex items-center gap-2'>
        <div className='w-[14px] h-[14px] rounded-full bg-[#ef4444]'></div>
        <label className='opacity-70 text-[12px] text-black dark:text-white'>High-Risk Zone</label>
      </div>
      <div className='flex items-center gap-2'>
        <div className='w-[14px] h-[14px] rounded-full bg-[#f97316]'></div>
        <label className='opacity-70 text-[12px] text-black dark:text-white'>
          Reported Activity
        </label>
      </div>
      <div className='flex items-center gap-2'>
        <div className='w-[14px] h-[14px] rounded-full bg-[#22c55e]'></div>
        <label className='opacity-70 text-[12px] text-black dark:text-white'>Clear Zone</label>
      </div>
    </div>
  );
};

export const ControlLayer = () => {
  const { theme, setTheme } = useTheme();
  const { darkMode, setDarkMode, zoom, setZoom } = useMainStore();
  const [loadingMyLocation, setLoadingMyLocation] = useState<boolean>(false);
  const { map, isMobile, dateFrom, dateTo, setDateFrom, setDateTo, setActivities } = useMainStore();
  const refFrom = useRef<string>('');
  const refTo = useRef<string>('');

  const setThemeMode = () => {
    if (theme === 'dark') setDarkMode(false);
    else setDarkMode(true);

    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const changeZoom = (increment: boolean) => {
    if (zoom >= MAP_ZOOM.MAX && increment) return;
    if (zoom <= MAP_ZOOM.MIN && !increment) return;
    console.log('zoom:', zoom);
    if (increment) setZoom(zoom + 1);
    else setZoom(zoom - 1);
  };

  const handleClickMyLocation = async () => {
    try {
      setLoadingMyLocation(true);
      const response = await fetch('https://api64.ipify.org?format=json');
      const { ip } = await response.json();

      const responseLocation = await fetch(`https://ipinfo.io/${ip}/json`);
      const data = await responseLocation.json();
      const { loc } = data;
      const locItems = loc.split(',');
      const lat = parseFloat(locItems[0]);
      const lng = parseFloat(locItems[1]);
      console.log('ip info:', data);
      setLoadingMyLocation(false);

      if (map) {
        map.flyTo({ center: [lng, lat], zoom: 12 });
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setLoadingMyLocation(false);
    }
  };

  useEffect(() => {
    console.log('getting mode', theme);
    setDarkMode(theme === 'dark');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleTabsChange = async (value: string) => {
    if (value === 'custom') return;

    setDateFrom(0);
    setDateTo(0);

    if (value === 'all') {
      const { data } = await supabase
        .from('activities')
        .select('*')
        .order('created_at', { ascending: false });
      setActivities(data as IActivity[]);
    } else {
      if (value === '24-hours') {
        refTo.current = new Date(Date.now()).toISOString();
        refFrom.current = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
      } else if (value === '3-days') {
        refTo.current = new Date(Date.now()).toISOString();
        refFrom.current = new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString();
      } else if (value === '7-days') {
        refTo.current = new Date(Date.now()).toISOString();
        refFrom.current = new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString();
      }

      const { data } = await supabase
        .from('activities')
        .select('*')
        .gte('created_at::timestamp', refFrom.current)
        .lte('created_at::timestamp', refTo.current)
        .order('created_at', { ascending: false });
      if (data) setActivities(data as IActivity[]);
    }
  };

  const queryData = async () => {
    const { data } = await supabase
      .from('activities')
      .select('*')
      .gte('created_at::timestamp', refFrom.current)
      .lte('created_at::timestamp', refTo.current)
      .order('created_at', { ascending: false });
    if (data) setActivities(data as IActivity[]);
  };

  useEffect(() => {
    // Load initial 24-hour data
    refTo.current = new Date(Date.now()).toISOString();
    refFrom.current = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
    queryData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!dateFrom || !dateTo) return;
    refTo.current = new Date(dateTo).toISOString();
    refFrom.current = new Date(dateFrom).toISOString();

    queryData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateFrom, dateTo]);

  return (
    <div
      id='tour-map-interaction-container'
      className='flex flex-col justify-between w-full h-full z-10 bg-gray-400 bg-opacity-0 pointer-events-none'
    >
      <div className='flex justify-between w-full items-start'>
        <div className='p-5 pointer-events-auto'>
          <Tabs
            defaultValue='24-hours'
            className='shadow-md'
            orientation='vertical'
            onValueChange={handleTabsChange}
          >
            <TabsList aria-orientation='vertical'>
              <TabsTrigger value='all' className='flex w-full'>
                All
              </TabsTrigger>
              <TabsTrigger value='24-hours' className='flex w-full'>
                Last 24 Hours
              </TabsTrigger>
              <TabsTrigger value='3-days' className='flex w-full'>
                Last 3 Days
              </TabsTrigger>
              <TabsTrigger value='7-days' className='flex w-full'>
                Last 7 Days
              </TabsTrigger>
              <TabsTrigger value='custom' className='flex w-full'>
                {isMobile ? (
                  <Drawer>
                    <DrawerTrigger>
                      {!dateFrom || !dateTo
                        ? 'Custom'
                        : `${getSimpleDateFormat(dateFrom)} - ${getSimpleDateFormat(dateTo)}`}
                    </DrawerTrigger>
                    <DrawerContent className='m-2 px-5 pb-5'>
                      <DatePickerWithRange className='flex justify-center w-full' />
                    </DrawerContent>
                  </Drawer>
                ) : (
                  <Popover>
                    <PopoverTrigger>
                      {!dateFrom || !dateTo
                        ? 'Custom'
                        : `${getSimpleDateFormat(dateFrom)} - ${getSimpleDateFormat(dateTo)}`}
                    </PopoverTrigger>
                    <PopoverContent className='w-auto bg-white border-gray-300 flex gap-3 flex-col mt-3 p-1'>
                      <DatePickerWithRange />
                    </PopoverContent>
                  </Popover>
                )}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className='flex bg-[#f1f5f9] m-4 rounded-lg p-2 shadow-md pointer-events-auto dark:bg-gray-700 max-sm:mt-5'>
          <SwitchDemo />
        </div>
      </div>
      <div className='flex justify-between w-full items-end'>
        <Category />
        <div className='flex flex-col p-5 gap-2 pointer-events-auto max-sm:mb-10'>
          <div onClick={setThemeMode}>
            <Controller
              id='tour-map-interaction-change-theme'
              icon={darkMode ? LightIcon : DarkIcon}
            />
          </div>
          <Controller id='tour-map-interaction-legend' icon={MapIcon} isModal />
          <div onClick={handleClickMyLocation}>
            <Controller id='tour-map-interaction-self' icon={AimIcon} loading={loadingMyLocation} />
          </div>
          <Controller
            id='tour-map-interaction-zoom'
            iconGroup={[ZoomInIcon, ZoomOutIcon]}
            changeZoom={changeZoom}
          />
        </div>
      </div>
    </div>
  );
};
