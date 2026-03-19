import { configureStore } from "@reduxjs/toolkit";
import taskSlice from "./notesSlices";


const store = configureStore({
  reducer: {
    task: taskSlice, 
  },
});

export default store;