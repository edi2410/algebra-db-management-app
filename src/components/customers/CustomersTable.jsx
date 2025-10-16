import { useDispatch, useSelector } from "react-redux";
import { setSort } from "@/store/slices/uiSlice.js";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowUpDown } from "lucide-react";
import { Suspense, useState } from "react";
import { Spinner } from "@/components/ui/spinner.jsx";
import { CustomerBillDialog, DeleteDialog } from "@/components/index.js";
import {
  deleteCustomer,
  fetchCustomers,
  setSelectedCustomer,
} from "@/store/slices/customersSlice.js";
import {
  deleteBillItem,
  fetchBillsItems,
} from "@/store/slices/billItemsSlice.js";

export default function CustomersTable({ customers = [] }) {
  const dispatch = useDispatch();
  const sortBy = useSelector((state) => state.ui.sortBy);
  const sortOrder = useSelector((state) => state.ui.sortOrder);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const cityList = useSelector((state) => state.city.listByIds);
  const loading = useSelector((state) => state.customers.loading);

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSort = (columnKey) => {
    let newOrder = "asc";
    if (sortBy === columnKey && sortOrder === "asc") {
      newOrder = "desc";
    }
    dispatch(setSort({ sortBy: columnKey, sortOrder: newOrder }));
  };

  const renderSortIcon = (columnKey) => {
    if (sortBy !== columnKey)
      return <ArrowUpDown className="inline w-4 h-4 opacity-30 ml-1" />;
    return (
      <ArrowUpDown
        className={`inline w-4 h-4 ml-1 transition-transform ${
          sortOrder === "asc" ? "rotate-180" : ""
        }`}
      />
    );
  };

  const handleRowClick = (customer) => {
    if (!isAuthenticated) return;
    dispatch(setSelectedCustomer(customer));
    setIsDialogOpen(true);
  };

  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <Table>
          <TableCaption>A list of customers</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead
                className="w-[80px] cursor-pointer"
                onClick={() => handleSort("id")}
              >
                ID {renderSortIcon("id")}
              </TableHead>
              <TableHead
                className="cursor-pointer"
                onClick={() => handleSort("name")}
              >
                Name {renderSortIcon("name")}
              </TableHead>
              <TableHead
                className="cursor-pointer"
                onClick={() => handleSort("surname")}
              >
                Surname {renderSortIcon("surname")}
              </TableHead>
              <TableHead
                className="cursor-pointer"
                onClick={() => handleSort("email")}
              >
                E-mail {renderSortIcon("email")}
              </TableHead>
              <TableHead
                className="cursor-pointer"
                onClick={() => handleSort("telephone")}
              >
                Telephone {renderSortIcon("telephone")}
              </TableHead>
              <TableHead
                className="cursor-pointer"
                onClick={() => handleSort("cityId")}
              >
                City {renderSortIcon("cityId")}
              </TableHead>
              <TableHead className={isAuthenticated ? null : "hidden"}>
                #
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {customers?.map((customer) => (
              <TableRow
                key={customer?.id}
                className={
                  isAuthenticated ? "cursor-pointer hover:bg-gray-100" : null
                }
                onClick={() => handleRowClick(customer)}
              >
                <TableCell className="font-medium">{customer?.id}</TableCell>
                <TableCell>{customer?.name}</TableCell>
                <TableCell>{customer?.surname}</TableCell>
                <TableCell>
                  <a
                    onClick={(e) => e.stopPropagation()}
                    href={`mailto:${customer?.email}`}
                    className="text-blue-600 hover:underline"
                  >
                    {customer?.email}
                  </a>
                </TableCell>
                <TableCell>{customer?.telephone}</TableCell>
                <TableCell>
                  {cityList?.[customer?.cityId]?.name ?? "/"}
                </TableCell>
                <TableCell
                  onClick={(e) => e.stopPropagation()}
                  className={isAuthenticated ? null : "hidden"}
                >
                  <DeleteDialog
                    onConfirm={() => {
                      dispatch(deleteCustomer(customer?.id));
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      <Suspense fallback={<Spinner />}>
        <CustomerBillDialog
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
        />
      </Suspense>
    </>
  );
}
