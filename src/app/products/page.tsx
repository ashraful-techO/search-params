import ProductFilter from "@/components/Client-Components/ProductFilter";
import { Suspense } from "react";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string }>;
}) {
  const { search, category } = await searchParams;
  return (
    <>
      <h1 className="text-2xl">This is a Product Page</h1>
      <p>You have searched for: {search}</p>
      <p>You have searched category for: {category}</p>

      <ProductFilter />
    </>
  );
}
