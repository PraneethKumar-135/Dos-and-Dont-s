import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mapData: {
    searchName: "",
    id: 0,
    isLoading: false,
  },
  mapRef: null,
  searchLocation: null,
  selectedPlaceDetails: [],
  dodData: {},
};

export const mapSlice = createSlice({
  name: "map",
  initialState,
  reducers: {
    setPlaceName: (state, action) => {
      state.mapData.searchName = action.payload;
    },
    setPlaceId: (state, action) => {
      state.mapData.id = action.payload;
    },
    setIsLoading: (state, action) => {
      state.mapData.isLoading = action.payload;
    },
    setDodData: (state, action) => {
      state.dodData = action.payload;
    },
    resetMapData: (state) => {
      state.mapData = initialState.mapData;
    },
    setMapRef: (state, action) => {
      state.mapRef = action.payload;
    },
    setSearchLocation: (state, action) => {
      state.searchLocation = action.payload;
    },
    setSearchDetails: (state, action) => {
      state.selectedPlaceDetails = action.payload;
    },
    setVoteId: (state, action) => {
      const VoteItem = action.payload;
      const updatedData = JSON.parse(JSON.stringify(state.dodData));

      const processList = (list) => {
        const index = list.findIndex((item) => item.id === VoteItem.doOrDontId);
        if (index === -1) return;

        const item = list[index];
        const previousVote = item.loginUserVoteStatus; // 0=Downvote, 1=Upvote, 2=NoVote
        const newVote = VoteItem.value; // 0=Downvote, 1=Upvote, 2=NoVote

        // Undo previous
        if (previousVote === 1) item.upVote = Math.max(0, item.upVote - 1);
        else if (previousVote === 0)
          item.downVote = Math.max(0, item.downVote - 1);

        // Apply new
        if (newVote === 1) item.upVote += 1;
        else if (newVote === 0) item.downVote += 1;

        // Update vote state (no id changes)
        item.loginUserVoteStatus = newVote;
      };

      if (VoteItem.isDo) {
        processList(updatedData.dosDtoList);
      } else {
        processList(updatedData.dontsDtoList);
      }

      state.dodData = updatedData;
    },
  },
});

export const {
  setVoteId,
  setSearchDetails,
  setPlaceName,
  setPlaceId,
  setIsLoading,
  setDodData,
  resetMapData,
  setMapRef,
  setSearchLocation,
} = mapSlice.actions;

export default mapSlice.reducer; // ✅ EXPORT reducer by default
