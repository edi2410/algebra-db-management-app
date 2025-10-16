import { HomePage } from "@/pages/HomePage.jsx";
import { LoginPage } from "@/pages/LoginPage.jsx";
import { RegisterPage } from "@/pages/RegisterPage.jsx";
import { BillItemsPage } from "@/pages/BillItemsPage.jsx";

const routes = [
  {
    name: "login",
    path: "/login",
    protected: false,
    component: LoginPage,
  },
  {
    name: "home",
    path: "/",
    protected: false,
    component: HomePage,
  },
  {
    name: "register",
    path: "/register",
    protected: false,
    component: RegisterPage,
  },
  {
    name: "billItems",
    path: "/bill/items/:billId",
    protected: false,
    component: BillItemsPage,
  },
];

export default routes;
