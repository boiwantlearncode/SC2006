import { PropertyType } from '@/lib/types/PropertyType';
import { createClient } from '@/lib/utils/supabaseServer'

export class PropertyModel {
  static properties: PropertyType[] = [];

  static async loadProperties(): Promise<boolean> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase.from('properties').select('*');
      if (error) {
        console.error('Error loading "properties" table:', error);
        return false;
      }
      PropertyModel.properties = data || [];
      return true;
    } catch (err) {
      console.error('Unexpected error:', err);
      return false;
    }
  }
}