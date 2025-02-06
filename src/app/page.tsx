import Map from '@/components/map';
import { Header } from '@/components/layout/header.component';
import { Footer } from '@/components/layout/footer.component';
import { ControlLayer } from '@/components/layout/control-layer.component';

export default function Home() {
  return (
    <div className='relative flex flex-col justify-between items-center bg-red-100 h-screen overflow-hidden scrollbar-hidden'>
      <Header />
      <ControlLayer />
      <Footer />
      {/* <h1 className='text-2xl font-bold mb-4'>Real-Time Map</h1> */}
      <div className='absolute flex z-0 h-screen w-screen bg-gray-300'>
        <Map />
      </div>
    </div>
  );
}

