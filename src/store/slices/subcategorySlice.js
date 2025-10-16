import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api, SUBCATEGORY_URL } from "@/store/api.js";

export const fetchAllSubcategories = createAsyncThunk(
  "subcategories/fetchAll",
  async (categoryId, { rejectWithValue }) => {
    try {
      const queryParams = new URLSearchParams({
        ...(categoryId ? { categoryId } : {}),
      });

      const response = await api.get(`${SUBCATEGORY_URL}?${queryParams}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

const subcategorySlice = createSlice({
  name: "subcategories",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllSubcategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllSubcategories.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchAllSubcategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default subcategorySlice.reducer;
