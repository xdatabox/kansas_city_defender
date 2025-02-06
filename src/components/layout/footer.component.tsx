import { Separator } from '../ui/separator';

export const Footer = () => {
  return (
    <div className='bg-[#e2e8f0] w-screen z-10 h-[20px] flex justify-between items-center border-t border-gray-300 max-sm:hidden'>
      <div className='flex px-5 justify-between gap-10'>
        <div className='text-[10px] opacity-50 cursor-pointer hover:underline'>
          Privacy & Cookies
        </div>
        <div className='text-[10px] opacity-50 cursor-pointer hover:underline'>Legal</div>
        <div className='text-[10px] opacity-50 cursor-pointer hover:underline'>Feedback</div>
      </div>
      <div className='flex px-5 justify-between gap-10 h-[20px] items-center'>
        <div className='text-[10px] opacity-50'>Sources: Esri, TomTom, Garmin, FAO, NOAA, USGS</div>
        <Separator orientation='vertical' className='bg-gray-300 h-[14px]' />
        <div className='text-[10px] opacity-50'>© 2025 The Kansas City Live ICE Tracker</div>
      </div>
    </div>
  );
};
