import Agent from "@/models/Agent";

// will have to rename based on what we scrape
enum PropertyType {
  HOUSE = "House",
  APARTMENT = "Apartment",
  CONDO = "Condo",
  VILLA = "Villa",
}


export default class Property {
  price: number;
  propertyID: number;
  location: string;
  postalCode: number;
  propertyType: PropertyType;
  contactDetail: Agent[];

  constructor(
    price: number,
    propertyID: number,
    location: string,
    postalCode: number,
    propertyType: PropertyType,
    contactDetail: Agent[]
  ) {
    this.price = price;
    this.propertyID = propertyID;
    this.location = location;
    this.postalCode = postalCode;
    this.propertyType = propertyType;
    this.contactDetail = contactDetail;
  }

  getDetails(): string {
    return `Property ID: ${this.propertyID}, Location: ${this.location}, Price: ${this.price}`;
  }

  shareLink(): string {
    return `https://realestate.com/property/${this.propertyID}`;
  }
}