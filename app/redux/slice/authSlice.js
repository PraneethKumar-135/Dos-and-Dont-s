import { createSlice } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";
import Cookies from "js-cookie";

let token = Cookies.get("access_token");
const initialState = {
  user: token ? jwtDecode(token) : null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
      Cookies.remove("access_token");
      Cookies.remove("refresh_token");
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
