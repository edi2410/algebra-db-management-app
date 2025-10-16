import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.jsx";
import { Suspense, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBills } from "@/store/slices/billsSlice.js";
import { Spinner } from "@/components/ui/spinner.jsx";
import { BillForm, CustomerBillTable } from "@/components/index.js";
import { RowPaginationControls } from "@/components/common/RowPaginationControls.jsx";

export default function CustomerBillDialog({ open, onOpenChange }) {
  const dispatch = useDispatch();
  const customersBills = useSelector((state) => state.bills.list);
  const customer = useSelector((state) => state.customers.selectedCustomer);
  const totalCountBills = useSelector((state) => state.bills.totalCount);

  const [pageSize, setPageSize] = useState(3);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [customer]);

  useEffect(() => {
    if (customer) {
      dispatch(fetchBills({ customerId: customer.id, page, pageSize }));
    }
  }, [dispatch, customer, page, pageSize]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!w-auto !max-w-[95vw] p-6 rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            {customer ? `Customer: ${customer.email}` : "No customer selected"}
          </DialogTitle>
          <DialogDescription>
            A list of bills for the selected customer.
          </DialogDescription>
        </DialogHeader>

        <div>
          <Suspense fallback={<Spinner />}>
            <BillForm />
          </Suspense>
          <Suspense fallback={<Spinner />}>
            <CustomerBillTable bills={customersBills} />
          </Suspense>
          <RowPaginationControls
            initialPageSize={pageSize}
            totalCount={totalCountBills}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
            pageSizes={[3, 5, 10]}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
