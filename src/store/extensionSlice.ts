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
            const extension:Extension | undefined = state.extensions.find(ext =>ext.name === action.payload.name)
            if(extension){
                extension.isActive = action.payload.checked
            }

        }
    }
})

export const {removeExtension, toggleActive} = extensionSlice.actions;
export default extensionSlice.reducer;
