import { Suspense, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentPage, setPageSize } from "@/store/slices/uiSlice.js";
import { BillItemForm, BillItemsTable } from "@/components/index.js";
import { PaginationControls } from "@/components/common/PaginationControls.jsx";
import { Spinner } from "@/components/ui/spinner.jsx";
import { useParams } from "react-router";
import { fetchBillsItems } from "@/store/slices/billItemsSlice.js";
import { Badge } from "@/components/ui/badge.jsx";

export const BillItemsPage = () => {
  const dispatch = useDispatch();
  const params = useParams();

  const currentPage = useSelector((state) => state.ui.currentPage);
  const pageSize = useSelector((state) => state.ui.pageSize);

  const items = useSelector((state) => state.billItems.list);
  const loading = useSelector((state) => state.billItems.loading);
  const error = useSelector((state) => state.billItems.error);
  const totalCount = useSelector((state) => state.billItems.totalCount);
  const selectedCostumer = useSelector(
    (state) => state.customers.selectedCustomer,
  );

  useEffect(() => {
    dispatch(fetchBillsItems({ billId: params.billId }));
  }, [dispatch, currentPage, pageSize, params.billId]);

  const handlePageChange = (newPage) => {
    dispatch(setCurrentPage(newPage));
  };

  const handlePageSizeChange = (newPageSize) => {
    dispatch(setPageSize(newPageSize));
  };

  return (
    <div className="px-2">
      <div className="container mx-auto my-2 border-b-2 py-4">
        <Badge className="text-4xl">Bill items</Badge>
      </div>
      <div className="container flex mx-auto">
        <div className="flex-2/3">
          <h1 className=" text-4xl font-extrabold tracking-tight text-balance py-1">
            {selectedCostumer?.name} {selectedCostumer?.surname}
          </h1>
        </div>
        <div className="flex-1/3">
          <div>
            <span className="font-semibold">Customer id:</span>{" "}
            <span>{selectedCostumer?.id}</span>
          </div>
          <div>
            <span className="font-semibold">Bill id:</span>{" "}
            <span>{params.billId}</span>
          </div>
          <div>
            <span className="font-semibold">Telephone:</span>{" "}
            <span>{selectedCostumer?.telephone}</span>
          </div>
          <div>
            <span className="font-semibold">E-mail:</span>{" "}
            <a
              href={`mailto:${selectedCostumer?.email}`}
              className="text-blue-600 hover:underline"
            >
              {selectedCostumer?.email}
            </a>
          </div>
          <div>
            <Suspense fallback={<Spinner />}>
              <BillItemForm billId={params?.billId} />
            </Suspense>
          </div>
        </div>
      </div>
      <div className="container mx-auto my-6 px-4 py-4 border">
        {error && <p className="text-red-500">Error: {error}</p>}
        <div className={loading ? "opacity-50 pointer-events-none" : ""}>
          <Suspense fallback={<Spinner />}>
            <BillItemsTable items={items} />
          </Suspense>
          <PaginationControls
            totalCount={totalCount}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            pageSizes={[10, 20, 50]}
          />
        </div>
      </div>
    </div>
  );
};
