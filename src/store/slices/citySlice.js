import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api, CITY_URL } from "@/store/api.js";

export const fetchAllCities = createAsyncThunk(
  "cities/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${CITY_URL}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

export const fetchMultipleCities = createAsyncThunk(
  "cities/fetchMultipleCities",
  async (cityIds, { rejectWithValue, getState }) => {
    try {
      const uniqueCityIds = [...new Set(cityIds)];

      const promises = uniqueCityIds.map((id) =>
        api
          .get(`${CITY_URL}/${id}`)
          .then((response) => ({ cityId: id, data: response.data }))
          .catch((error) => ({ cityId: id, error: error.message })),
      );

      const results = await Promise.all(promises);

      return results.filter((result) => !result.error);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

const citySlice = createSlice({
  name: "cities",
  initialState: {
    listByIds: {},
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMultipleCities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMultipleCities.fulfilled, (state, action) => {
        state.loading = false;
        action.payload.forEach(({ cityId, data }) => {
          state.listByIds[cityId] = data;
        });
      })
      .addCase(fetchMultipleCities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAllCities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllCities.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchAllCities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default citySlice.reducer;
