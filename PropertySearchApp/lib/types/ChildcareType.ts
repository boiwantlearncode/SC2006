/**
 * Represents a childcare centre and its associated information.
 */
export type ChildcareType = { 
  /** Unique identifier for the childcare centre (typically from the database) */
  id: number;

  /** Postal code of the childcare centre's address */
  addresspostalcode: number;

  /** Street name of the childcare centre's address */
  addressstreetname: string;

  /** Last update date from FMEL (in string format, e.g., ISO date) */
  fmel_upd_d: string;

  /** Internal or inclusion-related code (exact purpose may depend on source data) */
  inc_crc: string;

  /** Geographical latitude of the childcare centre */
  latitude: number;

  /** Geographical longitude of the childcare centre */
  longitude: number;

  /** Name of the childcare centre */
  name: string;
};
