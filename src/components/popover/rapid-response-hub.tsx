import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import Image from 'next/image';
import RingVolumeIcon from '@/components/svg/rign-volume.svg';
import CallIcon from '@/components/svg/call.svg';
import HandshakeIcon from '@/components/svg/handshake.svg';
import ApartmentIcon from '@/components/svg/apartment.svg';
import Close from '@/components/svg/close.svg';
import { Button } from '../ui/button';

export const RapidResponseHub = () => {
  return (
    <div>
      <Popover>
        <PopoverTrigger className='flex items-center gap-1 text-sm bg-transparent text-black shadow-none hover:text-black hover:bg-transparent'>
          <Image src={RingVolumeIcon} alt='Logo' width={20} height={20} />
          Rapid Response Hub
        </PopoverTrigger>
        <PopoverContent className='w-[400px] p-0 overflow-hidden'>
          <div className='p-5'>
            <Image
              className='absolute right-4 cursor-pointer'
              src={Close}
              alt='close'
              width={16}
              height={16}
            />
            <div className='font-bold text-[24px]'>RAPID RESPONSE HUB</div>
            <div className='text-[#64748b] py-2'>
              Get instant help from legal aid, shelters, and support networks.
            </div>
            <div className='flex flex-col gap-4 w-full mt-3'>
              <Button className='flex w-full text-[14px] font-bold'>
                <Image src={CallIcon} alt='call' width={24} height={24} />
                CALL LEGAL AID
              </Button>
              <Button variant={'outline'} className='flex w-full text-[14px] font-bold'>
                <Image src={HandshakeIcon} alt='call' width={24} height={24} />
                CONTACT MUTUAL AID
              </Button>
              <Button variant={'outline'} className='flex w-full text-[14px] font-bold'>
                <Image src={ApartmentIcon} alt='call' width={24} height={24} />
                FIND A SANCTUARY
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
