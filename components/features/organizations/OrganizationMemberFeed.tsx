"use client"
import useDebounce from '@/hook/useDebounce';
import { AppDispatch, RootState } from '@/redux/store';
import React, { useCallback, useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import OrganizationMemberCard from './OrganizationMemberCard';
import { getVillageOrgDetail, getVillageOrgMember, resetVillageOrgMembers } from '@/redux/features/village-organization/villageOrgSlice';
import { BaseImage } from '@/components/ui/BaseImage/BaseImage';
import SimpleHero from '@/components/ui/Hero/SimpleHero';

interface Props {
    id: number
}
const OrganizationMemberFeed = ({ id }: Props) => {
    const dispatch = useDispatch<AppDispatch>();
    const { village_organization, village_organization_member, loading, hasMore, page } = useSelector(
        (state: RootState) => state.village_organization,
    );

    const loadMoreData = useDebounce(() => {
        if (!loading && hasMore) {
            dispatch(
                getVillageOrgMember({
                    village_organization_id: id,
                    page,
                    limit: 4,
                }),
            );
        }
    }, 300);

    const observer = useRef<IntersectionObserver>(null);
    const lastElementRef = useCallback(
        (node: HTMLDivElement | null) => {
            if (loading ?? !node) return;
            if (observer.current) observer.current.disconnect();
            observer.current = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    loadMoreData();
                }
            });
            if (node) observer.current.observe(node);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [loading, hasMore, page],
    );

    useEffect(() => {
        dispatch(resetVillageOrgMembers());
        dispatch(
            getVillageOrgMember({
                village_organization_id: id,
                page: 1,
                limit: 4,
            }),
        );
        dispatch(getVillageOrgDetail({id: id}));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
        <div>
            <SimpleHero
                name={`${village_organization?.name} `}
                description=""
            />
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 pt-10">
                {village_organization_member.length === 0 && (
                    <>
                        {[...Array(3)].map((_, index) => (
                            <div
                                key={index}
                                className="lg:w-72 mx-auto flex flex-col items-center justify-center gap-3"
                            >
                                <BaseImage
                                    className="w-60 h-64 min-h-64 rounded-xl object-cover"
                                    src={""}
                                    alt="photo_member"
                                />
                                <div className="space-y-2 w-full text-center">
                                    <div className="h-3 bg-gray-200 w-full rounded-full"></div>
                                    <div className="h-3 bg-gray-200 w-1/2 rounded-full"></div>
                                </div>
                            </div>
                        ))}
                    </>
                )}
                {village_organization_member.map((member, index) => (
                    <div
                        key={index}
                        ref={
                            index === village_organization_member.length - 1
                                ? lastElementRef
                                : undefined
                        }
                    >
                        <OrganizationMemberCard data={member} />
                    </div>
                ))}
                {loading && village_organization_member.length > 0 && "Loading..."}
            </div>
        </div>
    )
}

export default OrganizationMemberFeed