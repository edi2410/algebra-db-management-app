import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api, CUSTOMER_URL } from "@/store/api.js";
import { fetchMultipleCities } from "@/store/slices/citySlice.js";

export const fetchCustomers = createAsyncThunk(
  "customers/fetchCustomers",
  async (params, { rejectWithValue, dispatch, getState }) => {
    try {
      const { ui } = getState();
      const { currentPage, pageSize, sortBy, sortOrder, searchQuery } = ui;
      const queryParams = new URLSearchParams({
        _page: params?.page || currentPage,
        _limit: params?.pageSize || pageSize,
        _sort: params?.sortBy || sortBy,
        _order: params?.sortOrder || sortOrder,
        ...searchQuery,
      });

      const response = await api.get(`${CUSTOMER_URL}?${queryParams}`);
      const totalCount = parseInt(response.headers["x-total-count"], 10) || 0;

      const customers = response.data;
      const cityIds = customers
        .filter((customer) => customer?.cityId)
        .map((customer) => customer?.cityId);

      if (cityIds.length > 0) {
        dispatch(fetchMultipleCities(cityIds));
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

export const deleteCustomer = createAsyncThunk(
  "customers/deleteCustomer",
  async (customerId, { rejectWithValue }) => {
    try {
      await api.delete(`${CUSTOMER_URL}/${customerId}`);
      return customerId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

export const addCustomer = createAsyncThunk(
  "customers/addCustomer",
  async (customerData, { rejectWithValue }) => {
    try {
      const response = await api.post(`${CUSTOMER_URL}`, customerData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

export const updateCustomer = createAsyncThunk(
  "customers/updateCustomer",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`${CUSTOMER_URL}/${id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

const customersSlice = createSlice({
  name: "customers",
  initialState: {
    list: [],
    loading: false,
    error: null,
    selectedCustomer: null,
    totalCount: 0,
  },
  reducers: {
    setSelectedCustomer: (state, action) => {
      state.selectedCustomer = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearCustomers: (state) => {
      state.list = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.data;
        state.totalCount = action.payload.totalCount;
      })
      .addCase(fetchCustomers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteCustomer.fulfilled, (state, action) => {
        state.list = state.list.filter((c) => c.id !== action.payload);
      })
      .addCase(deleteCustomer.rejected, (state, action) => {
        state.error = action.payload;
      })

      .addCase(addCustomer.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(addCustomer.rejected, (state, action) => {
        state.error = action.payload;
      })

      .addCase(updateCustomer.fulfilled, (state, action) => {
        const index = state.list.findIndex((c) => c.id === action.payload.id);
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })
      .addCase(updateCustomer.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { setSelectedCustomer, clearError, clearCustomers } =
  customersSlice.actions;
export default customersSlice.reducer;
