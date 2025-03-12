export default class Agent {
  name: string;
  rating: number;
  contactNumber: number;

  constructor(name: string, rating: number, contactNumber: number) {
    this.name = name;
    this.rating = rating;
    this.contactNumber = contactNumber;
  }
}