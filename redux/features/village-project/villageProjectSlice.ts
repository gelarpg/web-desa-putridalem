import { getVillageProjectApi, getVillageProjectsApi } from "@/lib/api/villageProjectApi";
import { VillageProject } from "@/lib/types/villageProjectType";
import { RootState } from "@/redux/store";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Props {
    village_project: VillageProject | null;
    village_projects: VillageProject[];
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
    village_project: null,
    village_projects: [],
    code: 0,
    message: '',
    loading: false,
    total_data: 0,
    limit: 4,
    page: 1,
    hasMore: true,
    error: null
};

export const getVillageProjects = createAsyncThunk<{ code: number, message: string, data: VillageProject[], pagination: { total_items: number } }, { village_code: number, page: number, limit: number }>(
    'village_project/getVillageProjects',
    async ({ village_code, page, limit }) => {
        const response = await getVillageProjectsApi(village_code, page, limit);
        return response;
    }
);

export const getVillageProject = createAsyncThunk<{ code: number, message: string, data: VillageProject }, { id: number }>(
    'village_project/getVillageProject',
    async ({ id }) => {
        const response = await getVillageProjectApi(id);
        return response;
    }
)


const villageProjectSlice = createSlice({
    name: 'village_project',
    initialState,
    reducers: {
        resetVillageProject:(state) => {
            state.village_project = null;
            state.code = 0;
            state.message = '';
            state.error = null  
        },
        resetVillageProjects: (state) => {
            state.village_projects = [];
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
            .addCase(getVillageProjects.pending, (state) => {
                state.loading = true;
            })
            .addCase(getVillageProjects.fulfilled, (state, action: PayloadAction<{ code: number, message: string, data: VillageProject[], pagination: { total_items: number } }>) => {
                state.loading = false;
                state.code = action.payload.code;
                state.village_projects = [...state.village_projects, ...action.payload.data];
                state.total_data = action.payload.pagination.total_items;
                state.page += 1;
                state.hasMore = state.village_projects.length < action.payload.pagination.total_items;
            })
            .addCase(getVillageProjects.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch village projects';
            })
            .addCase(getVillageProject.pending, (state) => {
                state.loading = true;
            })
            .addCase(getVillageProject.fulfilled, (state, action: PayloadAction<{ code: number, message: string, data: VillageProject }>) => {
                state.loading = false;
                state.code = action.payload.code;
                state.message = action.payload.message;
                state.village_project = action.payload.data;
            })
            .addCase(getVillageProject.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch village project';
            })

    }
});

export const { resetVillageProject, resetVillageProjects } = villageProjectSlice.actions;

export const selectVillageProject = (state: RootState) => state.village_project.village_projects;
export const selectLoading = (state: RootState) => state.village_project.loading;
export const selectError = (state: RootState) => state.village_project.error;

export default villageProjectSlice.reducer;
