import { initialComments, initialSuggestion } from "../data/InitialData";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  suggestions: initialSuggestion,
  comments: initialComments, // { [suggestionId]: [arrayOfComments] }
};

const feedbackSlice = createSlice({
  name: "feedback",
  initialState,
  reducers: {
    addSuggestion: (state, action) => {
      const payload = action.payload;
      const newSuggestion = {
        id: Date.now(),
        title: payload.title,
        description: payload.description,
        category: payload.category || "Feature",
        status: payload.status || "planned",
        upvotes: 0,
        comments: 0,
        upvoted: false,
      };

      state.suggestions.push(newSuggestion);
    },

    updateSuggestion: (state, action) => {
      const updated = action.payload;
      const idx = state.suggestions.findIndex((s) => s.id === updated.id);
      if (idx !== -1) {
        state.suggestions[idx] = { ...state.suggestions[idx], ...updated };
      }
    },

    deleteSuggestion: (state, action) => {
      const id = action.payload;
      state.suggestions = state.suggestions.filter((s) => s.id !== id);
      delete state.comments[id];
    },

    toggleUpvote: (state, action) => {
      const id = action.payload;
      const item = state.suggestions.find((s) => s.id === id);
      if (item) {
        item.upvoted = !item.upvoted;
        item.upvotes = item.upvoted
          ? item.upvotes + 1
          : Math.max(0, item.upvotes - 1);
      }
    },

    //  Fixed addComment logic
    addComment: (state, action) => {
      const { feedbackId, comment } = action.payload; // fixed naming
      if (!state.comments[feedbackId]) state.comments[feedbackId] = [];
      state.comments[feedbackId].push(comment);

      const item = state.suggestions.find((s) => s.id === feedbackId);
      if (item) item.comments = (item.comments || 0) + 1;
    },

    replaceAll: (state, action) => {
      return action.payload;
    },
  },
});

export const {
  addSuggestion,
  updateSuggestion,
  deleteSuggestion,
  toggleUpvote,
  addComment,
  replaceAll,
} = feedbackSlice.actions;

export default feedbackSlice.reducer;
