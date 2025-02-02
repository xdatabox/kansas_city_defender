import Image from 'next/image';
import Logo from '@/components/svg/union.svg';
import { Authentication } from '../popover/auth.component';
import { Notification } from '../popover/notifications.component';
import { KnowYourRights } from '../popover/know-your-rights.component';
import { RapidResponseHub } from '../popover/rapid-response-hub';
import { ReportIceActivity } from '../popover/report-ice-activity';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export const Header = () => {
  return (
    <div className='flex z-10 justify-between px-4 items-center w-full h-[64px] bg-[#F8FAFC] border-b-2 max-sm:h-[143px]'>
      <div className='flex gap-10'>
        <Image priority={true} src={Logo} alt='Logo' />
        <Select>
          <SelectTrigger className='w-[384px] h-[40px] bg-white'>
            <SelectValue placeholder='Search city, street or ZIP' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='light'>Light</SelectItem>
            <SelectItem value='dark'>Dark</SelectItem>
            <SelectItem value='system'>System</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className='flex gap-10 justify-between items-center'>
        <RapidResponseHub />

        <KnowYourRights />

        <div className='flex gap-5'>
          <ReportIceActivity />

          <div className='w-[1px] border-l-[1px] h-[40px] '></div>

          <div className='flex gap3'>
            <Notification className='mr-4' />
            <Authentication />
          </div>
        </div>
      </div>
    </div>
  );
};
