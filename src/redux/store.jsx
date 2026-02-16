import { configureStore } from "@reduxjs/toolkit";
import dataSlice from "./dataReduxer";
import nameSlice from "./nameRedux";
const store = configureStore({
  reducer: {
    data: dataSlice,
    name:nameSlice,
  },
});

export default store;
