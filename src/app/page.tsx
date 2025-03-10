'use client';
import Map from '@/components/map';
import { Header } from '@/components/layout/header.component';
import { Footer } from '@/components/layout/footer.component';
import { ControlLayer } from '@/components/layout/control-layer.component';
import { useEffect } from 'react';
import { supabase } from '@/lib/supabase.lib';
import { useMainStore } from '@/store/main.store';
import { IActivity, IUserActivity } from '@/store/main.type';
import SpotlightTour from '@/components/tour.component';
import { DefenderTour } from '@/components/popover/global-tour.component';

export default function Home() {
  const {
    userInfo,
    setUserInfo,
    setActivities,
    setUserActivities,
    addUserActivity,
    addActivity,
    activities,
    setAdmin,
    setDefenderTour,
  } = useMainStore();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const loadActivities = async () => {
    const { data } = await supabase
      .from('activities')
      .select('*')
      .order('occured_at', { ascending: false });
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

      const email = session.user.email;
      const { count } = await supabase
        .from('trusted_orgs')
        .select('*', { count: 'exact', head: true })
        .eq('email', email);

      if ((count as number) > 0) {
        console.log('Filtered admin count:', count, email);
        setAdmin(true);
      }
    };

    fetchSession();
    loadActivities();

    const hideTour = localStorage.getItem('hideTour');
    console.log('defender:', hideTour);
    if (hideTour === 'true') setDefenderTour(false);
    else setDefenderTour(true);

    supabase
      .channel('table:activities')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'activities' },
        (payload) => {
          const item = payload.new as IActivity;
          console.log('=========🔴🔴 new report added:', item, activities);
          addActivity(item);
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'activities' },
        (payload) => {
          const newActivity = payload.new as IActivity;
          addActivity(newActivity);
          console.log('Updated:', payload);
        }
      )
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'activities' },
        (payload) => {
          console.log('Deleted:', payload);
        }
      )
      .subscribe();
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
      <SpotlightTour />
      <DefenderTour />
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

