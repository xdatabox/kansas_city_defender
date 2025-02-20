'use client';
import { cn } from '@/lib/utils';
import { useMainStore } from '@/store/main.store';
import { HelpCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ITourProps {
  className?: string;
}

interface ITourItemProps {
  title: string;
  key: string;
}

const tourItems: ITourItemProps[] = [
  {
    title: 'Map Interaction',
    key: 'map_interaction',
  },
  {
    title: 'Report Activity',
    key: 'report_activity',
  },
  {
    title: 'Verified vs. Unverified',
    key: 'verified_status',
  },
  {
    title: 'Know Your Rights Section',
    key: 'know_your_rights',
  },
  {
    title: 'Legal Aid Hotline',
    key: 'legal_aid',
  },
];

export const Tour = (props: ITourProps) => {
  const { className } = props;
  const { setTourKey } = useMainStore();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleClick = (item: ITourItemProps) => {
    setTourKey(item.key);
  };

  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger
          className={cn(
            className,
            'relative bg-[#F1F5F9] shadow-none p-2.5 hover:bg-[#F1F5F9] rounded-md h-[40px] overflow-visible'
          )}
        >
          <div className='relative flex items-center'>
            <HelpCircle size={20} />
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Spotlight Tour</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {tourItems.map((item, index) => (
            <DropdownMenuItem onClick={() => handleClick(item)} key={`tour-item-${index}`}>
              {item.title}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
