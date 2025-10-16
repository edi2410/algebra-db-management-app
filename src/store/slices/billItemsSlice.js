import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchMultipleProducts } from "@/store/slices/productSlice.js";
import { api, BILL_URL, ITEM_URL } from "@/store/api.js";

export const fetchBillsItems = createAsyncThunk(
  "billsItems/fetchBillsItems",
  async ({ billId }, { rejectWithValue, getState, dispatch }) => {
    try {
      const { ui } = getState();
      const { currentPage, pageSize } = ui;

      const queryParams = new URLSearchParams({
        _page: currentPage,
        _limit: pageSize,
        ...(billId ? { billId } : {}),
      });

      const response = await api.get(`${ITEM_URL}?${queryParams}`);
      const totalCount = parseInt(response.headers["x-total-count"], 10) || 0;
      const billsItems = response.data;

      const productIds = billsItems
        .filter((item) => item.productId)
        .map((item) => item.productId);

      if (productIds.length > 0) {
        dispatch(fetchMultipleProducts(productIds));
      }

      return {
        data: billsItems,
        totalCount,
      };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

export const deleteBillItem = createAsyncThunk(
  "billsItems/deleteBillItem",
  async (billId, { rejectWithValue }) => {
    try {
      await api.delete(`${ITEM_URL}/${billId}`);
      return billId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

export const addBillItem = createAsyncThunk(
  "billsItems/addBillItem",
  async (billData, { rejectWithValue }) => {
    try {
      const response = await api.post(`${ITEM_URL}`, billData);

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

const billsItemsSlice = createSlice({
  name: "billsItems",
  initialState: {
    list: [],
    loading: false,
    error: null,
    selectedBillItem: null,
    totalCount: 0,
    lastFetchParams: {},
  },
  reducers: {
    setSelectedBillItem: (state, action) => {
      state.selectedBillItem = action.payload;
    },
    clearBillsItems: (state) => {
      state.list = [];
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBillsItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBillsItems.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.data;
        state.totalCount = action.payload.totalCount;
        state.lastFetchParams = action.meta.arg;
      })
      .addCase(fetchBillsItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteBillItem.fulfilled, (state, action) => {
        state.list = state.list.filter((item) => item.id !== action.payload);
      })
      .addCase(deleteBillItem.rejected, (state, action) => {
        state.error = action.payload;
      })

      .addCase(addBillItem.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(addBillItem.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { setSelectedBillItem, clearBillsItems, clearError } =
  billsItemsSlice.actions;
export default billsItemsSlice.reducer;
