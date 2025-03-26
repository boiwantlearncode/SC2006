import { BusStopType } from '@/lib/types/BusStopType';
import { createClient } from '@/lib/utils/supabaseServer'

export class BusStopModel {
  static busStops: BusStopType[] = [];

  static async loadBusStops(): Promise<boolean> {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase.from('busstops').select('*');
      if (error) {
        console.error('Error loading "busstops" table:', error);
        return false;
      }
      BusStopModel.busStops = data || [];
      return true;
    } catch (err) {
      console.error('Unexpected error:', err);
      return false;
    }
  }
}