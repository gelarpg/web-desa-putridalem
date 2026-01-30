import { configureStore } from '@reduxjs/toolkit'
import postSlice from './features/post/postSlice'
import articleSlice from './features/article/articleSlice';
import productSlice from './features/product/productSlice';
import villageProfileSlice from './features/village-profile/villageProfileSlice'
import villageOrgSlice from './features/village-organization/villageOrgSlice'
import villageProjectSlice from './features/village-project/villageProjectSlice'

const store = configureStore({
    reducer: {
        post: postSlice,
        article: articleSlice,
        product: productSlice,
        village_profile: villageProfileSlice,
        village_organization: villageOrgSlice,
        village_project: villageProjectSlice
    },
})

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

export default store