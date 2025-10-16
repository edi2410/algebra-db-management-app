import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { setSelectedBill } from "@/store/slices/billsSlice.js";

export default function BillTable({ bills = [] }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cardsList = useSelector((state) => state.cards.cardsById);

  const handleRowClick = (bill) => {
    dispatch(setSelectedBill(bill));
    navigate(`/bill/items/${bill?.id}`);
  };

  return (
    <Table className="w-full">
      <TableCaption>A list of bills</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[80px]">ID</TableHead>
          <TableHead>Bill No.</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Credit Card</TableHead>
          <TableHead>Card number</TableHead>
          <TableHead>Expiration</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {bills?.map((bill) => (
          <TableRow
            key={bill?.id}
            className="cursor-pointer hover:bg-gray-100"
            onClick={() => handleRowClick(bill)}
          >
            <TableCell className="font-medium">{bill?.id}</TableCell>
            <TableCell>{bill?.billNumber}</TableCell>
            <TableCell>{dayjs(bill?.date).format("DD.MM.YYYY.")}</TableCell>
            <TableCell>{[cardsList[bill?.creditCardId]?.type]}</TableCell>
            <TableCell>{[cardsList[bill?.creditCardId]?.cardNumber]}</TableCell>
            <TableCell>
              {[cardsList[bill?.creditCardId]?.expirationYear]}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
