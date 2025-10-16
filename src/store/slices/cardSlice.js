import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api, CREDIT_CARD_URL } from "@/store/api.js";

export const fetchCardByID = createAsyncThunk(
  "cards/fetchCardByID",
  async ({ id }, { rejectWithValue }) => {
    try {
      const response = await api.get(`${CREDIT_CARD_URL}/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

export const fetchMultipleCards = createAsyncThunk(
  "cards/fetchMultipleCards",
  async (cardIds, { rejectWithValue }) => {
    try {
      const uniqueCardIds = [...new Set(cardIds)];

      const promises = uniqueCardIds.map((id) =>
        api
          .get(`${CREDIT_CARD_URL}/${id}`)
          .then((response) => ({ cardId: id, data: response.data }))
          .catch((error) => ({ cardId: id, error: error.message })),
      );

      const results = await Promise.all(promises);

      return results.filter((result) => !result.error);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

const cardSlice = createSlice({
  name: "cards",
  initialState: {
    cardsById: {},
    list: [],
    loading: false,
    error: null,
    selectedCard: null,
  },
  reducers: {
    setSelectedCard: (state, action) => {
      state.selectedCard = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearCards: (state) => {
      state.cardsById = {};
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCardByID.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCardByID.fulfilled, (state, action) => {
        state.loading = false;
        state.cardsById[action.payload.cardId] = action.payload.data;
      })
      .addCase(fetchCardByID.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchMultipleCards.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMultipleCards.fulfilled, (state, action) => {
        state.loading = false;
        action.payload.forEach(({ cardId, data }) => {
          state.cardsById[cardId] = data;
        });
      })
      .addCase(fetchMultipleCards.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSelectedCard, clearError, clearCards } = cardSlice.actions;
export default cardSlice.reducer;
