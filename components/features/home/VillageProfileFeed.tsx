"use client"
import { BaseImage } from '@/components/ui/BaseImage/BaseImage';
import { useVillage } from '@/context/VillageContext';
import { getVillageProfile, resetVillageProfile } from '@/redux/features/village-profile/villageProfileSlice';
import { AppDispatch, RootState } from '@/redux/store';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';

const VillageProfileFeed = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { village_code } = useVillage();
  const { village_profile, loading, code } = useSelector(
    (state: RootState) => state.village_profile
  );
  const [isExpanded, setIsExpanded] = useState(false);


  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  useEffect(() => {
    dispatch(resetVillageProfile())
    dispatch(getVillageProfile({ village_code }));
  }, [dispatch, village_code]);
  return (
    <div className='my-28 px-2'>
      <div className="flex flex-col lg:flex-row justify-start items-center gap-5 max-w-6xl mx-auto">
        <div className="">
          <BaseImage
            src={village_profile?.headman_photo}
            alt={"headman_photo"}
            className='w-52 h-52 rounded-xl object-cover'
          />
          <h3 className='text-3xl font-semibold'>{village_profile?.headman}</h3>
        </div>
        {village_profile?.village_about && (
          <div>
            {village_profile?.village_about?.length > 250 ? (
              <>
                <p
                  className={`main-content  ${isExpanded ? "" : "line-clamp-3"
                    }`}
                  dangerouslySetInnerHTML={{ __html: village_profile?.village_about }}
                />
                <span
                  className="text-gray-500 cursor-pointer text-base"
                  onClick={toggleExpand}
                >
                  {isExpanded ? "Lihat lebih sedikit" : "Lihat selengkapnya"}
                </span>
              </>
            ) : (
              <p
                className={`main-content ${isExpanded ? "" : "line-clamp-3"
                  }`}
                dangerouslySetInnerHTML={{ __html: village_profile?.village_about }}
              />
            )}

          </div>
        )}
        {code === 404 && (
          <div className="w-full lg:mr-96">
            Profil desa kosong, harap segera kelola profil desa oleh admin
            desa bersangkutan
          </div>
        )}
      </div>
    </div>
  )
}

export default VillageProfileFeed