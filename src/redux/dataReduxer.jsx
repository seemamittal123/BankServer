import { createSlice } from "@reduxjs/toolkit";
import data from "../data.json";
const initialState = {
  userData: data,
  user: null,
};
const dataSlice = createSlice({
  name: "accountData",
  initialState,
  reducers: {
    setData: (state, data) => {
      state.userData.unshift(data.payload);
    },
    deleteData: (state, action) => {
      state.userData = state.userData.filter(
        (item) => item.name !== action.payload,
      );
    },
    findUser: (state, action) => {
      state.user = state.userData.find((item) => item.name === action.payload);
    },
    editUser: (state, action) => {
      const {name,newName, accountType, amountCredit } = action.payload;
      const user = state.userData.find((item) => item.name === name);
      if (user) {
        user.name = newName;
        user.accountType = accountType;
        user.amountCredit = amountCredit;
      }
    },
  },
});
export const { setData, deleteData, editUser, findUser } = dataSlice.actions;

export default dataSlice.reducer;
