import Image from 'next/image';
import Logo from '@/components/svg/Union.svg';
import Person from '@/components/svg/person.svg';
import RingVolume from '@/components/svg/rign-volume.svg';
import LiveHelp from '@/components/svg/live-help.svg';
import Notifications from '@/components/svg/notifications.svg';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '../ui/button';

export const Header = () => {
  return (
    <div className='flex justify-center items-center w-full h-[64px] bg-[#F8FAFC] border-b-2 max-[430px]:h-[143px]'>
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

      <Button className='bg-transparent text-black shadow-none hover:text-black hover:bg-transparent'>
        <Image src={RingVolume} alt='Logo' width={20} height={20} />
        Rapid Response Hub
      </Button>

      <Button className='bg-transparent text-black shadow-none hover:text-black hover:bg-transparent'>
        <Image src={LiveHelp} alt='Logo' width={20} height={20} />
        Know Your Rights
      </Button>

      <Button className='bg-[#FF1616] text-white hover:bg-[#FF1616]'>REPORT ICE ACTIVITY</Button>

      <div className='w-[1px] border-l-[1px] h-[40px] mx-4'></div>

      <Button className='bg-[#F1F5F9] shadow-none mr-5 p-2.5 hover:bg-[#F1F5F9]'>
        <Image src={Notifications} alt='Person' width={20} height={20} />
      </Button>

      <Button className='bg-[#F1F5F9] shadow-none p-2.5 hover:bg-[#F1F5F9]'>
        <Image src={Person} alt='Person' width={20} height={20} />
      </Button>
    </div>
  );
};
