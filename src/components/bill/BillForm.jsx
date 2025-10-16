"use client";

import * as React from "react";
import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

import { addBill } from "@/store/slices/billsSlice";
import { toast } from "sonner";

const formSchema = z.object({
  billNumber: z.string().min(1, "Bill number is required"),
  date: z.string().min(1, "Date is required"),
  creditCardId: z.string().min(1, "Credit card is required"),
});

export default function BillForm() {
  const dispatch = useDispatch();

  const selectedCustomer = useSelector(
    (state) => state.customers.selectedCustomer,
  );
  const customerCards = useSelector((state) => state.cards.cardsById);
  const error = useSelector((state) => state.bills.error);
  const loading = useSelector((state) => state.bills.loading);

  const customerId = selectedCustomer?.id;
  const customerCardsArray = useMemo(() => {
    return Object.values(customerCards);
  }, [customerCards]);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      billNumber: "",
      date: new Date().toISOString().split("T")[0],
      creditCardId: "",
    },
  });

  const onSubmit = async (values) => {
    await dispatch(
      addBill({
        billNumber: values.billNumber,
        date: values.date,
        creditCardId: Number(values.creditCardId),
        customerId: customerId,
      }),
    ).unwrap();
    toast.success("Bill added successfully", {
      className: "!bg-green-400 !shadow-lg !rounded-lg",
    });
    form.reset();
  };

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button className="my-2 w-full">Add New Bill</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Add Bill</DrawerTitle>
          </DrawerHeader>
          <DrawerDescription>
            Please fill in the details below to create a new bill.
          </DrawerDescription>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4 p-4"
            >
              <FormField
                control={form.control}
                name="billNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bill Number</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter bill number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="creditCardId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Credit Card</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select credit card" />
                        </SelectTrigger>
                        <SelectContent className="w-full">
                          {customerCardsArray?.map((card) => (
                            <SelectItem key={card?.id} value={String(card?.id)}>
                              {card?.type} - {card?.cardNumber} (Exp:{" "}
                              {card?.expirationYear})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {error && <div className="text-red-500 text-sm">{error}</div>}

              <DrawerFooter>
                <Button className="w-full" type="submit" disabled={loading}>
                  {loading ? <Spinner /> : "Add Bill"}
                </Button>
                <DrawerClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DrawerClose>
              </DrawerFooter>
            </form>
          </Form>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
