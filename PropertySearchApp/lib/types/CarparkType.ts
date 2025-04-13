/**
 * Represents a carpark and its metadata.
 */
export type CarparkType = { 
  /** Unique identifier for the carpark (typically from the database) */
  id: number;

  /** Address of the carpark location */
  address: string;

  /** Indicates whether the carpark has basement levels (e.g., 'Y' or 'N') */
  car_park_basement: string;

  /** Number of decks in the carpark structure */
  car_park_decks: number;

  /** Unique car park number/code assigned to this carpark */
  car_park_no: string;

  /** Type of carpark (e.g., surface, multi-storey, basement) */
  car_park_type: string;

  /** Indicates if free parking is available and under what conditions */
  free_parking: string;

  /** Maximum gantry height in meters (used for vehicle clearance) */
  gantry_height: number;

  /** Geographical latitude of the carpark */
  latitude: number;

  /** Geographical longitude of the carpark */
  longitude: number;

  /** Indicates if night parking is available (e.g., 'YES' or 'NO') */
  night_parking: string;

  /** Indicates if short-term parking is allowed (e.g., 'YES' or 'NO') */
  short_term_parking: string;

  /** Describes the parking system type (e.g., 'Electronic', 'Coupon') */
  type_of_parking_system: string;
}
