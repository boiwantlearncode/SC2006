import { CarparkType } from '@/lib/types/CarparkType';
import { MapItemModel } from './MapItemModel';

/**
 * Model for handling carpark data.
 * Inherits from MapItemModel to manage loading and storage of carparks.
 */
export class CarparkModel extends MapItemModel<CarparkType> {
  /** Singleton instance of CarparkModel */
  static instance = new CarparkModel();

  private constructor() {
    super('carparks');
  }

  /**
   * Returns the loaded carpark data.
   * @returns {CarparkType[]} Array of carpark data
   */
  static get data() {
    return this.instance.data;
  }

  /**
   * Loads carpark data via the base MapItemModel method.
   * @returns {Promise<boolean>} Whether the data was successfully loaded
   */
  static async load() {
    return await this.instance.load();
  }
}