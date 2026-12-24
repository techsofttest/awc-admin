import { Product } from "@/types/catalogue";
import ProductImageGallery from "@/components/products/detail/ProductImageGallery";
import ProductInfoTabs from "@/components/products/detail/ProductInfoTabs";
import ProductOrderSidebar from "@/components/products/detail/ProductOrderSidebar";

type ProductDetailViewProps = {
  product: Product;
};

export default function ProductDetailView({ product }: ProductDetailViewProps) {
  const fullName = product.fullName || product.name;

  return (
    <section className="mx-auto max-w-[1600px] overflow-x-clip px-6 pt-4 pb-8 lg:px-10 lg:pt-5 lg:pb-10">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)_290px] xl:grid-cols-[420px_minmax(0,1fr)_320px] lg:items-start">
        <ProductImageGallery
          images={[
            ...(product.image ? [product.image] : []),
            ...(product.imageUrl && product.imageUrl !== product.image ? [] : []),
          ]}
          fallbackImage={product.imageUrl}
          productName={product.name}
          fullName={fullName}
        />

        <ProductInfoTabs product={product} />

        <ProductOrderSidebar product={product} />
      </div>
    </section>
  );
}
