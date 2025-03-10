'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useMainStore } from '@/store/main.store';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { useEffect } from 'react';

export function DatePicker() {
  const { isMobile, dateMode, occuredDate, setOccuredDate } = useMainStore();
  // const [date, setDate] = React.useState<Date>();

  useEffect(() => {
    if (!dateMode) setOccuredDate(new Date());
    else setOccuredDate(undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateMode]);

  return isMobile ? (
    <Drawer>
      <DrawerTrigger asChild disabled={!dateMode}>
        <Button
          variant={'outline'}
          className={cn(
            'w-[240px] justify-start text-left font-normal',
            !occuredDate && 'text-muted-foreground'
          )}
        >
          <CalendarIcon />
          {dateMode ? (
            occuredDate ? (
              format(occuredDate, 'PPP')
            ) : (
              <span>Pick a date</span>
            )
          ) : (
            format(occuredDate ? occuredDate : new Date(), 'PPP')
          )}
        </Button>
      </DrawerTrigger>
      <DrawerContent className='w-auto p-0 m-2 grid justify-center  gap-2'>
        <DrawerHeader className='flex justify-center flex-col items-start'>
          <DrawerTitle className='text-[24px]'></DrawerTitle>
          <DrawerDescription></DrawerDescription>
        </DrawerHeader>
        <Calendar mode='single' selected={occuredDate} onSelect={setOccuredDate} initialFocus />
      </DrawerContent>
    </Drawer>
  ) : (
    <Popover>
      <PopoverTrigger asChild disabled={!dateMode}>
        <Button
          variant={'outline'}
          className={cn(
            'w-[240px] justify-start text-left font-normal',
            !occuredDate && 'text-muted-foreground'
          )}
        >
          <CalendarIcon />
          {dateMode ? (
            occuredDate ? (
              format(occuredDate, 'PPP')
            ) : (
              <span>Pick a date</span>
            )
          ) : (
            format(occuredDate ? occuredDate : new Date(), 'PPP')
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-auto p-0' align='start'>
        <Calendar mode='single' selected={occuredDate} onSelect={setOccuredDate} initialFocus />
      </PopoverContent>
    </Popover>
  );
}
