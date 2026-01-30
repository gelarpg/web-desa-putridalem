import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '@/redux/store';
import { Post } from '@/lib/types/postType';
import { getVillagePostApi } from '@/lib/api/postApi';


interface Props {
    post: Post | null;
    posts: Post[];
    code: number;
    message: any | null;
    page: number;
    limit: number;
    loading: boolean;
    error: string | null;
    total_data: number;
    hasMore: boolean;
}

const initialState: Props = {
    post: null,
    posts: [],
    code: 0,
    message: '',
    page: 1,
    limit: 5,
    loading: false,
    error: null,
    total_data: 0,
    hasMore: true,
};


export const getVillagePost = createAsyncThunk<{ code: number, status: string, message: string, data: Post[], pagination: { total_items: number } }, { village_code: number, page: number, limit: number }>(
    'post/getVillagePost',
    async ({ village_code, page, limit }) => {
        const response = await getVillagePostApi(village_code, page, limit);
        return response;
    }
);

const postSlice = createSlice({
    name: 'post',
    initialState,

    reducers: {
        resetPost(state) {
            state.post = null;
            state.code = 0;
            state.message = '';
            state.loading = false;
        },
        resetPosts(state) {
            state.code = 0;
            state.message = '';
            state.loading = false;
            state.posts = [];
            state.loading = false;
            state.error = null;
            state.page = 1;
            state.total_data = 0;
            state.hasMore = true;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getVillagePost.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getVillagePost.fulfilled, (state, action: PayloadAction<{ code: number, status: string, message: string, data: Post[], pagination: { total_items: number } }>) => {
                state.loading = false;
                state.code = action.payload.code
                state.message = action.payload.message
                state.posts = [...state.posts, ...action.payload.data];
                state.total_data = action.payload.pagination.total_items;
                state.page += 1;
                state.hasMore = state.posts.length < action.payload.pagination.total_items;
            })
            .addCase(getVillagePost.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch posts';
            })

    },
});

export const { resetPost, resetPosts } = postSlice.actions;

export const selectPosts = (state: RootState) => state.post.posts;
export const selectLoading = (state: RootState) => state.post.loading;
export const selectError = (state: RootState) => state.post.error;

export default postSlice.reducer;
