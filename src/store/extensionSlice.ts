import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import extensionsList from '../../data.json';
import type { Extension } from '../types/types';


interface ExtensionState{
    extensions: Extension[]
}

const initialState:ExtensionState = {
    extensions: extensionsList as Extension[]
}

export const extensionSlice = createSlice({
    name: 'extensions',
    initialState,
    reducers:{
        removeExtension: (state, action:PayloadAction<string>)=>{
            state.extensions = state.extensions.filter(extension =>extension.name !== action.payload)
        },
        toggleActive: (state, action:PayloadAction<{name: string; checked:boolean}>)=>{
            const ext = state.extensions.find(extension =>extension.name === action.payload.name)
            if(ext){
                ext.isActive = action.payload.checked
            }

        }
    }
})

export const {removeExtension, toggleActive} = extensionSlice.actions;
export default extensionSlice.reducer;
