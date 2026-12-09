export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      hearts: {
        Row: {
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
        }
        Update: {
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      product_challenge_ai_state: {
        Row: {
          id: string
          message: string
          status: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id: string
          message: string
          status: number
          updated_at?: string
        }
        Update: {
          id?: string
          message?: string
          status?: number
          updated_at?: string
        }
        Relationships: []
      }
      product_challenge_limits: {
        Row: {
          last_called_at: string
          request_key: string
        }
        ComputedFields: never
        Insert: {
          last_called_at?: string
          request_key: string
        }
        Update: {
          last_called_at?: string
          request_key?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          ip: string
          last_called_at: string
        }
        ComputedFields: never
        Insert: {
          ip: string
          last_called_at?: string
        }
        Update: {
          ip?: string
          last_called_at?: string
        }
        Relationships: []
      }
      visitor_limits: {
        Row: {
          key: string
          last_called_at: string
        }
        ComputedFields: never
        Insert: {
          key: string
          last_called_at?: string
        }
        Update: {
          key?: string
          last_called_at?: string
        }
        Relationships: []
      }
      visitor_moderation: {
        Row: {
          created_at: string
          post_id: string
          resolved_at: string | null
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          post_id: string
          resolved_at?: string | null
          token?: string
        }
        Update: {
          created_at?: string
          post_id?: string
          resolved_at?: string | null
          token?: string
        }
        Relationships: []
      }
      visitor_posts: {
        Row: {
          created_at: string
          delete_token_hash: string | null
          display_name: string
          hidden: boolean
          id: string
          kind: string
          message: string
          photo_path: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delete_token_hash?: string | null
          display_name: string
          hidden?: boolean
          id?: string
          kind?: string
          message?: string
          photo_path?: string | null
        }
        Update: {
          created_at?: string
          delete_token_hash?: string | null
          display_name?: string
          hidden?: boolean
          id?: string
          kind?: string
          message?: string
          photo_path?: string | null
        }
        Relationships: []
      }
      visitor_reports: {
        Row: {
          created_at: string
          id: string
          post_id: string
          reason: string
          reporter_hash: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          reason: string
          reporter_hash?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          reason?: string
          reporter_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "visitor_reports_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "visitor_posts"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_product_challenge: {
        Args: { request_key: string }
        Returns: boolean
      }
      claim_visitor_request: { Args: { request_key: string }; Returns: boolean }
      record_visitor_report: {
        Args: {
          _post_id: string
          _reason: string
          _reporter_hash: string
          _threshold?: number
        }
        Returns: string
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

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
