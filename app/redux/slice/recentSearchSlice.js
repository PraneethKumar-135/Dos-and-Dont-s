import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  recentSearch: [],
  searchLength: 0,
};

const recentSearchSlice = createSlice({
  name: "recentSearch",
  initialState,
  reducers: {
    setRecentSearch: (state, action) => {
      if (action.payload.length > 0) {
        state.recentSearch = action.payload;

        const itemHeight = 20;
        state.searchLength = `${action.payload.length * itemHeight}`;
      }
    },
    deleteSearch: (state, action) => {
      state.recentSearch = state.recentSearch.filter(
        (item) => item.id !== action.payload,
      );
      const itemHeight = 20;
      state.searchLength = `${state.recentSearch.length * itemHeight}`;
    },
    updatePin: (state, action) => {
      const clickedItem = state.recentSearch.find(
        (item) => item.id === action.payload.id,
      );

      if (!clickedItem) return;

      // Count how many are already pinned
      const pinnedCount = state.recentSearch.filter(
        (item) => item.pinned,
      ).length;

      // If trying to PIN (not unpin)
      if (!clickedItem.pinned) {
        if (pinnedCount >= 3) {
          // Do nothing if already 3 pinned
          return;
        }
      }

      // Toggle pin
      clickedItem.pinned = !clickedItem.pinned;
    },
  },
});

export const { setRecentSearch, deleteSearch, updatePin } =
  recentSearchSlice.actions;
export default recentSearchSlice.reducer;
