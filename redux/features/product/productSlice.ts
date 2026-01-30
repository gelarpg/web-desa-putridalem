import { getProductDetailApi, getVillageProductApi } from "@/lib/api/productApi";
import { Product } from "@/lib/types/productType";
import { RootState } from "@/redux/store";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ProductState {
    products: Product[];
    product: Product | null;
    loading: boolean;
    error: string | null;
    limit: number;
    page: number;
    hasMore: boolean;
    code: number;
    message: any | null;
    current_page: number;
    total_pages: number;
    total_data: number;
    per_page: number
}

const initialState: ProductState = {
    products: [],
    product: null,
    loading: false,
    error: null,
    limit: 10,
    page: 1,
    hasMore: true,
    code: 0,
    message: '',
    current_page: 0,
    total_pages: 0,
    total_data: 0,
    per_page: 0,
};

export const getVillageProduct = createAsyncThunk<{ code: number, status: string, message: string, data: Product[], pagination: { total_items: number } }, { village_code: number, page: number, limit: number }>(
    'product/getVillageProduct',
    async ({ village_code, page, limit }) => {
        const response = await getVillageProductApi(village_code, page, limit);
        return response;
    }
);

export const getProductDetail = createAsyncThunk<Product, { id: number }>(
    'product/getProductDetail',
    async ({ id }) => {
        const response = await getProductDetailApi(id);
        return response
    }
)


const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
        resetProducts: (state) => {
            state.products = [];
            state.code = 0;
            state.message = '';
            state.loading = false;
            state.error = null;
            state.page = 1;
            state.limit = 10;
            state.hasMore = true;
            state.total_data = 0;
        },
        resetProduct: (state) => {
            state.product = null;
            state.code = 0;
            state.message = '';
            state.loading = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getVillageProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getVillageProduct.fulfilled, (state, action: PayloadAction<{ code: number, status: string, message: string, data: Product[], pagination: { total_items: number } }>) => {
                state.loading = false;
                state.code = action.payload.code
                state.message = action.payload.message
                state.products = [...state.products, ...action.payload.data];
                state.total_data = action.payload.pagination.total_items;
                state.page += 1;
                state.hasMore = state.products.length < action.payload.pagination.total_items;
            })
            .addCase(getVillageProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch products';
            })
            .addCase(getProductDetail.pending, (state) => {
                state.loading = true
            })
            .addCase(getProductDetail.fulfilled, (state, action: PayloadAction<any>) => {
                state.loading = false
                state.product = action.payload.data
            })
            .addCase(getProductDetail.rejected, (state, action) => {
                state.loading = false
            })
    }
});


export const { resetProducts } = productSlice.actions;

export const selectProducts = (state: RootState) => state.product;
export const selectLoading = (state: RootState) => state.product.loading;
export const selectError = (state: RootState) => state.product.error;

export default productSlice.reducer;