/**
 * Represents a bus stop and its associated information.
 */
export type BusStopType = { 
  /** Unique identifier for the bus stop (typically from the database) */
  id: number;

  /** Official bus stop code used in the transit system */
  bus_stop_code: number;

  /** Description or name of the bus stop */
  description: string;

  /** Geographical latitude of the bus stop */
  latitude: number;

  /** Geographical longitude of the bus stop */
  longitude: number;

  /** Road name where the bus stop is located */
  road_name: string;
};
