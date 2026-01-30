import { Article } from "@/lib/types/articleType";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@/redux/store";
import { getArticleDetailApi, getVillageArticleApi } from "@/lib/api/articleApi";


interface ArticleState {
    articles: Article[];
    article: Article | null;
    loading: boolean;
    error: string | null;
    total_data: number;
    limit: number;
    page: number;
    hasMore: boolean;
    code: number
    message: any | null;
    status: any | null
}

const initialState: ArticleState = {
    articles: [],
    article: null,
    loading: false,
    error: null,
    total_data: 0,
    limit: 4,
    page: 1,
    hasMore: true,
    code: 0,
    message: '',
    status: '',
};

export const getVillageArticle = createAsyncThunk<{ code: number, message: string, status: string, data: Article[], pagination: { total_items: number } }, { village_code: number, page: number, limit: number }>(
    'article/getVillageArticle',
    async ({ village_code, page, limit }) => {
        const response = await getVillageArticleApi(village_code, page, limit);
        return response;
    }
);


export const getArticleDetail = createAsyncThunk<{ data: Article, code: number }, { id: number }>(
    'article/getArticleDetail',
    async ({ id }) => {
        const response = await getArticleDetailApi(id);
        return response;
    }
);

const articleSlice = createSlice({
    name: 'article',
    initialState,
    reducers: {
        resetArticles: (state) => {
            state.articles = [];
            state.code = 0;
            state.message = '';
            state.loading = false;
            state.error = null;
            state.page = 1;
            state.total_data = 0;
            state.hasMore = true;
        },
        resetArticle: (state) => {
            state.article = null;
            state.code = 0;
            state.message = '';
            state.status = '';
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getVillageArticle.pending, (state) => {
                state.loading = true;
            })
            .addCase(getVillageArticle.fulfilled, (state, action: PayloadAction<{ code: number, message: string, status: string, data: Article[], pagination: { total_items: number } }>) => {
                state.loading = false;
                state.code = action.payload.code
                state.status = action.payload.status
                state.message = action.payload.message
                state.articles = [...state.articles, ...action.payload.data];
                state.total_data = action.payload.pagination.total_items;
                state.page += 1;
                state.hasMore = state.articles.length < action.payload.pagination.total_items;
            })
            .addCase(getVillageArticle.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch articles';
            })
            .addCase(getArticleDetail.pending, (state) => {
                state.loading = true;
            })
            .addCase(getArticleDetail.fulfilled, (state, action: PayloadAction<{ data: Article, code: number }>) => {
                state.loading = false;
                state.code = action.payload.code
                state.article = action.payload.data;
            })
            .addCase(getArticleDetail.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch article detail';
            })

    }
});

export const { resetArticles, resetArticle } = articleSlice.actions;

export const selectArticles = (state: RootState) => state.article;
export const selectLoading = (state: RootState) => state.article.loading;
export const selectError = (state: RootState) => state.article.error;

export default articleSlice.reducer;
