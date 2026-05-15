import CollectionFilters from 'components/collection/CollectionFilters';
import CollectionGrid from 'components/collection/CollectionGrid';
import CollectionHeader from 'components/collection/CollectionHeader';
import Footer from 'components/layout/footer';
import { getCollection } from 'lib/shopify';
import type { Metadata } from 'next';

export async function generateMetadata(props: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await props.params;
  const collection = handle !== 'all' ? await getCollection(handle).catch(() => null) : null;

  return {
    title: collection?.title ?? 'All Products',
    description: collection?.description ?? 'Browse our sea moss collection.',
  };
}

export default async function CollectionPage(props: {
  params: Promise<{ handle: string }>;
  searchParams?: Promise<{ sort?: string }>;
}) {
  const { handle } = await props.params;
  const { sort } = (await props.searchParams) ?? {};

  const collection = handle !== 'all' ? await getCollection(handle).catch(() => null) : null;

  const title = collection?.title ?? (handle === 'all' ? 'All Products' : handle.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()));
  const description = collection?.description ?? 'Wildcrafted sea moss and wellness products from Health & Holistics.';

  return (
    <>
      <CollectionHeader title={title} description={description} />
      <div className="flex gap-10 px-10 py-[60px] bg-white min-h-screen">
        <CollectionFilters activeHandle={handle} />
        <CollectionGrid handle={handle} sort={sort} />
      </div>
      <Footer />
    </>
  );
}
