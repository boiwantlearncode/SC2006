/**
 * Represents a property listing and its associated metadata.
 */
export type PropertyType = { 
  /** Unique identifier for the property (typically from the database) */
  id: number;

  /** Title or headline of the property listing */
  title: string;

  /** Address of the property (may be null if not provided) */
  address: string | null;

  /** Name of the agent managing or listing the property (may be null) */
  agent: string | null;

  /** Geographical latitude of the property */
  latitude: number;

  /** Geographical longitude of the property */
  longitude: number;

  /** URL link to the external listing or property page */
  link: string;

  /** Listed price of the property */
  price: number;

  /** Type of property (e.g., 'HDB', 'Condo', 'Landed'; may be null if unknown) */
  property_type: string | null;
};
