import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDispatch, useSelector } from "react-redux";
import { DeleteDialog } from "@/components/index.js";
import {
  deleteBillItem,
} from "@/store/slices/billItemsSlice.js";

export default function BillItemsTable({ items = [] }) {
  const dispatch = useDispatch();
  const productList = useSelector((state) => state.product.listById);
  const selectedBill = useSelector((state) => state.bills.selectedBill);
  const totalCount = useSelector((state) => state.billItems.totalCount);

  return (
    <Table className="w-full">
      <TableCaption>A list of bill items</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[80px]">ID</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Number</TableHead>
          <TableHead>Color</TableHead>
          <TableHead>Quantity</TableHead>
          <TableHead>Price per piece</TableHead>
          <TableHead>Total price</TableHead>
          <TableHead>#</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items?.map((item) => {
          const product = productList[item?.productId];

          return (
            <TableRow
              key={item?.id}
              className="cursor-pointer hover:bg-gray-100"
            >
              <TableCell className="font-medium">{item?.id}</TableCell>
              <TableCell>{product?.name}</TableCell>
              <TableCell>{product?.productNumber}</TableCell>
              <TableCell>{product?.color}</TableCell>
              <TableCell>{item?.quantity ?? 0}</TableCell>
              <TableCell>
                {item?.quantity > 0
                  ? (item.totalPrice / item.quantity).toFixed(2)
                  : "0.00"}{" "}
                €
              </TableCell>
              <TableCell>
                {item?.totalPrice ? item.totalPrice.toFixed(2) : "0.00"} €
              </TableCell>
              <TableCell>
                <DeleteDialog
                  onConfirm={() => {
                    dispatch(deleteBillItem(item?.id));
                  }}
                />
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={6} className="text-right font-bold">
            Total of {totalCount} items:
          </TableCell>
          <TableCell className="font-bold">
            {selectedBill?.total ? selectedBill.total.toFixed(2) : 0} €
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
