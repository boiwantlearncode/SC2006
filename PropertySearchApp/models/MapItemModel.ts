import { createClient } from '@/lib/utils/supabaseServer';

export type validTables = "busstops" | "carparks" | "childcarecentres" | "profiles" | "profiles_savedlistings" | "properties"

export class MapItemModel<T> {
  data: T[] = [];

  constructor(private tableName: validTables) {}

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
