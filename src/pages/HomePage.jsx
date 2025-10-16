import { Suspense, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCustomers } from "@/store/slices/customersSlice.js";
import {
  setCurrentPage,
  setPageSize,
  setSearchQuery,
} from "@/store/slices/uiSlice.js";
import { CustomerForm, CustomersTable } from "@/components/index.js";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group.jsx";
import { SearchIcon } from "lucide-react";
import { PaginationControls } from "@/components/common/PaginationControls.jsx";
import { Spinner } from "@/components/ui/spinner.jsx";
import { Badge } from "@/components/ui/badge.jsx";

export const HomePage = () => {
  const dispatch = useDispatch();
  const [searchValue, setSearchValue] = useState("");

  const sortBy = useSelector((state) => state.ui.sortBy);
  const sortOrder = useSelector((state) => state.ui.sortOrder);
  const currentPage = useSelector((state) => state.ui.currentPage);
  const pageSize = useSelector((state) => state.ui.pageSize);
  const searchQuery = useSelector((state) => state.ui.searchQuery);

  const customers = useSelector((state) => state.customers.list);
  const loading = useSelector((state) => state.customers.loading);
  const error = useSelector((state) => state.customers.error);
  const totalCount = useSelector((state) => state.customers.totalCount);

  useEffect(() => {
    dispatch(fetchCustomers());
  }, [dispatch, currentPage, pageSize, searchQuery, sortBy, sortOrder]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      const trimmed = searchValue.trim();
      dispatch(setSearchQuery(trimmed ? { q: trimmed } : {}));
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue, dispatch]);

  const handlePageChange = (newPage) => {
    dispatch(setCurrentPage(newPage));
  };

  const handlePageSizeChange = (newPageSize) => {
    dispatch(setPageSize(newPageSize));
  };

  const handleSearchInputChange = (e) => {
    setSearchValue(e.target.value);
  };

  // function handleSearchInputChange (e) {
  //     setSearchValue(e.target.value);
  // }

  return (
    <div className="px-2">
      <div className="container mx-auto my-6">
        <Badge className="text-4xl">Customers</Badge>
      </div>
      <div className="container mx-auto my-6 py-4">
        <InputGroup>
          <InputGroupInput
            placeholder="Search customers by name"
            value={searchValue}
            onChange={handleSearchInputChange}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
      </div>
      <div className="container mx-auto ">
        <div className="flex  justify-end">
          <Suspense fallback={<Spinner />}>
            <CustomerForm />
          </Suspense>
        </div>
      </div>
      <div className="container mx-auto my-6 px-4 py-4 border">
        {error && <p className="text-red-500">Error: {error}</p>}
        <div className={loading ? "opacity-50 pointer-events-none" : ""}>
          <Suspense fallback={<Spinner />}>
            <CustomersTable customers={customers} />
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
