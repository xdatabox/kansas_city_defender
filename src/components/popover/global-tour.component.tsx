import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useMainStore } from '@/store/main.store';
import { useEffect, useState } from 'react';

interface IMessage {
  title: string;
  message: string;
  buttons: string[];
}

const messages: IMessage[] = [
  {
    title: 'Welcome to Defender Radar!',
    message:
      'A real-time alert system and community protection hub for immigrant communities, legal aid networks, and rapid response teams. Stay informed and stay safe.',
    buttons: ['Next'],
  },
  {
    title: 'Verified Information Only',
    message:
      'We value accuracy and never want to spread misinformation or cause panic. All reports are provided by verified users. Community submissions do not appear until they have been verified.',
    buttons: ['Next'],
  },
  {
    title: 'Your Privacy is Our Priority',
    message:
      'None of your data is stored, used, or shared. If you want to submit reports, you must create an account to prevent false alerts. All data is encrypted for your safety.',
    buttons: ['Next'],
  },
  {
    title: 'Ready to Get Started?',
    message:
      'Explore the live ICE activity map, submit verified reports, and connect with rapid response teams. Together, we keep our communities safe.',
    buttons: ['Get Started', 'Learn More'],
  },
];
export function DefenderTour() {
  const { defenderTour, setDefenderTour } = useMainStore();
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [content, setContent] = useState<IMessage>(messages[0]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleChange = (event: any) => {
    if (event.target.dataset.state === 'checked') {
      localStorage.setItem('hideTour', 'false');
    } else {
      localStorage.setItem('hideTour', 'true');
    }
  };

  const handleButtonClick = (key: string) => {
    if (key === 'Next') setStepIndex((prev) => prev + 1);
    if (key === 'Get Started') setDefenderTour(false);
    if (key === 'Learn More') setDefenderTour(false);
  };

  useEffect(() => {
    setContent(messages[stepIndex]);
  }, [stepIndex]);

  return (
    <Dialog open={defenderTour} onOpenChange={setDefenderTour}>
      <DialogTrigger asChild className='fixed hidden'>
        <Button variant='outline'>Edit Profile</Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-[425px]'>
        <DialogHeader>
          <DialogTitle className='text-[30px]'>{content.title}</DialogTitle>
          <DialogDescription className='mt-5'></DialogDescription>
          <div className='text-black text-[16px]'>{content.message}</div>
        </DialogHeader>

        <div className='flex items-center space-x-2'>
          <Checkbox id='terms' onClick={handleChange} />
          <label
            htmlFor='terms'
            className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 opacity-60'
          >
            Do not show this message at startup
          </label>
        </div>
        <DialogFooter>
          {content.buttons.map((item, index) => (
            <Button key={`button_${index}`} type='submit' onClick={() => handleButtonClick(item)}>
              {item}
            </Button>
          ))}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
