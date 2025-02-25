'use client';
import React, { ReactElement, useEffect, useState } from 'react';
import { useMainStore } from '@/store/main.store';
import UpvoteIcon from '@/components/svg/vote-up.svg';
import UpvoteCheckedIcon from '@/components/svg/vote-up-checked.svg';
import DownvoteIcon from '@/components/svg/vote-down.svg';
import DownvoteCheckedIcon from '@/components/svg/vote-down-checked.svg';
import Image from 'next/image';
import { Separator } from '../ui/separator';
import { timeAgo } from '@/utils/time.utils';
import { supabase } from '@/lib/supabase.lib';
import { Switch } from '../ui/switch';
import TrustedSourceIcon from '@/components/svg/trusted-source.svg';
interface ILiveNotificationProps {
  title?: string;
  description?: string;
  icon: ReactElement;
  time: string;
  location: string;
  activityType: string;
  verificationStatus: boolean | null;
  note: string;
  id?: string;
}

export const LiveNotification = (props: ILiveNotificationProps) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { title, icon, time, location, activityType, verificationStatus, note, id } = props;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { isMobile, userInfo, isAdmin } = useMainStore();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [loading, setLoading] = useState<boolean>(false);
  const [count, setCount] = useState<number>(0);
  const [selfStatus, setSelfStatus] = useState<{ [key: string]: boolean }>({
    voted: false,
    status: false,
  });
  const [verifiedOn, setVerifiedOn] = useState<boolean>(verificationStatus as boolean);

  const loadSelfVoteStatus = async () => {
    if (!(userInfo && userInfo.id))
      return {
        voted: false,
        status: false,
      };

    const { data, error } = await supabase
      .from('user_votes')
      .select('*')
      .eq('activity_id', id)
      .eq('user_id', userInfo.id);
    if (error)
      return {
        voted: false,
        status: false,
      };

    if (data.length === 0)
      return {
        voted: false,
        status: false,
      };

    const voted = data[0].is_voted;
    return {
      voted: true,
      status: voted,
    };
  };

  const loadVotesCount = async () => {
    const { count } = await supabase
      .from('user_votes')
      .select('*', { count: 'exact', head: true })
      .eq('activity_id', id)
      .eq('is_voted', true);
    console.log('Filtered count:', count);
    setCount(count as number);

    const selfStatus = await loadSelfVoteStatus();
    setSelfStatus(selfStatus);
    setLoading(false);
  };

  const insertVote = async (voted: boolean) => {
    if (!(userInfo && userInfo.id)) return;

    const { error } = await supabase.from('user_votes').insert([
      {
        user_id: userInfo.id,
        activity_id: id,
        is_voted: voted,
      },
    ]);

    if (error) console.log('inserting vote error:', error);
    else {
      if (voted) setCount(count + 1);
      setSelfStatus({
        voted: true,
        status: voted,
      });
    }
  };

  const updateVote = async (voted: boolean) => {
    if (!(userInfo && userInfo.id)) return;
    if (voted === selfStatus.status) return;

    const { error } = await supabase
      .from('user_votes')
      .update({ is_voted: voted })
      .eq('activity_id', id)
      .eq('user_id', userInfo.id);

    if (error) console.log('updating vote error:', error);
    else {
      if (voted) setCount(count + 1);
      else setCount(count - 1 < 0 ? 0 : count - 1);
      setSelfStatus({
        voted: true,
        status: voted,
      });
    }
  };

  const handleVerifiedOnChange = async (checked: boolean) => {
    const { error } = await supabase.from('activities').update({ verified: checked }).eq('id', id);
    if (error) console.log('check verification failed error:', error);
    else {
      setVerifiedOn(checked);
    }
  };
  useEffect(() => {
    setLoading(true);
    loadVotesCount();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className='flex flex-col w-[350px] rounded-md shadow-md p-3 bg-white gap-3'>
      <div className='flex gap-3 mt-3'>
        {icon}
        <div className='flex flex-col justify-between'>
          <h2 className='font-bold text-[20px]'>{title}</h2>
          <label className='text-gray-500 text-[14px]'>{timeAgo(time as string)}</label>
        </div>
      </div>
      <div className='shadow-sm rounded-md flex flex-col p-3 gap-1'>
        <div className='flex w-full justify-between'>
          <label className='text-gray-500 text-[12px]'>location</label>
          <label className='font-bold'>{location}</label>
        </div>
        <div className='flex w-full justify-between'>
          <label className='text-gray-500 text-[12px]'>Activity Type</label>
          <label className='font-bold'>{activityType}</label>
        </div>
        <div className='flex w-full justify-between items-center'>
          <label className='text-gray-500 text-[12px]'>Verification Status</label>
          <div className='flex items-center justify-between gap-3 w-fit rounded-full h-[34px] bg-[#fbfbff] px-2'>
            <label className='font-bold'>
              {verifiedOn ? (
                <div className='flex gap-1 items-center'>
                  Trusted Source <Image src={TrustedSourceIcon} alt='' />
                </div>
              ) : (
                'Unverified'
              )}
            </label>
            {isAdmin ? (
              <Switch
                checked={verifiedOn}
                onCheckedChange={(checked) => handleVerifiedOnChange(checked)}
              />
            ) : null}
          </div>
        </div>
        <div className='flex flex-col w-full justify-between'>
          <label className='text-gray-500 text-[12px]'>Note</label>
          <label className='font-bold'>{note}</label>
        </div>
        <Separator className='my-2 bg-gray-100' />
        {!(userInfo && userInfo.id) ? (
          <div className='flex items-center justify-between w-[112px] rounded-full h-[34px] bg-[#fbfbff] px-3'>
            <div className='cursor-pointer'>
              <Image src={UpvoteIcon} alt='upvote' />
            </div>
            <label className='text-[13px]'>{count}</label>
            <div className='cursor-pointer'>
              <Image src={DownvoteIcon} alt='downvote' />
            </div>
          </div>
        ) : selfStatus.voted ? (
          <div className='flex items-center justify-between w-[112px] rounded-full h-[34px] bg-[#fbfbff] px-3'>
            <div className='cursor-pointer' onClick={() => updateVote(true)}>
              <Image src={selfStatus.status ? UpvoteCheckedIcon : UpvoteIcon} alt='upvote' />
            </div>
            <label className='text-[13px]'>{count}</label>
            <div className='cursor-pointer' onClick={() => updateVote(false)}>
              <Image src={selfStatus.status ? DownvoteIcon : DownvoteCheckedIcon} alt='downvote' />
            </div>
          </div>
        ) : (
          <div className='flex items-center justify-between w-[112px] rounded-full h-[34px] bg-[#fbfbff] px-3'>
            <div className='cursor-pointer' onClick={() => insertVote(true)}>
              <Image src={UpvoteIcon} alt='upvote' />
            </div>
            <label className='text-[13px]'>{count}</label>
            <div className='cursor-pointer' onClick={() => insertVote(false)}>
              <Image src={DownvoteIcon} alt='downvote' />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
