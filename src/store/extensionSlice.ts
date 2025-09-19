import {createSlice} from '@reduxjs/toolkit';
import extensionsList from '../../data.json';

const initialState = {
    extensions: extensionsList
}

export const extensionSlice = createSlice({
    name: 'extensions',
    initialState,
    reducers:{
        removeExtension: (state, action)=>{
            state.extensions = state.extensions.filter(extension =>extension.name !== action.payload)
        },
        toggleActive: (state, action)=>{
            const ext = state.extensions.find(extension =>extension.name === action.payload.name)
            if(ext){
                ext.isActive = action.payload.checked
            }

        }
    }
})

export const {removeExtension, toggleActive} = extensionSlice.actions;
export default extensionSlice.reducer;
