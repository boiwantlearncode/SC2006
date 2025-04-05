// import { CarparkType } from '@/lib/types/CarparkType';
// import { createClient } from '@/lib/utils/supabaseServer'

// export class CarparkModel {
//   static carparks: CarparkType[] = [];

//   static async loadCarparks(): Promise<boolean> {
//     try {
//       const supabase = await createClient();
//       const { data, error } = await supabase.from('carparks').select('*');
//       if (error) {
//         console.error('Error loading "carparks" table:', error);
//         return false;
//       }
//       CarparkModel.carparks = data || [];
//       return true;
//     } catch (err) {
//       console.error('Unexpected error:', err);
//       return false;
//     }
//   }
// }

import { CarparkType } from '@/lib/types/CarparkType';
import { MapItemModel } from './MapItemModel';

export class CarparkModel extends MapItemModel<CarparkType> {
  static instance = new CarparkModel();

  private constructor() {
    super('carparks');
  }

  static get data() {
    return this.instance.data;
  }

  static async load() {
    return await this.instance.load();
  }
}
