import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  login: false,
};
const nameSlice = createSlice({
  name: "name",
  initialState,
  reducers: {
    setLogin: (state) => {
      state.login = true;
    },
  },
});
export const { setLogin } = nameSlice.actions;
export default nameSlice.reducer;
