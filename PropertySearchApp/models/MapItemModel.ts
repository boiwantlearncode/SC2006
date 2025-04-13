import { createClient } from '@/lib/utils/supabaseServer';

export type validTables = "busstops" | "carparks" | "childcarecentres" | "profiles" | "profiles_savedlistings" | "properties"

/**
 * Generic model for loading data from any valid Supabase table.
 * Intended for use with location-based map items.
 * 
 * @template T - The type of data being loaded from the table.
 */
export class MapItemModel<T> {
  /** Holds the loaded data from the specified table */
  data: T[] = [];

  /**
   * Constructs the model with the specified table name.
   * @param {validTables} tableName - Name of the table to load data from.
   */
  constructor(private tableName: validTables) {}

  /**
   * Loads all rows from the specified table into memory.
   * @returns {Promise<boolean>} Whether the data was successfully loaded.
   */
  async load(): Promise<boolean> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase.from(this.tableName).select('*');
      if (error) {
        console.error(`Error loading "${this.tableName}" table:`, error);
        return false;
      }
      this.data = (data as T[]) || [];
      return true;
    } catch (err) {
      console.error(`Unexpected error loading "${this.tableName}" table:`, err);
      return false;
    }
  }
}
