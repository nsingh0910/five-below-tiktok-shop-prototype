import { notFound } from "next/navigation";
import { StorefrontExperience } from "../../../../components/storefront-experience";
import { getCreator, getCreatorAssets } from "../../storefront-data";

type CreatorPageProps = {
  params: Promise<{ id: string }>;
};

export default async function CreatorPage({ params }: CreatorPageProps) {
  const { id } = await params;
  const creator = getCreator(id);

  if (!creator) {
    notFound();
  }

  return <StorefrontExperience mode="creator" creator={creator} assets={getCreatorAssets(id)} />;
}
