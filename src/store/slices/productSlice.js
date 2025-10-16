import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api, PRODUCT_URL } from "@/store/api.js";

export const fetchAllProducts = createAsyncThunk(
  "products/fetchAll",
  async (subCategoryId, { rejectWithValue }) => {
    try {
      const queryParams = new URLSearchParams({
        ...(subCategoryId ? { subCategoryId } : {}),
      });

      const response = await api.get(`${PRODUCT_URL}?${queryParams}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

export const fetchMultipleProducts = createAsyncThunk(
  "products/fetchMultipleProducts",
  async (productIds, { rejectWithValue }) => {
    try {
      const uniqueProductIds = [...new Set(productIds)];

      const promises = uniqueProductIds.map((id) =>
        api
          .get(`${PRODUCT_URL}/${id}`)
          .then((response) => ({ productId: id, data: response.data }))
          .catch((error) => ({ productId: id, error: error.message })),
      );

      const results = await Promise.all(promises);

      return results.filter((result) => !result.error);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    listById: {},
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMultipleProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMultipleProducts.fulfilled, (state, action) => {
        state.loading = false;
        action.payload.forEach(({ productId, data }) => {
          state.listById[productId] = data;
        });
      })
      .addCase(fetchMultipleProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchAllProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;
