'use client';
import { Dispatch, SetStateAction, useRef, useImperativeHandle, forwardRef } from 'react';
import { useClickAway } from 'react-use';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import PositionIcon from '@/components/svg/position.svg';
import LocationIcon from '@/components/svg/location.svg';
import { useMainStore } from '@/store/main.store';
import { cn } from '@/lib/utils';
import { ILocationInfo } from '@/utils/mapbox.util';
import { ScrollBar, ScrollArea } from './ui/scroll-area';

interface ICityItemProps {
  name: string;
  display: string;
  setParentVisible: Dispatch<SetStateAction<boolean>>;
  setSearchValue: Dispatch<SetStateAction<string>>;
  lng: number;
  lat: number;
  className?: string;
}

const CityItem = (props: ICityItemProps) => {
  const { name, display, lng, lat, setParentVisible, setSearchValue } = props;
  const { map } = useMainStore();
  const { setSelectedLocation } = useMainStore();

  const flyTo = (lng: number, lat: number) => {
    const location: ILocationInfo = { lng, lat, name, display };
    setSelectedLocation(location);
    console.log('flying to:', lng, lat, map);
    map?.flyTo({ center: [lng, lat], zoom: 12 });
  };
  return (
    <div
      className='flex items-start hover:bg-gray-50 p-2 hover:transition-colors duration-300 cursor-pointer'
      onClick={() => {
        setParentVisible(false);
        setSearchValue(name);
        flyTo(lng, lat);
      }}
    >
      <div className='flex justify-center py-3'>
        <Image src={PositionIcon} alt='position' />
      </div>
      <div className='flex flex-col w-full px-2'>
        <div>{name}</div>
        <div className='text-[12px] text-gray-500'>{display}</div>
      </div>
    </div>
  );
};

interface ICitySearchProps {
  className?: string;
  error?: boolean;
}

export interface CitySearchHandle {
  setLocation: (name: string) => void;
}

export const CitySearch = forwardRef<CitySearchHandle, ICitySearchProps>((props, ref) => {
  const [searchValue, setSearchValue] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const timerSearch = useRef<any>(null);
  const [isVisible, setVisible] = useState<boolean>(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [exceptionDisplay, setExceptionDisplay] = useState<string>('LOADING...');
  const popupRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { className, error } = props;

  useClickAway(popupRef, () => {
    setVisible(false);
  });

  useImperativeHandle(ref, () => ({
    setLocation: (name: string) => {
      if (inputRef.current) inputRef.current.value = name;
    },
  }));

  useEffect(() => {
    const findIndex = searchResults.findIndex((item) => item.name === searchValue);
    if (findIndex >= 0) {
      setVisible(false);
      if (inputRef.current) inputRef.current.value = searchValue;

      return;
    }

    if (searchValue) setVisible(true);
    else setVisible(false);

    if (timerSearch.current) clearTimeout(timerSearch.current);
    timerSearch.current = setTimeout(async () => {
      if (!searchValue) return;

      setExceptionDisplay('LOADING...');
      const result = await fetch(
        `https://nominatim.openstreetmap.org/search?city=kansas&street=${searchValue}&format=jsonv2&limit=40`
      );
      const data = await result.json();
      // console.log('search data:', data);
      setSearchResults(data);
      setExceptionDisplay('NO RESULTS');
    }, 1000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchValue]);

  return (
    <div className={cn('relative w-[384px]', className)} ref={popupRef}>
      <div className='absolute z-30 right-1 top-2.5 bg-white px-2'>
        <Image src={LocationIcon} alt='aim' />
      </div>
      <input
        ref={inputRef}
        className='w-full px-2 h-[40px] rounded-md border dark:bg-white border-gray-300 dark:text-black'
        onChange={(event) => setSearchValue(event?.target.value)}
        type='text'
        placeholder='Search by city, street or ZIP'
      />
      {error ? (
        <label className='text-[#FF1616] text-[12px]'>*Please select the location</label>
      ) : null}
      {isVisible && (
        <div className='absolute flex flex-col gap-1 w-full z-40 rounded-md mt-2 bg-white border overflow-hidden'>
          <ScrollArea className='h-[40vh] w-full rounded-md'>
            <div>
              {searchResults.length ? (
                searchResults.map((item, index) => (
                  <CityItem
                    name={item.name}
                    display={item.display_name}
                    key={index}
                    setParentVisible={setVisible}
                    setSearchValue={setSearchValue}
                    lng={parseFloat(item.lon)}
                    lat={parseFloat(item.lat)}
                  />
                ))
              ) : (
                <div className='text-gray-400 flex justify-center  w-full p-3 text-[14px]'>
                  {exceptionDisplay}
                </div>
              )}
            </div>
            <ScrollBar orientation='vertical' />
          </ScrollArea>
        </div>
      )}
    </div>
  );
});
CitySearch.displayName = 'CitySearch';
