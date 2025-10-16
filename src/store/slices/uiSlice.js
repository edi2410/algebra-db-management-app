import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    pageSize: 10,
    sortBy: "name",
    sortOrder: "asc",
    searchQuery: "",
    currentPage: 1,
  },
  reducers: {
    setPageSize: (state, action) => {
      state.pageSize = action.payload;
      state.currentPage = 1;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
    setSort: (state, action) => {
      const { sortBy, sortOrder } = action.payload;
      state.sortBy = sortBy;
      state.sortOrder = sortOrder;
      state.currentPage = 1;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    resetUI: (state) => {
      state.pageSize = 10;
      state.sortBy = "name";
      state.sortOrder = "asc";
      state.searchQuery = "";
      state.currentPage = 1;
    },
  },
});

export const {
  setPageSize,
  setSortBy,
  setSortOrder,
  setSort,
  setSearchQuery,
  setCurrentPage,
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;
