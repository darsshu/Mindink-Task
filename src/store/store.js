import { configureStore } from '@reduxjs/toolkit'
import { textStoreSlice } from '../slice/counterSlice'

export default configureStore({
    reducer: {
        textStoreSlice: textStoreSlice.reducer
    },
})