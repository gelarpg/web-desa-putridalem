import { getVillageProfileApi } from "@/lib/api/villageProfileApi";
import { VillageProfile } from "@/lib/types/villageProfileType";
import { RootState } from "@/redux/store";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";


interface Props {
    village_profile: VillageProfile | null;
    code: number;
    status: string;
    message: string;
    loading: boolean;
    error: string | null;
}

const initialState: Props = {
    village_profile: null,
    code: 0,
    status: '',
    message: '',
    loading: false,
    error: null,
};

export const getVillageProfile = createAsyncThunk<{ code: number, message: string, status: string, data: VillageProfile }, { village_code: number }>(
    'village_profile/getVillageProfile',
    async ({ village_code }) => {
        const response = await getVillageProfileApi(village_code);
        return response;
    }
)

const villageProfileSlice = createSlice({
    name: 'village_profile',
    initialState,
    reducers: {
        resetVillageProfile: (state) => {
            state.code = 0;
            state.status = '';
            state.message = '';
            state.loading = false;
            state.error = null;
        },

    },
    extraReducers: (builder) => {
        builder
            .addCase(getVillageProfile.pending, (state) => {
                state.loading = true;
            })
            .addCase(getVillageProfile.fulfilled, (state, action: PayloadAction<{ code: number, status: string, message: string, data: VillageProfile }>) => {
                state.loading = false
                state.code = action.payload.code
                state.status = action.payload.status
                state.message = action.payload.message
                state.village_profile = action.payload.data
            })
            .addCase(getVillageProfile.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || 'Failed to get village profile';
            })
    }
});

export const { resetVillageProfile } = villageProfileSlice.actions;

export const selectVillageProfile = (state: RootState) => state.village_profile.village_profile;
export const selectLoading = (state: RootState) => state.village_profile.loading;
export const selectError = (state: RootState) => state.village_profile.error;

export default villageProfileSlice.reducer;