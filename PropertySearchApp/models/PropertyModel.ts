import { PropertyType } from '@/lib/types/PropertyType';
import { MapItemModel } from './MapItemModel';

/**
 * Model for handling property listing data.
 * Inherits from MapItemModel to manage loading and storage of properties.
 */
export class PropertyModel extends MapItemModel<PropertyType> {
  /** Singleton instance of PropertyModel */ 
  static instance = new PropertyModel();

  private constructor() {
    super('properties');
  }

  /**
   * Returns the loaded property data.
   * @returns {PropertyType[]} Array of property listings
   */
  static get data() {
    return this.instance.data;
  }

  /**
   * Loads property data via the base MapItemModel method.
   * @returns {Promise<boolean>} Whether the data was successfully loaded
   */
  static async load() {
    return await this.instance.load();
  }
}