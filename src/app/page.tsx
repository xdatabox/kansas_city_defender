'use client';
import Map from '@/components/map';
import { Header } from '@/components/layout/header.component';
import { Footer } from '@/components/layout/footer.component';
import { ControlLayer } from '@/components/layout/control-layer.component';
import { useEffect } from 'react';
import { supabase } from '@/lib/supabase.lib';
import { useMainStore } from '@/store/main.store';
import { IActivity, IUserActivity } from '@/store/main.type';

export default function Home() {
  const { userInfo, setUserInfo, setActivities, setUserActivities, addUserActivity } =
    useMainStore();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const loadActivities = async () => {
    const { data } = await supabase
      .from('activities')
      .select('*')
      .order('created_at', { ascending: false });
    console.log('activity data:', data);
    setActivities(data as IActivity[]);
  };

  const registerNotificationSupabaseEvent = () => {
    supabase
      .channel('table:user_activities')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'user_activities',
          filter: `user_id=eq.${userInfo?.id}`,
        },
        (payload) => {
          addUserActivity(payload.new as IUserActivity);
        }
      )
      .subscribe();
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const loadUserActivities = async () => {
    const { data } = await supabase.from('user_activities').select('*').eq('user_id', userInfo?.id);
    console.log('user_activity data:', data);
    setUserActivities(data as IUserActivity[]);
  };

  useEffect(() => {
    // Get session from local storage on mount
    const fetchSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) return;
      const { expires_at } = session;
      if (!expires_at) return;
      if (Date.now() / 1000 > expires_at) return;
      setUserInfo(session.user);
    };

    fetchSession();
    loadActivities();
    // // Listen for session changes (login/logout)
    // const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
    // });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!(userInfo && userInfo.id)) return;

    loadUserActivities();
    registerNotificationSupabaseEvent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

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

