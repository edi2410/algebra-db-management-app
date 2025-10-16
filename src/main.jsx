import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { store, persistor } from "@/store/store.js";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { Toaster } from "@/components/ui/sonner";
import { PersistGate } from "redux-persist/integration/react";
import { Spinner } from "@/components/ui/spinner.jsx";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <PersistGate loading={<Spinner />} persistor={persistor}>
      <BrowserRouter>
        <App />
        <Toaster />
      </BrowserRouter>
    </PersistGate>
  </Provider>,
);
