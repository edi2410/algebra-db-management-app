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

import { addCustomer, fetchCustomers } from "@/store/slices/customersSlice";
import { toast } from "sonner";
import { fetchAllCities } from "@/store/slices/citySlice.js";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  surname: z.string().min(2, "Surname must be at least 2 characters"),
  email: z.email("Invalid email address"),
  telephone: z.string().min(5, "Telephone must be at least 5 characters"),
  cityId: z.string().min(1, "City is required"),
});

export default function CustomerForm() {
  const dispatch = useDispatch();

  const cities = useSelector((state) => state.city.list);
  const error = useSelector((state) => state.customers.error);
  const loading = useSelector((state) => state.customers.loading);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      surname: "",
      email: "",
      telephone: "",
      cityId: "",
    },
  });

  useEffect(() => {
    dispatch(fetchAllCities());
  }, [dispatch]);

  const onSubmit = async (values) => {
    await dispatch(
      addCustomer({
        name: values.name,
        surname: values.surname,
        email: values.email,
        telephone: values.telephone,
        cityId: Number(values.cityId),
      }),
    ).unwrap();
    toast.success("Customer added successfully", {
      className: "!bg-green-400 !shadow-lg !rounded-lg",
    });
    form.reset();
  };

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button className={"my-2"}>Add Customer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Add Customer</DrawerTitle>
          </DrawerHeader>
          <DrawerDescription>
            Please fill in the details below to add a new customer.
          </DrawerDescription>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4 p-4"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="surname"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Surname</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter surname" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>E-mail</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="Enter email"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="telephone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telephone</FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        placeholder="Enter telephone"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="cityId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select city" />
                        </SelectTrigger>
                        <SelectContent className="w-full">
                          {cities?.map((city) => (
                            <SelectItem key={city?.id} value={String(city?.id)}>
                              {city?.name}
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
                  {loading ? <Spinner /> : "Add Customer"}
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
