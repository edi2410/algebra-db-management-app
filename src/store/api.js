import axios from "axios";
import {toast} from "sonner";
import {persistor, store} from "@/store/store.js";
import {logout} from "@/store/slices/authSlice.js";
import {clearSelectedBill} from "@/store/slices/billsSlice.js";

export const API_BASE_URL = "http://localhost:3000";

//public endpoints
export const LOGIN_URL = `${API_BASE_URL}/auth/login`;
export const REGISTER_URL = `${API_BASE_URL}/auth/register`;

//protected endpoints
export const CITY_URL = `/City`;
export const CUSTOMER_URL = `/Customer`;
export const BILL_URL = `/Bill`;
export const CREDIT_CARD_URL = `/CreditCard`;
export const ITEM_URL = `/Item`;
export const CATEGORY_URL = `/Category`;
export const SUBCATEGORY_URL = `/SubCategory`;
export const PRODUCT_URL = `/Product`;

export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use((config) => {
    const token = sessionStorage.getItem("token");
    if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        let errorMessage = "An unexpected error occurred";

        if (error.response) {
            if (typeof error.response.data === "object") {
                errorMessage = error.response.data.message || JSON.stringify(error.response.data);
            } else {
                errorMessage = error.response.data;
            }

            if (error.response.status === 401) {
                toast.error("Unauthorized access", {
                    className: "!bg-red-500 !shadow-lg !rounded-lg",
                });

                await persistor.purge();

                store.dispatch(logout());
            } else {
                toast.error(errorMessage, {
                    className: "!bg-red-500 !shadow-lg !rounded-lg",
                });
            }
        } else {
            toast.error(errorMessage, {
                className: "!bg-red-500 !shadow-lg !rounded-lg",
            });
        }

        return Promise.reject(error);
    }
);
