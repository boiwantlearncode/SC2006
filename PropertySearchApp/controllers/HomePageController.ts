import { PropertyModel } from '@/models/PropertyModel';
import { BusStopModel } from '@/models/BusStopModel';
import { CarparkModel } from '@/models/CarparkModel';
import { ChildcareModel } from '@/models/ChildcareModel';
import { PropertyType } from '@/lib/types/PropertyType';
import { BusStopType } from '@/lib/types/BusStopType';
import { CarparkType } from '@/lib/types/CarparkType';
import { ChildcareType } from '@/lib/types/ChildcareType';

/**
 * Controller responsible for loading and managing homepage data.
 */
export default class HomePageController {
  /** List of all properties */
  static properties: PropertyType[] = [];

  /** List of all bus stops */
  static busstops: BusStopType[] = [];

  /** List of all carparks */
  static carparks: CarparkType[] = [];

  /** List of all childcare centres */
  static childcarecentres: ChildcareType[] = [];

  /**
   * Loads all data for the homepage by fetching from the respective models.
   * @returns {Promise<boolean>} Whether all data was successfully loaded.
   */
  static async loadHomePageData(): Promise<boolean> {
    try {
      const success = await Promise.all([
        PropertyModel.load(),
        BusStopModel.load(),
        CarparkModel.load(),
        ChildcareModel.load(),
      ]);

      const allSuccessful = success.every(result => result === true);
      if (!allSuccessful) return false;

      this.properties = PropertyModel.data;
      this.busstops = BusStopModel.data;
      this.carparks = CarparkModel.data;
      this.childcarecentres = ChildcareModel.data;

      return true;
    } catch (err) {
      console.error('Error loading homepage data:', err);
      return false;
    }
  }
}
