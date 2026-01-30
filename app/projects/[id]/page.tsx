import VillageProjectDetail from '@/components/features/projects/VillageProjectDetail';
import MainLayout from '@/layout/MainLayout';
import React from 'react'
interface Props {
  params: Promise<{ id: string }>;
}
export default async function Page({ params }: Props) {
  const paramsId = await params;
  return (
    <MainLayout>
      <VillageProjectDetail project_id={parseInt(paramsId.id)} />
    </MainLayout>
  );
}
