export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: { PostgrestVersion: "17.2" }
  public: {
    Tables: {
      racing_attempts: {
        Row: {
          id: string
          player_id: string
          current_round: number
          correct_count: number
          boost: number
          question: Json
          status: string
          created_at: string
          updated_at: string
          completed_at: string | null
          question_started_at: string
          room_id: string | null
          attempt_type: string
          grid_position: number | null
          elapsed_ms: number | null
        }
        Insert: {
          id?: string
          player_id: string
          current_round?: number
          correct_count?: number
          boost?: number
          question: Json
          status?: string
          created_at?: string
          updated_at?: string
          completed_at?: string | null
          question_started_at?: string
          room_id?: string | null
          attempt_type?: string
          grid_position?: number | null
          elapsed_ms?: number | null
        }
        Update: {
          id?: string
          player_id?: string
          current_round?: number
          correct_count?: number
          boost?: number
          question?: Json
          status?: string
          created_at?: string
          updated_at?: string
          completed_at?: string | null
          question_started_at?: string
          room_id?: string | null
          attempt_type?: string
          grid_position?: number | null
          elapsed_ms?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "racing_attempts_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "racing_attempts_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "racing_rooms"
            referencedColumns: ["id"]
          }
        ]
      }
      racing_rooms: {
        Row: { id: string; room_code: string; host_player_id: string; grade: number; max_players: number; status: string; created_at: string; updated_at: string; expires_at: string; started_at: string | null }
        Insert: { id?: string; room_code: string; host_player_id: string; grade?: number; max_players?: number; status?: string; created_at?: string; updated_at?: string; expires_at?: string; started_at?: string | null }
        Update: { id?: string; room_code?: string; host_player_id?: string; grade?: number; max_players?: number; status?: string; created_at?: string; updated_at?: string; expires_at?: string; started_at?: string | null }
        Relationships: [{ foreignKeyName: "racing_rooms_host_player_id_fkey"; columns: ["host_player_id"]; isOneToOne: false; referencedRelation: "game_profiles"; referencedColumns: ["id"] }]
      }
      racing_room_players: {
        Row: { room_id: string; player_id: string; is_ready: boolean; joined_at: string }
        Insert: { room_id: string; player_id: string; is_ready?: boolean; joined_at?: string }
        Update: { room_id?: string; player_id?: string; is_ready?: boolean; joined_at?: string }
        Relationships: [
          { foreignKeyName: "racing_room_players_room_id_fkey"; columns: ["room_id"]; isOneToOne: false; referencedRelation: "racing_rooms"; referencedColumns: ["id"] },
          { foreignKeyName: "racing_room_players_player_id_fkey"; columns: ["player_id"]; isOneToOne: false; referencedRelation: "game_profiles"; referencedColumns: ["id"] }
        ]
      }
      game_profiles: {
        Row: {
          id: string
          username: string
          display_name: string
          avatar_key: string
          avatar_config: Json
          role: string
          class_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          username: string
          display_name: string
          avatar_key?: string
          avatar_config?: Json
          role?: string
          class_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          username?: string
          display_name?: string
          avatar_key?: string
          avatar_config?: Json
          role?: string
          class_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_profiles_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "game_classes"
            referencedColumns: ["id"]
          }
        ]
      }
      game_classes: {
        Row: { id: string; school_name: string; name: string; created_at: string }
        Insert: { id?: string; school_name?: string; name: string; created_at?: string }
        Update: { id?: string; school_name?: string; name?: string; created_at?: string }
        Relationships: []
      }
      player_point_events: {
        Row: {
          id: string
          player_id: string
          points_delta: number
          activity_type: string
          reason: string
          reference_key: string | null
          created_at: string
        }
        Insert: {
          id?: string
          player_id: string
          points_delta: number
          activity_type: string
          reason: string
          reference_key?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          player_id?: string
          points_delta?: number
          activity_type?: string
          reason?: string
          reference_key?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "player_point_events_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "game_profiles"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: { [_ in never]: never }
    Functions: { [_ in never]: never }
    Enums: { [_ in never]: never }
    CompositeTypes: { [_ in never]: never }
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
