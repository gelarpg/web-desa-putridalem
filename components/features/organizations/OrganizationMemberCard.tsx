import { BaseImage } from '@/components/ui/BaseImage/BaseImage'
import { VillageOrgMember } from '@/lib/types/villageOrgType'
import React from 'react'

interface Props {
  data: VillageOrgMember
}
const OrganizationMemberCard = ({ data }: Props) => {
  return (
    <div className="lg:w-72 mx-auto  flex flex-col items-center justify-center gap-3">
      <BaseImage
        className="w-60 h-64 min-h-64 rounded-xl object-cover"
        src={data?.photo_member}
        alt="photo_member"
      />
      <div className="w-full text-center">
        <h1 className="text-lg font-semibold">{data?.fullname}</h1>
        <p className=" text-gray-600">{data?.position}</p>
      </div>
    </div>
  )
}

export default OrganizationMemberCard