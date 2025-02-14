'use client';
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
import { useState } from 'react';
import { useMainStore } from '@/store/main.store';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { ScrollArea } from '../ui/scroll-area';

const KnowContent = () => {
  return (
    <ScrollArea className='max-h-[80vh] w-full rounded-md mb-3 overflow-auto'>
      <div className='p-5'>
        <div className='font-bold text-[24px] text-black'>KNOW YOUR RIGHTS</div>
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
                  <span className='underline'>Do Not Open the Door</span> – ICE cannot enter without
                  a warrant signed by a judge. Ask them to slide it under the door.
                </div>
              </div>
              <div className='flex w-full gap-1'>
                <div className='text-sm'>3.</div>
                <div className='text-sm pr-2'>
                  <span className='underline'>Ask for a Lawyer</span> – You have the right to legal
                  representation. Do not sign anything without consulting a lawyer.
                </div>
              </div>
              <div className='flex w-full gap-1'>
                <div className='text-sm'>4.</div>
                <div className='text-sm pr-2'>
                  <span className='underline'>Do Not Show False Documents</span> – Providing fake
                  papers can make your case worse.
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
                  <span className='underline'>Know Your Emergency Contacts</span> – Have a plan with
                  family and legal support ready.
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion type='single' collapsible>
          <AccordionItem value='item-1'>
            <AccordionTrigger>
              <div className='text-[16px] font-bold'>Pre-written scripts for ICE interactions</div>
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
                  <span className='underline'>Do Not Open the Door</span> – ICE cannot enter without
                  a warrant signed by a judge. Ask them to slide it under the door.
                </div>
              </div>
              <div className='flex w-full gap-1'>
                <div className='text-sm'>3.</div>
                <div className='text-sm pr-2'>
                  <span className='underline'>Ask for a Lawyer</span> – You have the right to legal
                  representation. Do not sign anything without consulting a lawyer.
                </div>
              </div>
              <div className='flex w-full gap-1'>
                <div className='text-sm'>4.</div>
                <div className='text-sm pr-2'>
                  <span className='underline'>Do Not Show False Documents</span> – Providing fake
                  papers can make your case worse.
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
                  <span className='underline'>Know Your Emergency Contacts</span> – Have a plan with
                  family and legal support ready.
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion type='single' collapsible>
          <AccordionItem value='item-1'>
            <AccordionTrigger>
              <div className='text-[16px] font-bold'>How to Identify Ops (ICE)</div>
            </AccordionTrigger>
            <AccordionContent>
              <div className='flex w-full gap-1'>
                <div className='text-sm'>1.</div>
                <div className='text-sm pr-2'>
                  Vehicles used by ICE (unmarked, tinted windows, etc.).
                </div>
              </div>
              <div className='flex w-full gap-1'>
                <div className='text-sm'>2.</div>
                <div className='text-sm pr-2'>
                  Disguises (plainclothes, construction gear, “Police” vests).
                </div>
              </div>
              <div className='flex w-full gap-1'>
                <div className='text-sm'>3.</div>
                <div className='text-sm pr-2'>Common lies and how to respond.</div>
              </div>
              <div className='flex w-full gap-1'>
                <div className='text-sm'>4.</div>
                <div className='text-sm pr-2'>
                  The difference between a real judicial warrant and an administrative warrant.
                </div>
              </div>
              <div className='flex w-full gap-1'>
                <div className='text-sm'>5.</div>
                <div className='text-sm pr-2'>
                  Early morning raid tactics and how to handle forced entry.
                </div>
              </div>
              <div className='flex w-full gap-1'>
                <div className='text-sm'>6.</div>
                <div className='text-sm pr-2'>Step-by-step on what to do if ICE is spotted.</div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <div className='flex justify-between items-center mt-4'>
          {/* <div className='text-black opacity-0'>Digital Security Tips</div> */}
          <Button className='w-full flex mt-3'>
            <Image src={DownloadIcon} alt='download' width={24} height={24} />
            DOWNLOAD NOW
          </Button>
        </div>
      </div>
    </ScrollArea>
  );
};
export const KnowYourRights = () => {
  const [isVisible, setVisible] = useState<boolean>(false);
  const { isMobile } = useMainStore();

  return isMobile ? (
    <Drawer>
      <DrawerTrigger
        onClick={() => setVisible(true)}
        className='flex items-center gap-1 text-sm bg-transparent text-black shadow-none border-gray-200 hover:text-black hover:bg-transparent  max-sm:w-full max-sm:border-2 max-sm:rounded-md max-sm:p-3 justify-center'
      >
        <Image src={LiveHelp} alt='Logo' width={20} height={20} />
        Know Your Rights
      </DrawerTrigger>
      <DrawerContent className='w-auto p-0 overflow-hidden mx-2'>
        <DrawerHeader className='hidden'>
          <DrawerTitle></DrawerTitle>
          <DrawerDescription></DrawerDescription>
        </DrawerHeader>
        <KnowContent />
      </DrawerContent>
    </Drawer>
  ) : (
    <div className='max-sm:flex max-sm:w-full '>
      <Popover open={isVisible} onOpenChange={setVisible}>
        <PopoverTrigger
          onClick={() => setVisible(true)}
          className='flex items-center gap-1 text-sm bg-transparent text-black shadow-none hover:text-black hover:bg-transparent  max-sm:w-full max-sm:border-2 max-sm:rounded-md max-sm:p-3 justify-center'
        >
          <Image src={LiveHelp} alt='Logo' width={20} height={20} />
          Know Your Rights
        </PopoverTrigger>
        <PopoverContent className='w-[400px] p-0 overflow-hidden'>
          <div className='absolute z-50 right-3 top-3 cursor-pointer rounded-full p-1 hover:bg-gray-300 transition-colors duration-300'>
            <Image
              className=''
              src={Close}
              alt='close'
              width={16}
              height={16}
              onClick={() => setVisible(false)}
            />
          </div>
          <KnowContent />
        </PopoverContent>
      </Popover>
    </div>
  );
};
