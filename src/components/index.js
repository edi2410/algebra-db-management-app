import { lazy } from "react";

const CustomersTable = lazy(() => import("./customers/CustomersTable.jsx"));
const CustomerBillDialog = lazy(
  () => import("./customers/CustomerBillDialog.jsx"),
);
const CustomerBillTable = lazy(
  () => import("./customers/CustomerBillTable.jsx"),
);
const CustomerForm = lazy(() => import("./customers/CustomerForm.jsx"));

const BillItemsTable = lazy(() => import("./bill/BillItemsTable.jsx"));
const BillItemForm = lazy(() => import("./bill/BillItemForm.jsx"));
const BillForm = lazy(() => import("./bill/BillForm.jsx"));

const DeleteDialog = lazy(() => import("./common/DeleteDialog.jsx"));

export {
  CustomersTable,
  CustomerBillDialog,
  CustomerBillTable,
  BillItemsTable,
  BillItemForm,
  DeleteDialog,
  CustomerForm,
  BillForm,
};
