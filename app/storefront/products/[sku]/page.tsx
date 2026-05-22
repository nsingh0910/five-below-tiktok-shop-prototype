import { notFound } from "next/navigation";
import { StorefrontExperience } from "../../../../components/storefront-experience";
import { getProduct, getProductAssets } from "../../storefront-data";

type ProductPageProps = {
  params: Promise<{ sku: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { sku } = await params;
  const product = getProduct(sku);

  if (!product) {
    notFound();
  }

  return <StorefrontExperience mode="product" product={product} assets={getProductAssets(sku)} />;
}
