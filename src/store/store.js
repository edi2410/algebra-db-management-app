import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage"; // defaults to localStorage for web
import { persistReducer, persistStore } from "redux-persist";

import authSlice, {logout} from "@/store/slices/authSlice.js";
import uiSlice from "@/store/slices/uiSlice.js";
import customersSlice from "@/store/slices/customersSlice.js";
import billsSlice from "@/store/slices/billsSlice.js";
import cardSlice from "@/store/slices/cardSlice.js";
import citySlice from "@/store/slices/citySlice.js";
import billItemsSlice from "@/store/slices/billItemsSlice.js";
import productSlice from "@/store/slices/productSlice.js";
import categorySlice from "@/store/slices/categorySlice.js";
import subcategorySlice from "@/store/slices/subcategorySlice.js";


const appReducer = combineReducers({
  auth: authSlice,
  ui: uiSlice,
  customers: customersSlice,
  bills: billsSlice,
  cards: cardSlice,
  city: citySlice,
  billItems: billItemsSlice,
  product: productSlice,
  category: categorySlice,
  subcategories: subcategorySlice,
});

const rootReducer = (state, action) => {
    if (action.type === logout.type) {
        storage.removeItem("persist:root");
        return appReducer(undefined, action);
    }
    return appReducer(state, action);
};


const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "ui", "customers", "bills"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
