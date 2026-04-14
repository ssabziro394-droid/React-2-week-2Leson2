import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'

let api = "http://37.27.29.18:8001/api/to-dos"


interface IImages {
    id: number,
    imageName: string
}

export interface IUsers {
    id: number,
    name: string,
    description: string,
    images: IImages[]
}

export interface CounterState {
    isloading: boolean,
    isReject: boolean,
    data: IUsers[]
}

const initialState: CounterState = {
    isloading: false,
    isReject: false,
    data: []
}

export const GetData = createAsyncThunk("todo/GetData", async () => {
    try {
        const { data } = await axios.get(api)
        return data
    } catch (error) {
        console.error(error);
    }
})

export const DeletData = createAsyncThunk("todo/DeletData", async (id, { dispatch }) => {
    try {
        await axios.delete(`${api}?id=${id}`)
        dispatch(GetData())
    } catch (error) {
        console.error(error);
    }
})

export const addData = createAsyncThunk("todo/addData", async (id) => {
    try {
        await axios.post(api)
    } catch (error) {
        console.error(error);
    }
})


export const Todo = createSlice({
    name: 'todo',
    initialState,
    reducers: {},
    extraReducers: (bulder) => {
        bulder.addCase(GetData.pending, (state) => {
            state.isloading = true
            state.isReject = false

        })
        bulder.addCase(GetData.fulfilled, (state, action) => {
            state.data = action.payload

            state.isloading = false
            state.isReject = false


        })
        bulder.addCase(GetData.rejected, (state, action) => {
            state.isloading = false
            state.isReject = true

        })

    },

})

export const { } = Todo.actions

export default Todo.reducer