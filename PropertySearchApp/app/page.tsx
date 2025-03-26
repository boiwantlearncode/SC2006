'use server'

import HomePageClient from '@/components/HomePageClient';
import { PropertyModel } from '@/models/PropertyModel';
import { BusStopModel } from '@/models/BusStopModel';
import { CarparkModel } from '@/models/CarparkModel';
import { ChildcareModel } from '@/models/ChildcareCentreModel';

export default async function HomePage() {
  await PropertyModel.loadProperties();
  const properties = PropertyModel.properties;
  await BusStopModel.loadBusStops();
  const busstops = BusStopModel.busStops;
  await CarparkModel.loadCarparks();
  const carparks = CarparkModel.carparks;
  await ChildcareModel.loadChildcareCentres();
  const childcarecentres = ChildcareModel.childcareCentres;

  return (
    <HomePageClient
      properties={properties} 
      busstops={busstops}
      carparks={carparks}
      childcarecentres={childcarecentres}
    />
  );
}
