import { createSlice } from "@reduxjs/toolkit";

const nearbySlice = createSlice({
  name: "places",
  initialState: {
    nearbyplaces: [], // [{ place_id, name, rating, address, photos: [url1, url2...] }]
    nearbyplacesdetails: [],
    fetchedIds: [],
  },
  reducers: {
    setNearByPlaces: (state, action) => {
      state.nearbyplaces = action.payload;
    },
    setNearByplacedetails: (state, action) => {
      const exists = state.nearbyplacesdetails.some(
        (d) => d.place_id === action.payload.place_id
      );
      if (!exists) state.nearbyplacesdetails.push(action.payload);
    },
    addFetchedId: (state, action) => {
      if (!state.fetchedIds.includes(action.payload)) {
        state.fetchedIds.push(action.payload);
      }
    },
    clearNearByData: (state) => {
      // ✅ optional — automatically clears when Redux resets on reload
      state.nearbyplaces = [];
      state.nearbyplacesdetails = [];
      state.fetchedIds = [];
    },
  },
});

export const {
  setNearByPlaces,
  clearNearByData,
  setNearByplacedetails,
  addFetchedId,
} = nearbySlice.actions;
export default nearbySlice.reducer;
