export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      busstops: {
        Row: {
          bus_stop_code: number
          description: string
          id: number
          latitude: number
          longitude: number
          road_name: string
        }
        Insert: {
          bus_stop_code: number
          description: string
          id?: number
          latitude: number
          longitude: number
          road_name: string
        }
        Update: {
          bus_stop_code?: number
          description?: string
          id?: number
          latitude?: number
          longitude?: number
          road_name?: string
        }
        Relationships: []
      }
      carparks: {
        Row: {
          address: string
          car_park_basement: string
          car_park_decks: number
          car_park_no: string
          car_park_type: string
          free_parking: string
          gantry_height: number
          id: number
          latitude: number
          longitude: number
          night_parking: string
          short_term_parking: string
          type_of_parking_system: string
        }
        Insert: {
          address: string
          car_park_basement: string
          car_park_decks: number
          car_park_no: string
          car_park_type: string
          free_parking: string
          gantry_height: number
          id?: number
          latitude: number
          longitude: number
          night_parking: string
          short_term_parking: string
          type_of_parking_system: string
        }
        Update: {
          address?: string
          car_park_basement?: string
          car_park_decks?: number
          car_park_no?: string
          car_park_type?: string
          free_parking?: string
          gantry_height?: number
          id?: number
          latitude?: number
          longitude?: number
          night_parking?: string
          short_term_parking?: string
          type_of_parking_system?: string
        }
        Relationships: []
      }
      childcarecentres: {
        Row: {
          addresspostalcode: number
          addressstreetname: string
          fmel_upd_d: string
          id: number
          inc_crc: string
          latitude: number
          longitude: number
          name: string
        }
        Insert: {
          addresspostalcode: number
          addressstreetname: string
          fmel_upd_d: string
          id?: number
          inc_crc: string
          latitude: number
          longitude: number
          name: string
        }
        Update: {
          addresspostalcode?: number
          addressstreetname?: string
          fmel_upd_d?: string
          id?: number
          inc_crc?: string
          latitude?: number
          longitude?: number
          name?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          email: string
          id: number
          user_id: string
        }
        Insert: {
          email: string
          id?: never
          user_id: string
        }
        Update: {
          email?: string
          id?: never
          user_id?: string
        }
        Relationships: []
      }
      profiles_savedlistings: {
        Row: {
          id: number
          profile_id: number
          property_id: number
        }
        Insert: {
          id?: number
          profile_id: number
          property_id: number
        }
        Update: {
          id?: number
          profile_id?: number
          property_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "profiles_savedlistings_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_savedlistings_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      properties: {
        Row: {
          address: string | null
          agent: string | null
          id: number
          latitude: number
          link: string
          longitude: number
          price: number
          property_type: string | null
          title: string
        }
        Insert: {
          address?: string | null
          agent?: string | null
          id?: number
          latitude: number
          link: string
          longitude: number
          price: number
          property_type?: string | null
          title: string
        }
        Update: {
          address?: string | null
          agent?: string | null
          id?: number
          latitude?: number
          link?: string
          longitude?: number
          price?: number
          property_type?: string | null
          title?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      delete_saved_listing: {
        Args: {
          p_property_id: number
        }
        Returns: boolean
      }
      get_user_saved_listings: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: number
          price: number
          address: string
          title: string
          property_type: string
          agent: string
          link: string
          latitude: number
          longitude: number
        }[]
      }
      insert_saved_listing: {
        Args: {
          p_property_id: number
        }
        Returns: {
          id: number
          price: number
          address: string
          title: string
          property_type: string
          agent: string
          link: string
          latitude: number
          longitude: number
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof PublicSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
    ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never
