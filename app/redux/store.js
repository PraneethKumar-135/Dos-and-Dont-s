import { configureStore } from "@reduxjs/toolkit";
import mapSlice from "./slice/mapsSlice";
import reviewsReducer from "./slice/reviewsSlice";
import authSlice from "./slice/authSlice";
import nearbySlice from "./slice/nearbySlice";
import recentSearchSlice from "./slice/recentSearchSlice";

export const store = configureStore({
  reducer: {
    reviews: reviewsReducer,
    mapSlice: mapSlice,
    authSlice: authSlice,
    places: nearbySlice,
    recentSearchSlice: recentSearchSlice,
  },
});
