import Image from 'next/image';
import Logo from '@/components/svg/Union.svg';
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
    <div className='flex justify-between px-4 items-center w-full h-[64px] bg-[#F8FAFC] border-b-2 max-sm:h-[143px]'>
      <Image src={Logo} alt='Logo' width={150} height={150} />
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

      <RapidResponseHub />

      <KnowYourRights />

      <ReportIceActivity />

      <div className='w-[1px] border-l-[1px] h-[40px] mx-4'></div>

      <div className='flex gap3'>
        <Notification className='mr-4' />
        <Authentication />
      </div>
    </div>
  );
};
