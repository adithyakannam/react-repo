import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feedSlicer from "./feedSlice";
import connectionSlicer from "./connectionSlice";
import requestSlicer from "./requestSlice";

const appStore = configureStore({
  reducer: {
    user: userReducer,
    feed: feedSlicer,
    connection: connectionSlicer,
    request: requestSlicer,
  },
});

export default appStore;
