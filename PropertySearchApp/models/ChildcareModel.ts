import { ChildcareType } from '@/lib/types/ChildcareType';
import { MapItemModel } from './MapItemModel';

/**
 * Model for handling childcare centre data.
 * Inherits from MapItemModel to manage loading and storage of childcare centres.
 */
export class ChildcareModel extends MapItemModel<ChildcareType> {
  /** Singleton instance of ChildcareModel */
  static instance = new ChildcareModel();

  private constructor() {
    super('childcarecentres');
  }

  /**
   * Returns the loaded childcare centre data.
   * @returns {ChildcareType[]} Array of childcare centre data
   */
  static get data() {
    return this.instance.data;
  }

  /**
   * Loads childcare centre data via the base MapItemModel method.
   * @returns {Promise<boolean>} Whether the data was successfully loaded
   */
  static async load() {
    return await this.instance.load();
  }
}