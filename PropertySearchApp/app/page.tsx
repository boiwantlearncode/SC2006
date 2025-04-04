'use server';

import HomePageClient from '@/components/HomePageClient';
import HomePageController from '@/controllers/HomePageController';

export default async function HomePage() {
  const loaded = await HomePageController.loadHomePageData();
  if (!loaded) {
    return <div>Error loading data.</div>;
  }

  const { properties, busstops, carparks, childcarecentres } = HomePageController;

  return (
    <HomePageClient
      properties={properties}
      busstops={busstops}
      carparks={carparks}
      childcarecentres={childcarecentres}
    />
  );
}
