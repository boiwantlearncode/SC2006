import Property from "@/models/Property";

export default class SearchCriteria {
  searchArea: string;
  amenities: string[];
  distance: number;
  propertyList: Property[];

  constructor(searchArea: string, amenities: string[], distance: number, propertyList: Property[]) {
    this.searchArea = searchArea;
    this.amenities = amenities;
    this.distance = distance;
    this.propertyList = propertyList;
  }

  filterProperties(): Property[] {
    return this.propertyList.filter(property => {
      return this.amenities.every(amenity => property.location.includes(amenity)); // Example filtering logic
    });
  }
}