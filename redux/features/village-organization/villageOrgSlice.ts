import { getVillageOrgApi, getVillageOrgByTypeApi, getVillageOrgDetailApi, getVillageOrgMemberApi } from "@/lib/api/villageOrganizationApi";
import { VillageOrg, VillageOrgMember } from "@/lib/types/villageOrgType";
import { RootState } from "@/redux/store";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Props {
    village_organization: VillageOrg | null;
    village_organizations: VillageOrg[];
    village_organization_member: VillageOrgMember[];
    code: number;
    message: string;
    loading: boolean;
    total_data: number;
    limit: number;
    page: number;
    hasMore: boolean;
    error: string | null
}

const initialState: Props = {
    village_organization: null,
    village_organizations: [],
    village_organization_member: [],
    code: 0,
    message: '',
    loading: false,
    total_data: 0,
    limit: 4,
    page: 1,
    hasMore: true,
    error: null
};

export const getVillageOrg = createAsyncThunk<{ code: number, message: string, data: VillageOrg[], pagination: { total_items: number } }, { village_code: number, page: number, limit: number }>(
    'village_organization/getVillageOrg',
    async ({ village_code, page, limit }) => {
        const response = await getVillageOrgApi(village_code, page, limit);
        return response;
    }
);

export const getVillageOrgByType = createAsyncThunk<{ code: number, message: string, data: VillageOrg[], pagination: { total_items: number } }, { village_code: number, type_organization: number, page: number, limit: number }>(
    'village_organization/getVillageOrgByType',
    async ({ village_code, type_organization, page, limit }) => {
        const response = await getVillageOrgByTypeApi(village_code, type_organization, page, limit);
        return response;
    }
);

export const getVillageOrgDetail = createAsyncThunk<{ code: number, message: string, data: VillageOrg }, { id: number }>(
    'village_organization/getVillageOrgDetail',
    async ({ id }) => {
        const response = await getVillageOrgDetailApi(id);
        return response;
    }
)

export const getVillageOrgMember = createAsyncThunk<{ code: number, message: string, data: VillageOrgMember[], pagination: { total_items: number } }, { village_organization_id: number, page: number, limit: number }>(
    'village_organization/getVillageOrgMember',
    async ({ village_organization_id, page, limit }) => {
        const response = await getVillageOrgMemberApi(village_organization_id, page, limit);
        return response;
    }
)


const villageOrgSlice = createSlice({
    name: 'village_organization',
    initialState,
    reducers: {
        resetVillageOrgs: (state) => {
            state.village_organizations = [];
            state.code = 0;
            state.message = '';
            state.page = 1;
            state.limit = 4;
            state.total_data = 0;
            state.hasMore = true;
            state.error = null
        },
        resetVillageOrgMembers: (state) => {
            state.village_organization_member = [];
            state.code = 0;
            state.message = '';
            state.page = 1;
            state.limit = 4;
            state.total_data = 0;
            state.hasMore = true;
            state.error = null
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getVillageOrg.pending, (state) => {
                state.loading = true;
            })
            .addCase(getVillageOrg.fulfilled, (state, action: PayloadAction<{ code: number, message: string, data: VillageOrg[], pagination: { total_items: number } }>) => {
                state.loading = false;
                state.code = action.payload.code;
                state.village_organizations = [...state.village_organizations, ...action.payload.data];
                state.total_data = action.payload.pagination.total_items;
                state.page += 1;
                state.hasMore = state.village_organizations.length < action.payload.pagination.total_items;
            })
            .addCase(getVillageOrg.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch village projects';
            })
            .addCase(getVillageOrgByType.pending, (state) => {
                state.loading = true;
            })
            .addCase(getVillageOrgByType.fulfilled, (state, action: PayloadAction<{ code: number, message: string, data: VillageOrg[], pagination: { total_items: number } }>) => {
                state.loading = false;
                state.code = action.payload.code;
                state.village_organizations = [...state.village_organizations, ...action.payload.data];
                state.total_data = action.payload.pagination.total_items;
                state.page += 1;
                state.hasMore = state.village_organizations.length < action.payload.pagination.total_items;
            })
            .addCase(getVillageOrgByType.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch village projects';
            })
            .addCase(getVillageOrgDetail.pending, (state) => {
                state.loading = true;
            })
            .addCase(getVillageOrgDetail.fulfilled, (state, action: PayloadAction<{ code: number, message: string, data: VillageOrg }>) => {
                state.loading = false;
                state.code = action.payload.code;
                state.message = action.payload.message;
                state.village_organization = action.payload.data;
            })
            .addCase(getVillageOrgDetail.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch village project';
            })
            .addCase(getVillageOrgMember.pending, (state) => {
                state.loading = true;
            })
            .addCase(getVillageOrgMember.fulfilled, (state, action: PayloadAction<{ code: number, message: string, data: VillageOrgMember[], pagination: { total_items: number } }>) => {
                state.loading = false;
                state.code = action.payload.code;
                state.village_organization_member = [...state.village_organization_member, ...action.payload.data];
                state.total_data = action.payload.pagination.total_items;
                state.page += 1;
                state.hasMore = state.village_organization_member.length < action.payload.pagination.total_items;
            })
            .addCase(getVillageOrgMember.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch village_organization_member';
            })

    }
});

export const { resetVillageOrgs, resetVillageOrgMembers } = villageOrgSlice.actions;

export const selectVillageOrg = (state: RootState) => state.village_organization.village_organizations;
export const selectLoading = (state: RootState) => state.village_organization.loading;
export const selectError = (state: RootState) => state.village_organization.error;

export default villageOrgSlice.reducer;
