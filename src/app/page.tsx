import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Map from '@/components/Map';
import { Header } from '@/components/layout/header.component';

export default function Home() {
  return (
    <div className='flex flex-col items-center min-h-screen border-2 bg-red-100'>
      <Header />
      {/* <h1 className='text-2xl font-bold mb-4'>Real-Time Map</h1> */}
      <Map latitude={40.7128} longitude={-74.006} zoom={12} />
    </div>
  );
}

