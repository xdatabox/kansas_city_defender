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
import { OutlinedListItem } from '../@core/outlined-list-item.component';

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
              <div className='text-[16px] font-bold'>🚨 How to Identify Ops (ICE)</div>
            </AccordionTrigger>
            <AccordionContent>
              <div className='mb-2'>
                ICE agents are not here to play fair. They lie, disguise themselves, and abuse
                authority to catch people off guard. Their power depends on fear and confusion—
                <strong>but when you know their tactics, you take that power back.</strong> This
                guide breaks down how to
                <strong>spot ICE, protect yourself and your community</strong>, and{' '}
                <strong>respond with strength, not fear.</strong>
              </div>

              <Accordion type='single' collapsible className='pl-3'>
                {' '}
                <AccordionItem value='item-1'>
                  <AccordionTrigger className='p-0 mb-1'>
                    <strong>🕵🏽‍♂️ 1️⃣ The Vehicles They Use</strong>
                  </AccordionTrigger>
                  <AccordionContent>
                    ICE agents rarely roll in obvious government cars.{' '}
                    <strong>They don’t want to be noticed.</strong> Here’s what to look for:
                    <li>
                      <strong>Unmarked SUVs, vans, or sedans</strong>—usually dark colors like
                      black, gray, or navy blue.
                    </li>
                    <li>
                      <strong>Tinted windows</strong>—to conceal who’s inside.
                    </li>
                    <li>
                      <strong>Idling suspiciously</strong>near homes, schools, job sites, or busy
                      street corners.
                    </li>
                    <li>
                      <strong>Government plates</strong>(but not always). Some cars may have
                      <strong>no plates</strong>or out-of-state tags.
                    </li>
                    <li>
                      <strong>Parked facing the wrong way</strong>on the street for a quick getaway.
                    </li>
                    <strong>
                      👀 If you see unmarked cars parked for hours, snapping photos, or watching
                      people—TRUST YOUR GUT. Document it. Report it.
                    </strong>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value='item-2'>
                  <AccordionTrigger className='p-0 mb-1'>
                    <strong>👮🏽‍♂️ 2️⃣ Ops in Disguise</strong>
                  </AccordionTrigger>
                  <AccordionContent>
                    ICE doesn’t wear neon vests announcing who they are. Instead, they try to blend
                    in with the crowd:
                    <li>
                      <strong>Plainclothes:</strong>Jeans, hoodies, casual jackets—nothing flashy.
                    </li>
                    <li>
                      <strong>Construction gear</strong>: Reflective vests and hard hats to blend
                      into work zones.
                    </li>
                    <li>
                      <strong>Fake police look</strong>: Vests labeled “POLICE”, but remember—ICE is
                      NOT local law enforcement.
                    </li>
                    <li>
                      <strong>Tactical gear peeking out</strong>Look for bulges under clothing
                      (likely bulletproof vests), <strong>walkie-talkies</strong>, or{' '}
                      <strong>earpieces</strong>.
                    </li>
                    <li>
                      <strong>Badges around their necks</strong>but badges mean nothing without
                      proper identification.
                    </li>
                    <strong>
                      🚩 Red Flag: Agents in plainclothes claiming they’re “just here to ask some
                      questions.” ICE doesn’t do casual visits. If they’re there, it’s to make an
                      arrest.
                    </strong>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value='item-3'>
                  <AccordionTrigger className='p-0 mb-1'>
                    <strong>🗣️ 3️⃣ The Lies They Tell</strong>
                  </AccordionTrigger>
                  <AccordionContent>
                    ICE agents are trained to <strong>manipulate and deceive.</strong> Here’s how
                    they try to trick you—and how to respond:
                    <div>
                      <strong>Lie #1: </strong>“We’re the police.”
                      <li className='ml-3'>
                        <strong>Your Response: “Are you from ICE or DHS?”</strong>
                        <OutlinedListItem className='ml-3 flex items-start'>
                          They MUST answer honestly. If they hesitate, they’re hiding something.
                        </OutlinedListItem>
                      </li>
                    </div>
                    <div>
                      <strong>Lie #2: </strong>“We’re investigating a crime. Can you help us?”
                      <li className='ml-3'>
                        <strong>Your Response: “Show me your warrant.”</strong>
                        <OutlinedListItem className='ml-3 flex items-start'>
                          No warrant = no entry. Simple.
                        </OutlinedListItem>
                      </li>
                    </div>
                    <div>
                      <strong>Lie #3: </strong>“We just need to talk. Open the door for a quick
                      chat.”
                      <li className='ml-3'>
                        <strong>
                          Your Response: “You can talk to me through the door. I do NOT consent to
                          you coming in.”
                        </strong>
                      </li>
                    </div>
                    <div>
                      <strong>Lie #4: </strong>“We have paperwork—just sign here to confirm your
                      identity.”
                      <li className='ml-3'>
                        <strong>
                          Your Response: “I will not sign anything without my lawyer present.”
                        </strong>
                        <OutlinedListItem className='ml-3 flex items-start'>
                          Signing anything could lead to detention or deportation.
                        </OutlinedListItem>
                      </li>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value='item-4'>
                  <AccordionTrigger className='p-0 mb-1'>
                    <strong>📄 4️⃣ The Paperwork Trap</strong>
                  </AccordionTrigger>
                  <AccordionContent>
                    ICE loves to wave around papers to confuse people into compliance.{' '}
                    <strong>Don’t fall for it.</strong>
                    <li>
                      <strong>Real warrants are signed by a judge.</strong>ICE often carries fake
                      warrants called <strong>“administrative warrants,”</strong> signed by ICE
                      agents—not judges.
                    </li>
                    <li>
                      <strong>Demand to see the warrant THROUGH a window or UNDER the door.</strong>
                    </li>
                    <li>
                      <strong>Check for:</strong>
                      <OutlinedListItem className='ml-3 flex items-start'>
                        A judge’s signature (NOT an ICE officer’s).
                      </OutlinedListItem>
                      <OutlinedListItem className='ml-3 flex items-start'>
                        Your correct name and address.
                      </OutlinedListItem>
                      <OutlinedListItem className='ml-3 flex items-start'>
                        Authorization to ENTER your home—not just to arrest someone.
                      </OutlinedListItem>
                    </li>
                    <strong>
                      ❗ If there’s no judge’s signature, you are NOT legally required to let them
                      in.
                    </strong>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value='item-5'>
                  <AccordionTrigger className='p-0 mb-1'>
                    <strong>⏰ 5️⃣ The Early Morning Raids</strong>
                  </AccordionTrigger>
                  <AccordionContent>
                    ICE operates like cowards—they strike when people are most vulnerable:
                    <li>
                      <strong>Between 5 AM and 8 AM</strong>—when you’re asleep or getting ready for
                      work/school.
                    </li>
                    <li>
                      <strong>Loud banging on doors,</strong>shouting “POLICE!” to create panic.
                    </li>
                    <li>
                      <strong>Pretending it’s an emergency</strong>to make you open the door without
                      thinking.
                    </li>
                    <strong>Stay calm. Do NOT open the door.</strong> Opening the door is NOT
                    consent, but stepping back or inviting them in can be twisted into “giving
                    permission.”
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value='item-6'>
                  <AccordionTrigger className='p-0 mb-1'>
                    <strong>🚪 6️⃣ How ICE Forces Their Way In</strong>
                  </AccordionTrigger>
                  <AccordionContent>
                    When manipulation doesn’t work, ICE resorts to intimidation:
                    <li>
                      <strong>Threats:</strong>“If you don’t open the door, we’ll come back with a
                      real warrant and tear this place apart.”
                    </li>
                    <li>
                      <strong>Deception:</strong>Pretending to be utility workers, delivery drivers,
                      or neighbors.
                    </li>
                    <li>
                      <strong>Force:</strong>Pushing through when someone cracks the door, or
                      walking in if the door is slightly open.
                    </li>
                    <li>
                      <strong>Weapon Display:</strong>Flashing guns or tactical gear to scare people
                      into submission.
                    </li>
                    <strong>If they force entry:</strong>
                    <li>
                      <strong>Say loudly:</strong>“I do NOT consent to your entry!”
                    </li>
                    <li>
                      <strong>Document everything</strong>—names, badge numbers, videos if safe.
                    </li>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value='item-7'>
                  <AccordionTrigger className='p-0 mb-1'>
                    <strong>📋 7️⃣ Frequently Asked Questions (FAQ)</strong>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div>
                      <strong>❓ Do I have to open the door if ICE is outside?</strong>
                    </div>
                    <div>
                      <strong>NO.</strong> You’re not required to open the door unless they have a{' '}
                      <strong>judge-signed warrant</strong>. Talk through the door.
                    </div>
                    <div>
                      <strong>❓ What if ICE says they’re just looking for someone else?</strong>
                    </div>
                    <div>
                      It’s a trap. They’ll use any excuse to gain entry.{' '}
                      <strong>Do NOT answer questions or let them in.</strong>
                    </div>
                    <div>
                      <strong>❓ Can ICE enter without a warrant?</strong>
                    </div>
                    <div>
                      No. They need either
                      <li>
                        <strong>A valid judge-signed warrant</strong> OR
                      </li>
                      <li>
                        <strong>Your consent</strong> (don’t give it!).
                      </li>
                    </div>
                    <div>
                      <strong>❓ What if ICE shows up at my workplace?</strong>
                    </div>
                    <div>
                      <li>
                        <strong>Ask if they have a warrant.</strong>
                      </li>
                      <li>If not, they cannot enter private areas without permission.</li>
                      <li>
                        <strong>Don’t answer questions.</strong> Stay calm and silent.
                      </li>
                    </div>
                    <div>
                      <strong>❓ Can ICE lie to me?</strong>
                    </div>
                    <div>
                      Yes—and they will. That’s why{' '}
                      <strong>you should never trust their words—only legal documents.</strong>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value='item-8'>
                  <AccordionTrigger className='p-0 mb-1'>
                    <strong>🚩 8️⃣ What to DO if You Spot ICE Activity:</strong>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div>
                      1. <strong>STAY CALM</strong>. Panic helps them, not you.
                    </div>
                    <div>
                      2. <strong>DON’T OPEN THE DOOR</strong>. Talk through it.
                    </div>
                    <div>
                      3. <strong>ASK:</strong>
                      <OutlinedListItem className='ml-3'>
                        <strong>“Are you ICE?”</strong>
                      </OutlinedListItem>
                      <OutlinedListItem className='ml-3'>
                        <strong>“Do you have a warrant signed by a judge?”</strong>
                      </OutlinedListItem>
                    </div>
                    <div>
                      4. <strong>DEMAND TO SEE THE WARRANT:</strong>
                      <OutlinedListItem className='ml-3'>
                        <strong>Under the door or through a window.</strong>
                      </OutlinedListItem>
                    </div>
                    <div>
                      5. <strong>IF THEY HAVE NO WARRANT:</strong>
                      <OutlinedListItem className='ml-3'>
                        <strong>“I do NOT consent to your entry. Please leave.”</strong>
                      </OutlinedListItem>
                    </div>
                    <div>
                      6. <strong>DOCUMENT EVERYTHING:</strong>
                      <OutlinedListItem className='ml-3'>
                        Take notes:
                        <strong>
                          {' '}
                          Agent names, badge numbers, car descriptions, time, location.
                        </strong>
                      </OutlinedListItem>
                      <OutlinedListItem className='ml-3'>
                        Record video
                        <strong>if safe to do so.</strong>
                      </OutlinedListItem>
                    </div>
                    <div>
                      7. <strong>REPORT THE INCIDENT:</strong>
                      <OutlinedListItem className='ml-3'>
                        Use The Defender’s app to report ICE activity immediately.
                      </OutlinedListItem>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value='item-9'>
                  <AccordionTrigger className='p-0 mb-1'>
                    <strong>✊🏾 9️⃣ KNOW YOUR RIGHTS. USE THEM.</strong>
                  </AccordionTrigger>
                  <AccordionContent>
                    ICE agents rarely roll in obvious government cars.{' '}
                    <strong>They don’t want to be noticed.</strong> Here’s what to look for:
                    <li>
                      <strong>You have the right to remain silent.</strong>
                    </li>
                    <li>
                      <strong>
                        You have the right to refuse entry without a judge-signed warrant.
                      </strong>
                    </li>
                    <li>
                      <strong>You don’t have to answer ANY questions.</strong>
                    </li>
                    <li>
                      <strong>You don’t have to sign ANYTHING.</strong>
                    </li>
                    <li>
                      <strong>
                        You don’t have to show ID unless legally required (like if you’re driving).
                      </strong>
                    </li>
                    <strong>
                      🔥 ICE thrives on fear and silence. Knowledge is power. Community is defense.
                      Together, we are unbreakable.
                    </strong>
                  </AccordionContent>
                  <div>
                    <strong>📢 Report ICE activity. Protect each other. Resist.</strong>
                  </div>
                </AccordionItem>
              </Accordion>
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
    <Drawer modal={false}>
      <DrawerTrigger
        id='tour-know-your-rights'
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
          id='tour-know-your-rights'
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
