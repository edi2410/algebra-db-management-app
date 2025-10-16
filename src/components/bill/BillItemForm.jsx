"use client";

import * as React from "react";
import { useEffect } from "react";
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

import { fetchAllProducts } from "@/store/slices/productSlice";
import { fetchAllSubcategories } from "@/store/slices/subcategorySlice";
import { fetchAllCategories } from "@/store/slices/categorySlice";
import { addBillItem, fetchBillsItems } from "@/store/slices/billItemsSlice.js";
import { toast } from "sonner";

const formSchema = z.object({
  categoryId: z.string().min(1, "Category is required"),
  subcategoryId: z.string().min(1, "Subcategory is required"),
  productId: z.string().min(1, "Product is required"),
  quantity: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: "Quantity must be a positive number",
  }),
});

export default function BillItemForm({ billId }) {
  const dispatch = useDispatch();

  const products = useSelector((state) => state.product.list);
  const categories = useSelector((state) => state.category.list);
  const subcategories = useSelector((state) => state.subcategories.list);
  const error = useSelector((state) => state.billItems.error);
  const loading = useSelector((state) => state.billItems.loading);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      categoryId: "",
      subcategoryId: "",
      productId: "",
      quantity: "",
    },
  });

  const selectedCategory = form.watch("categoryId");
  const selectedSubcategory = form.watch("subcategoryId");

  useEffect(() => {
    dispatch(fetchAllCategories());
  }, [dispatch]);

  useEffect(() => {
    if (selectedCategory) {
      dispatch(fetchAllSubcategories(selectedCategory));
    }
  }, [selectedCategory, dispatch]);

  useEffect(() => {
    if (selectedSubcategory) {
      dispatch(fetchAllProducts(selectedSubcategory));
    }
  }, [selectedSubcategory, dispatch]);

  const onSubmit = async (values) => {
    await dispatch(
      addBillItem({
        productId: values.productId,
        quantity: Number(values.quantity),
        billId: billId,
        totalPrice: Number(
          products.find((p) => p.id === Number(values.productId))?.price *
            Number(values.quantity),
        ),
      }),
    ).unwrap();
    toast.success("Bill item added successfully", {
      className: "!bg-green-400 !shadow-lg !rounded-lg",
    });
    form.reset();
  };

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button className={"my-2"}>Add items to account</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Add Bill Item</DrawerTitle>
          </DrawerHeader>
          <DrawerDescription>
            Please fill in the details below to add a new bill item.
          </DrawerDescription>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4 p-4"
            >
              <FormField
                control={form.control}
                name="categoryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent className="w-full">
                          {categories?.map((cat) => (
                            <SelectItem key={cat?.id} value={String(cat?.id)}>
                              {cat?.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="subcategoryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subcategory</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                        disabled={!selectedCategory}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select subcategory" />
                        </SelectTrigger>
                        <SelectContent className="w-full">
                          {subcategories?.map((sc) => (
                            <SelectItem key={sc?.id} value={String(sc?.id)}>
                              {sc?.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="productId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                        disabled={!selectedSubcategory}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select product" />
                        </SelectTrigger>
                        <SelectContent className="w-full">
                          {products?.map((p) => (
                            <SelectItem key={p?.id} value={String(p?.id)}>
                              {p?.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quantity</FormLabel>
                    <FormControl>
                      <Input type="number" min="1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {error && <div className="text-red-500 text-sm">{error}</div>}

              <DrawerFooter>
                <Button className="w-full" type="submit" disabled={loading}>
                  {loading ? <Spinner /> : "Add Item"}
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
