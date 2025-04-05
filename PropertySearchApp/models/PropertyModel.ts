// import { PropertyType } from '@/lib/types/PropertyType';
// import { createClient } from '@/lib/utils/supabaseServer'

// export class PropertyModel {
//   static properties: PropertyType[] = [];

//   static async loadProperties(): Promise<boolean> {
//     try {
//       const supabase = await createClient();
//       const { data, error } = await supabase.from('properties').select('*');
//       if (error) {
//         console.error('Error loading "properties" table:', error);
//         return false;
//       }
//       PropertyModel.properties = data || [];
//       return true;
//     } catch (err) {
//       console.error('Unexpected error:', err);
//       return false;
//     }
//   }
// }

import { PropertyType } from '@/lib/types/PropertyType';
import { MapItemModel } from './MapItemModel';

export class PropertyModel extends MapItemModel<PropertyType> {
  static instance = new PropertyModel();

  private constructor() {
    super('properties');
  }

  static get data() {
    return this.instance.data;
  }

  static async load() {
    return await this.instance.load();
  }
}
