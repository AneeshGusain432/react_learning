import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    count: 0, 
}

export const counterSlice = createSlice({
    name: 'counter',
    initialState,

    reducers: {
        addNum: (state, action) => {
            state.count += action.payload
        }
        
    }
})

export const {addNum} = counterSlice.actions
export const counterReducer = counterSlice.reducer