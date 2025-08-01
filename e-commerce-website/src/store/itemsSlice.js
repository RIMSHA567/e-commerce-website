import {createSlice} from "@reduxjs/toolkit";

const itemsSlice = createSlice({
  name: 'items',
  initialState: [],
  reducers: {
    addInitialItems: (state, action) => {
      return action.payload; //returned value go into the state
    }
  }
});

export const itemsActions = itemsSlice.actions;

export default itemsSlice;