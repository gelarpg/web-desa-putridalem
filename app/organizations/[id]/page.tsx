import OrganizationMemberFeed from "@/components/features/organizations/OrganizationMemberFeed";
import MainLayout from "@/layout/MainLayout";

interface Props {
    params: Promise<{ id: string }>;
}
export default async function Page({ params }: Props) {
    const paramsId = await params;
    return (
        <MainLayout>
            <OrganizationMemberFeed
                id={parseInt(paramsId.id)}
            />
        </MainLayout>
    );
}