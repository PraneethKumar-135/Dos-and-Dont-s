// src/redux/slice/reviewsSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  dos: [],
  donts: [],
};

const reviewsSlice = createSlice({
  name: "reviews",
  initialState,
  reducers: {
    addReview: (state, action) => {
      const { tab, review } = action.payload;
      switch (tab) {
        case "dosDtoList":
          state.dos.push(review);
          break;
        case "dontsDtoList":
          state.donts.push(review);
          break;
        default:
          break;
      }
    },
  },
});

export const { addReview } = reviewsSlice.actions;
export default reviewsSlice.reducer;
