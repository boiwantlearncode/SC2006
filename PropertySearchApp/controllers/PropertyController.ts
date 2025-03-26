import { supabase } from '@/lib/utils/supabaseClient'
import { PropertyType } from "@/lib/types/PropertyType";

export default class PropertyController {
  static savedProperties: PropertyType[] = [];

  static async saveProperty(newProperty: PropertyType): Promise<boolean> {
    try {
      if (!supabase.auth.getUser()) return false; // Deny function execution if not logged in

      // Handle localStorage
      const currentSavedListings = localStorage.getItem("savedListings");

      if (!currentSavedListings) {
          const newSavedListings = {
              [newProperty.id]: newProperty
          };
          localStorage.setItem("savedListings", JSON.stringify(newSavedListings));
          console.log('Successfully created saved listings.');
      } else {
          const parsedListings = JSON.parse(currentSavedListings);
          if (newProperty.id in parsedListings) {
              console.log('Property has already been saved in localStorage.');
              return false;
          }
          const newSavedListings = {
              ...parsedListings,
              [newProperty.id]: newProperty
          };
          localStorage.setItem("savedListings", JSON.stringify(newSavedListings));
          console.log('Successfully added new saved listing to localStorage.');
          console.log(parsedListings);
      }

      // Handle Supabase
      const { data, error } = await supabase.rpc('insert_saved_listing', { property_id: newProperty.id })
      if (error) {
        console.error('Supabase saving into "profiles_savedlistings" error:', error.message);
        return false;
      }
      if (!data) {
        console.log('Supabase saving into "profiles_savedlistings" error:', data)
        return false;
      }
      console.log('Successfully added new saved listing to supabase.');
      return true
    } catch (err) {
      console.error('Browser localStorage saving error:', err);
      return false;
    }
  }
}