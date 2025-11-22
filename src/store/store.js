import { configureStore } from "@reduxjs/toolkit";
import FeedbackReducer from "./FeedbackSlice"

const store = configureStore({
    reducer:{
        feedback:FeedbackReducer,
    },
});

export default store;