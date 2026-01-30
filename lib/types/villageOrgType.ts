export type VillageOrg = {
    id: number;
    village_code: number;
    name: string;
    logo: string;
};

export type VillageOrgMember = {
    id: number;
    village_organization: VillageOrg;
    fullname: string;
    position: string;
    photo_member: string;
};