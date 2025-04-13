import { supabase } from '@/lib/utils/supabaseClient'
import { PropertyType } from "@/lib/types/PropertyType";

/**
 * Controller class to manage user's saved property listings.
 */
export default class PropertyController {
  /** Properties saved by the logged-in user */
  static savedProperties: PropertyType[] = [];

  /**
   * Loads saved properties from the database for the current user.
   * @returns {Promise<boolean>} Whether the load was successful.
   */
  static async loadSavedProperties(): Promise<boolean> {
    const { data, error } = await supabase.rpc('get_user_saved_listings')
    if (error) {
      console.error('Error loading saved properties from the database: ', error.message);
      return false;
    }

    this.savedProperties = data;
    return true;
  }

  /**
   * Saves a new property to the user's saved listings.
   * @param {PropertyType} newProperty - The property to save.
   * @returns {Promise<boolean>} Whether the save was successful.
   */
  static async saveProperty(newProperty: PropertyType): Promise<boolean> {
    // Deny function execution if not logged in
    if (!supabase.auth.getUser()) return false; 

    // Handle Supabase
    const { data, error } = await supabase.rpc('insert_saved_listing', { p_property_id: newProperty.id })
    if (error) {
      // console.error('Error saving property to database:', error.message); --> only for debugging, not production
      return false;
    }

    this.savedProperties = data;
    return true
  }

  /**
   * Deletes a saved property from the user's listings.
   * @param {PropertyType} newProperty - The property to delete.
   * @returns {Promise<boolean>} Whether the deletion was successful.
   */
  static async deleteProperty(newProperty: PropertyType): Promise<boolean> {
    // Deny function execution if not logged in
    if (!supabase.auth.getUser()) return false; 

    // Handle Supabase
    const { data, error } = await supabase.rpc('delete_saved_listing', { p_property_id: newProperty.id })
    if (error) {
      return false;
    }

    return true
  }
}