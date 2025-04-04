import { PropertyModel } from '@/models/PropertyModel';
import { BusStopModel } from '@/models/BusStopModel';
import { CarparkModel } from '@/models/CarparkModel';
import { ChildcareModel } from '@/models/ChildcareCentreModel';
import { PropertyType } from '@/lib/types/PropertyType';
import { BusStopType } from '@/lib/types/BusStopType';
import { CarparkType } from '@/lib/types/CarparkType';
import { ChildcareType } from '@/lib/types/ChildcareType';

export default class HomePageController {
  static properties: PropertyType[] = [];
  static busstops: BusStopType[] = [];
  static carparks: CarparkType[] = [];
  static childcarecentres: ChildcareType[] = [];

  static async loadHomePageData(): Promise<boolean> {
    try {
      const success = await Promise.all([
        PropertyModel.loadProperties(),
        BusStopModel.loadBusStops(),
        CarparkModel.loadCarparks(),
        ChildcareModel.loadChildcareCentres(),
      ]);

      const allSuccessful = success.every(result => result === true);
      if (!allSuccessful) return false;

      this.properties = PropertyModel.properties;
      this.busstops = BusStopModel.busStops;
      this.carparks = CarparkModel.carparks;
      this.childcarecentres = ChildcareModel.childcareCentres;

      return true;
    } catch (err) {
      console.error('Error loading homepage data:', err);
      return false;
    }
  }
}
