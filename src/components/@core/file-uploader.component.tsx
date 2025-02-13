'use client';

import { ChangeEvent, useEffect, useState } from 'react';
import Image from 'next/image';
import UploadIcon from '@/components/svg/upload.svg';
import { supabase } from '@/lib/supabase.lib';
import { useMainStore } from '@/store/main.store';
import Spinner from './spinner.component';

export default function FileUploader() {
  const [uploading, setUploading] = useState(false);
  const { userInfo, setFileUrl, fileUrl } = useMainStore();
  const [isImage, setIsImage] = useState<boolean>(false);

  const handleFileUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) return;

    const file = event.target.files[0];
    if (!file) return;

    // Validate file type (only images and videos)
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/tiff',
      'video/mp4',
      'video/mov',
      'video/wmv',
      'video/avi',
    ];
    if (!allowedTypes.includes(file.type)) {
      alert('Only images and videos (MP4, MOV, WMV, AVI, JPEG, PNG, TIFF) are allowed.');
      return;
    }

    if (file.type.includes('image')) setIsImage(true);
    else setIsImage(false);

    setUploading(true);

    try {
      if (!userInfo?.id) {
        alert('Please sign in first');
        return;
      }

      const filename = `${userInfo.id}_${Date.now()}`;
      const filePath = `uploads/${filename}`;
      const { error } = await supabase.storage.from('uploads').upload(filePath, file);

      if (error) throw error;

      const { data: publicUrl } = supabase.storage.from('uploads').getPublicUrl(filePath);
      setFileUrl(publicUrl.publicUrl);
      console.log('public url:', publicUrl.publicUrl);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    setFileUrl('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className='flex flex-col gap-2 w-auto mx-1'>
      <label className='text-black'>Upload Photos, Videos</label>
      <div className=''>
        {fileUrl ? (
          isImage ? (
            <div>
              <div className='flex justify-center items-center flex-col rounded-md border-dashed min-h-[100px] border-2 bg-[#f1f5f9] gap-2 overflow-hidden'>
                <Image src={fileUrl} alt='file url' width={400} height={250} />
              </div>
            </div>
          ) : (
            <div className='flex justify-center items-center flex-col rounded-md border-dashed min-h-[100px] border-2 bg-[#f1f5f9] gap-2 overflow-hidden'>
              <video width={400} height={250} controls>
                <source src={fileUrl} type='video/mp4' />
                Your browser does not support the video tag.
              </video>
            </div>
          )
        ) : (
          <div
            className='flex justify-center items-center flex-col rounded-md border-dashed min-h-[100px] border-2 bg-[#f1f5f9] p-5 gap-2 cursor-pointer'
            onClick={() => document.getElementById('fileUploader')?.click()} // Trigger file input click
          >
            {uploading ? (
              <Spinner size={30} color={'000000'} className='border-[#f1f5f9]' />
            ) : (
              <Image src={UploadIcon} alt='upload' width={32} height={32} />
            )}

            <label className='text-gray-700 cursor-pointer'>Browse Files</label>

            <label className='italic font-thin text-center text-[12px] text-gray-500 px-5'>
              Supported formats Video (MP4, MOV, WMV, AVI), Photo (JPEG, PNG, TIFF)
            </label>

            {/* Hidden file input */}
            <input
              id='fileUploader' // Assign an ID to reference it in onClick
              type='file'
              className='hidden'
              onChange={handleFileUpload}
              accept='image/*,video/*'
            />
          </div>
        )}
      </div>

      {/* {uploading && <p className='text-blue-500 text-sm'>Uploading...</p>}

      {fileUrl && (
        <div className='mt-2'>
          <p className='text-green-500 text-sm'>Upload Successful!</p>
        </div>
      )} */}
    </div>
  );
}
