import ProductsShowcase from "@/components/modules/products/ProductsShowcase";

export default function ProductsPage() {
  return (
    <div className="w-full min-h-screen bg-[#071a2b]">
      <ProductsShowcase itemsPerPage={6} headingLevel="h1" />
    </div>
  );
}
