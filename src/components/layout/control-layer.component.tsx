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
import { useEffect, useState } from 'react';
import Spinner from '../@core/spinner.component';

interface IControllerProps {
  icon?: StaticImport;
  iconGroup?: StaticImport[];
  changeZoom?: (increment: boolean) => void;
  loading?: boolean;
}

export const Controller = (props: IControllerProps) => {
  const { icon, iconGroup, changeZoom, loading } = props;

  if (icon)
    return (
      <div className='bg-[#f1f5f9] p-1 rounded-md cursor-pointer shadow-md dark:bg-gray-700 flex justify-center items-center'>
        {loading ? (
          <Spinner
            size={14}
            className='border-[#000000] my-[0.32rem] mx-1.5 dark:invert dark:hue-rotate-180'
            color='ffffff'
          />
        ) : (
          <Image src={icon} alt='icon' className='svg-icon dark:invert dark:hue-rotate-180' />
        )}
      </div>
    );

  if (iconGroup)
    return (
      <div className='bg-[#f1f5f9] p-1 rounded-md shadow-md dark:bg-gray-700'>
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
    <div className='flex z-50 items-center space-x-2 dark:bg-gray-700'>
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
  const { map } = useMainStore();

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
  return (
    <div className='flex flex-col justify-between w-full h-full z-10 bg-gray-400 bg-opacity-0 pointer-events-none'>
      <div className='flex justify-between w-full items-start'>
        <div className='p-5 pointer-events-auto'>
          <Tabs defaultValue='24-hours' className='shadow-md' orientation='vertical'>
            <TabsList aria-orientation='vertical'>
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
                Custom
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
        <div className='flex flex-col p-5 gap-2 pointer-events-auto'>
          <div onClick={setThemeMode}>
            <Controller icon={darkMode ? LightIcon : DarkIcon} />
          </div>
          <Controller icon={MapIcon} />
          <div onClick={handleClickMyLocation}>
            <Controller icon={AimIcon} loading={loadingMyLocation} />
          </div>
          <Controller iconGroup={[ZoomInIcon, ZoomOutIcon]} changeZoom={changeZoom} />
        </div>
      </div>
    </div>
  );
};
