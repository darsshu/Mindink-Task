import { createSlice } from '@reduxjs/toolkit'

export const textStoreSlice = createSlice({
    name: 'textStore',
    initialState: {
        txt1: '',
        txt2: '',
        txt3: '',
    },
    reducers: {
        setTxt1: (state, action) => {
            state.txt1 = action.payload
        },
        setTxt2: (state, action) => {
            state.txt2 = action.payload
        },
        setTxt3: (state, action) => {
            state.txt3 = action.payload
        },
    },
})

export const { setTxt1, setTxt2, setTxt3 } = textStoreSlice.actions

export default textStoreSlice.reducer