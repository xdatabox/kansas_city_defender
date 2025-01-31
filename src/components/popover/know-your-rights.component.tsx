import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import Image from 'next/image';
import LiveHelp from '@/components/svg/live-help.svg';
import DownloadIcon from '@/components/svg/download.svg';
import Close from '@/components/svg/close.svg';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '../ui/button';

export const KnowYourRights = () => {
  return (
    <div>
      <Popover>
        <PopoverTrigger className='flex items-center gap-1 text-sm bg-transparent text-black shadow-none hover:text-black hover:bg-transparent'>
          <Image src={LiveHelp} alt='Logo' width={20} height={20} />
          Know Your Rights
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
            <div className='font-bold text-[24px]'>KNOW YOUR RIGHTS</div>
            <div className='text-[#64748b] py-2'>
              Know your rights to stay protected during ICE encounters.
            </div>
            <div></div>
            <Accordion type='single' collapsible>
              <AccordionItem value='item-1'>
                <AccordionTrigger>
                  <div className='text-[16px] font-bold'>What to do during an ICE encounter?</div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className='flex w-full gap-1'>
                    <div className='text-sm'>1.</div>
                    <div className='text-sm pr-2'>
                      <span className='underline'>Stay Calm & Silent</span> – You have the right to
                      remain silent. Do not answer questions about your immigration status.
                    </div>
                  </div>
                  <div className='flex w-full gap-1'>
                    <div className='text-sm'>2.</div>
                    <div className='text-sm pr-2'>
                      <span className='underline'>Do Not Open the Door</span> – ICE cannot enter
                      without a warrant signed by a judge. Ask them to slide it under the door.
                    </div>
                  </div>
                  <div className='flex w-full gap-1'>
                    <div className='text-sm'>3.</div>
                    <div className='text-sm pr-2'>
                      <span className='underline'>Ask for a Lawyer</span> – You have the right to
                      legal representation. Do not sign anything without consulting a lawyer.
                    </div>
                  </div>
                  <div className='flex w-full gap-1'>
                    <div className='text-sm'>4.</div>
                    <div className='text-sm pr-2'>
                      <span className='underline'>Do Not Show False Documents</span> – Providing
                      fake papers can make your case worse.
                    </div>
                  </div>
                  <div className='flex w-full gap-1'>
                    <div className='text-sm'>5.</div>
                    <div className='text-sm pr-2'>
                      <span className='underline'>Record & Document</span> – If safe, take photos or
                      videos and note badge numbers. Share only with trusted legal aid.
                    </div>
                  </div>
                  <div className='flex w-full gap-1'>
                    <div className='text-sm'>6.</div>
                    <div className='text-sm pr-2'>
                      <span className='underline'>Know Your Emergency Contacts</span> – Have a plan
                      with family and legal support ready.
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <Accordion type='single' collapsible>
              <AccordionItem value='item-1'>
                <AccordionTrigger>
                  <div className='text-[16px] font-bold'>
                    Pre-written scripts for ICE interactions
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className='flex w-full gap-1'>
                    <div className='text-sm'>1.</div>
                    <div className='text-sm pr-2'>
                      <span className='underline'>Stay Calm & Silent</span> – You have the right to
                      remain silent. Do not answer questions about your immigration status.
                    </div>
                  </div>
                  <div className='flex w-full gap-1'>
                    <div className='text-sm'>2.</div>
                    <div className='text-sm pr-2'>
                      <span className='underline'>Do Not Open the Door</span> – ICE cannot enter
                      without a warrant signed by a judge. Ask them to slide it under the door.
                    </div>
                  </div>
                  <div className='flex w-full gap-1'>
                    <div className='text-sm'>3.</div>
                    <div className='text-sm pr-2'>
                      <span className='underline'>Ask for a Lawyer</span> – You have the right to
                      legal representation. Do not sign anything without consulting a lawyer.
                    </div>
                  </div>
                  <div className='flex w-full gap-1'>
                    <div className='text-sm'>4.</div>
                    <div className='text-sm pr-2'>
                      <span className='underline'>Do Not Show False Documents</span> – Providing
                      fake papers can make your case worse.
                    </div>
                  </div>
                  <div className='flex w-full gap-1'>
                    <div className='text-sm'>5.</div>
                    <div className='text-sm pr-2'>
                      <span className='underline'>Record & Document</span> – If safe, take photos or
                      videos and note badge numbers. Share only with trusted legal aid.
                    </div>
                  </div>
                  <div className='flex w-full gap-1'>
                    <div className='text-sm'>6.</div>
                    <div className='text-sm pr-2'>
                      <span className='underline'>Know Your Emergency Contacts</span> – Have a plan
                      with family and legal support ready.
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <div className='flex justify-between items-center mt-4'>
              <div>Digital Security Tips</div>
              <Button>
                <Image src={DownloadIcon} alt='download' width={24} height={24} />
                DOWNLOAD NOW
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
