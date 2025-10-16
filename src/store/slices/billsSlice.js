import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api, BILL_URL } from "@/store/api.js";
import { fetchMultipleCards } from "@/store/slices/cardSlice.js";

export const fetchBills = createAsyncThunk(
  "bills/fetchBills",
  async (
    { customerId, page, pageSize },
    { rejectWithValue, getState, dispatch },
  ) => {
    try {
      const { ui } = getState();
      const { currentPage, pageSize: defaultPageSize } = ui;

      const queryParams = new URLSearchParams({
        _page: page || currentPage,
        _limit: pageSize || defaultPageSize,
        ...(customerId ? { customerId } : {}),
      });

      const response = await api.get(`${BILL_URL}?${queryParams}`);
      const totalCount = parseInt(response.headers["x-total-count"], 10) || 0;
      const bills = response.data;

      const creditCardId = bills
        .filter((bill) => bill.creditCardId)
        .map((bill) => bill.creditCardId);

      if (creditCardId.length > 0) {
        dispatch(fetchMultipleCards(creditCardId));
      }
      return {
        data: response.data,
        totalCount,
      };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

export const deleteBill = createAsyncThunk(
  "bills/deleteBill",
  async (billId, { rejectWithValue }) => {
    try {
      await api.delete(`${BILL_URL}/${billId}`);
      return billId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

export const addBill = createAsyncThunk(
  "bills/addBill",
  async (billData, { rejectWithValue }) => {
    try {
      const response = await api.post(`${BILL_URL}`, billData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

const billsSlice = createSlice({
  name: "bills",
  initialState: {
    list: [],
    loading: false,
    error: null,
    selectedBill: null,
    totalCount: 0,
  },
  reducers: {
    setSelectedBill: (state, action) => {
      state.selectedBill = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearBills: (state) => {
      state.list = [];
    },
      clearSelectedBill: (state) => {
        state.selectedBill = null;
      }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBills.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBills.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.data;
        state.totalCount = action.payload.totalCount;
      })
      .addCase(fetchBills.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteBill.fulfilled, (state, action) => {
        state.list = state.list.filter((b) => b.id !== action.payload);
      })
      .addCase(deleteBill.rejected, (state, action) => {
        state.error = action.payload;
      })

      .addCase(addBill.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(addBill.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { setSelectedBill, clearError, clearSelectedBill } = billsSlice.actions;
export default billsSlice.reducer;
