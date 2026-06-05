import CollectionFilters from 'components/collection/CollectionFilters';
import CollectionGrid from 'components/collection/CollectionGrid';
import CollectionHeader from 'components/collection/CollectionHeader';
import Newsletter from 'components/home/Newsletter';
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
    description: collection?.description ?? 'Browse our premium jewelry collection — chains, pendants, bracelets, rings, and custom pieces.',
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
  const description = collection?.description ?? 'Premium moissanite and lab-grown diamond jewelry. Handpicked pieces built with precision and purpose.';

  return (
    <>
      <CollectionHeader title={title} description={description} />
      <div className="flex flex-col md:flex-row gap-6 md:gap-10 px-5 md:px-[80px] py-10 md:py-[60px] bg-brand-dark min-h-screen">
        <CollectionFilters activeHandle={handle} />
        <CollectionGrid handle={handle} sort={sort} />
      </div>
      <Newsletter />
      <Footer />
    </>
  );
}
