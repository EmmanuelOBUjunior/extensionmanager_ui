import {createSlice} from '@reduxjs/toolkit';
import extensionsList from '../data.json';

const initialState = {
    extensions: extensionsList
}

export const extensionSlice = createSlice({
    name: 'extensions',
    initialState,
    reducers:{
        removeExtension: (state, action)=>{
            state.extensions = state.extensions.filter(extension =>extension.name !== action.payload)
        }
    }
})

export const {removeExtension} = extensionSlice.actions;
export default extensionSlice.reducer;
