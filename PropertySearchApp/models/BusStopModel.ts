import { BusStopType } from '@/lib/types/BusStopType';
import { MapItemModel } from './MapItemModel';

/**
 * Model for handling bus stop data.
 * Inherits from MapItemModel to manage loading and storage.
 */
export class BusStopModel extends MapItemModel<BusStopType> {
  /** Singleton instance of BusStopModel */
  static instance = new BusStopModel();

  private constructor() {
    super('busstops');
  }

  /**
   * Returns the loaded bus stop data.
   * @returns {BusStopType[]} Array of bus stop data
   */
  static get data() {
    return this.instance.data;
  }

  /**
   * Loads bus stop data via the base MapItemModel method.
   * @returns {Promise<boolean>} Whether the data was successfully loaded
   */
  static async load() {
    return await this.instance.load();
  }
}
