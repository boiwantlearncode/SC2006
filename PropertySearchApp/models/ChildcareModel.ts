// import { ChildcareType } from '@/lib/types/ChildcareType';
// import { createClient } from '@/lib/utils/supabaseServer'

// export class ChildcareModel {
//   static childcareCentres: ChildcareType[] = [];

//   static async loadChildcareCentres(): Promise<boolean> {
//     try {
//       const supabase = await createClient();
//       const { data, error } = await supabase.from('childcarecentres').select('*');
//       if (error) {
//         console.error('Error loading "childcarecentres" table:', error);
//         return false;
//       }
//       ChildcareModel.childcareCentres = data || [];
//       return true;
//     } catch (err) {
//       console.error('Unexpected error:', err);
//       return false;
//     }
//   }
// }


import { ChildcareType } from '@/lib/types/ChildcareType';
import { MapItemModel } from './MapItemModel';

export class ChildcareModel extends MapItemModel<ChildcareType> {
  static instance = new ChildcareModel();

  private constructor() {
    super('childcarecentres');
  }

  static get data() {
    return this.instance.data;
  }

  static async load() {
    return await this.instance.load();
  }
}
