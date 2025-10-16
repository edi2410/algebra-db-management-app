import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { LOGIN_URL, REGISTER_URL } from "@/store/api.js";
import { jwtDecode } from "jwt-decode";

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        LOGIN_URL,
        { email, password },
        { headers: { "Content-Type": "application/json" } },
      );

      const data = response.data;
      sessionStorage.setItem("token", data.access_token);
      return data;
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || "Login failed";
      return rejectWithValue(message);
    }
  },
);

export const register = createAsyncThunk(
  "auth/register",
  async ({ name, email, password }, { rejectWithValue, dispatch }) => {
    try {
      const response = await axios.post(
        REGISTER_URL,
        { name, email, password },
        { headers: { "Content-Type": "application/json" } },
      );

      await dispatch(login({ email, password }));

      return response.data;
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || "Registration failed";
      return rejectWithValue(message);
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: sessionStorage.getItem("token")
      ? jwtDecode(sessionStorage.getItem("token"))
      : null,
    token: sessionStorage.getItem("token"),
    isAuthenticated: !!sessionStorage.getItem("token"),
    loading: false,
    error: null,
    success: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      sessionStorage.removeItem("token");
    },
    clearAuthError: (state) => {
      state.error = null;
    },
    clearAuthSuccess(state) {
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = jwtDecode(action.payload.access_token);
        state.token = action.payload.access_token;
        state.success = "Login successful";
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(register.fulfilled, (state) => {
        state.loading = false;
        state.success = "Registration successful";
      })
      .addCase(register.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
        state.loading = false;
      });
  },
});

export const { logout, clearAuthError, clearAuthSuccess } = authSlice.actions;
export default authSlice.reducer;
