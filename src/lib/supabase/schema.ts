export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: {
          extensions?: Json;
          operationName?: string;
          query?: string;
          variables?: Json;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      booking_links: {
        Row: {
          created_at: string;
          id: string;
          is_available: boolean;
          updated_at: string;
          url: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          is_available?: boolean;
          updated_at?: string;
          url: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          is_available?: boolean;
          updated_at?: string;
          url?: string;
        };
        Relationships: [];
      };
      challenges: {
        Row: {
          bonus_points: number;
          challenge_code: string;
          created_at: string;
          default_locked: boolean;
          description: string;
          end_at: string | null;
          id: string;
          illustration_path: string | null;
          is_available: boolean;
          start_at: string | null;
          total_tasks: number;
          type: Database["public"]["Enums"]["challenge_type"];
          updated_at: string;
        };
        Insert: {
          bonus_points: number;
          challenge_code: string;
          created_at?: string;
          default_locked?: boolean;
          description: string;
          end_at?: string | null;
          id?: string;
          illustration_path?: string | null;
          is_available?: boolean;
          start_at?: string | null;
          total_tasks: number;
          type: Database["public"]["Enums"]["challenge_type"];
          updated_at?: string;
        };
        Update: {
          bonus_points?: number;
          challenge_code?: string;
          created_at?: string;
          default_locked?: boolean;
          description?: string;
          end_at?: string | null;
          id?: string;
          illustration_path?: string | null;
          is_available?: boolean;
          start_at?: string | null;
          total_tasks?: number;
          type?: Database["public"]["Enums"]["challenge_type"];
          updated_at?: string;
        };
        Relationships: [];
      };
      drawing_modules: {
        Row: {
          created_at: string;
          drawing_tutorial_id: string;
          id: string;
          illustration_path: string;
          name: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          drawing_tutorial_id: string;
          id?: string;
          illustration_path: string;
          name: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          drawing_tutorial_id?: string;
          id?: string;
          illustration_path?: string;
          name?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "drawing_modules_drawing_tutorial_id_fkey";
            columns: ["drawing_tutorial_id"];
            isOneToOne: false;
            referencedRelation: "drawing_tutorials";
            referencedColumns: ["id"];
          }
        ];
      };
      drawing_tutorials: {
        Row: {
          created_at: string;
          id: string;
          illustration_path: string;
          name: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          illustration_path: string;
          name: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          illustration_path?: string;
          name?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      game_levels: {
        Row: {
          background_image_path: string;
          created_at: string;
          game_id: string;
          id: string;
          level_number: number;
          mode: Database["public"]["Enums"]["game_mode"];
          observation_instructions: string;
          points: number;
          selection_instructions: string;
          updated_at: string;
        };
        Insert: {
          background_image_path: string;
          created_at?: string;
          game_id: string;
          id?: string;
          level_number: number;
          mode: Database["public"]["Enums"]["game_mode"];
          observation_instructions: string;
          points?: number;
          selection_instructions: string;
          updated_at?: string;
        };
        Update: {
          background_image_path?: string;
          created_at?: string;
          game_id?: string;
          id?: string;
          level_number?: number;
          mode?: Database["public"]["Enums"]["game_mode"];
          observation_instructions?: string;
          points?: number;
          selection_instructions?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "game_levels_game_id_fkey";
            columns: ["game_id"];
            isOneToOne: false;
            referencedRelation: "games";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "game_levels_game_id_fkey";
            columns: ["game_id"];
            isOneToOne: false;
            referencedRelation: "games_with_levels_count";
            referencedColumns: ["id"];
          }
        ];
      };
      game_objects: {
        Row: {
          config: Json;
          created_at: string;
          game_level_id: string;
          id: string;
          updated_at: string;
        };
        Insert: {
          config: Json;
          created_at?: string;
          game_level_id: string;
          id?: string;
          updated_at?: string;
        };
        Update: {
          config?: Json;
          created_at?: string;
          game_level_id?: string;
          id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "game_objects_game_level_id_fkey";
            columns: ["game_level_id"];
            isOneToOne: false;
            referencedRelation: "game_levels";
            referencedColumns: ["id"];
          }
        ];
      };
      games: {
        Row: {
          created_at: string;
          id: string;
          name: string;
          points: number;
          slug: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          name: string;
          points?: number;
          slug: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          name?: string;
          points?: number;
          slug?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      investigation_piece_posts: {
        Row: {
          created_at: string;
          id: string;
          investigation_piece_id: string;
          post_id: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          investigation_piece_id: string;
          post_id: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          investigation_piece_id?: string;
          post_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "investigation_piece_posts_investigation_piece_id_fkey";
            columns: ["investigation_piece_id"];
            isOneToOne: false;
            referencedRelation: "investigation_pieces";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "investigation_piece_posts_post_id_fkey";
            columns: ["post_id"];
            isOneToOne: false;
            referencedRelation: "posts";
            referencedColumns: ["id"];
          }
        ];
      };
      investigation_pieces: {
        Row: {
          created_at: string;
          drawing_number_to_unlock: number;
          id: string;
          image_path: string;
          investigation_id: string;
          piece_number: number;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          drawing_number_to_unlock: number;
          id?: string;
          image_path: string;
          investigation_id: string;
          piece_number: number;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          drawing_number_to_unlock?: number;
          id?: string;
          image_path?: string;
          investigation_id?: string;
          piece_number?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "investigation_pieces_investigation_id_fkey";
            columns: ["investigation_id"];
            isOneToOne: false;
            referencedRelation: "investigations";
            referencedColumns: ["id"];
          }
        ];
      };
      investigations: {
        Row: {
          created_at: string;
          id: string;
          image_path: string;
          solution_video_url: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          image_path: string;
          solution_video_url: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          image_path?: string;
          solution_video_url?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      lesson_activities: {
        Row: {
          activity_order: number;
          content: Json;
          coordinates: Json | null;
          created_at: string;
          id: string;
          lesson_id: string;
          type: Database["public"]["Enums"]["lesson_activity_type"];
          updated_at: string;
        };
        Insert: {
          activity_order: number;
          content: Json;
          coordinates?: Json | null;
          created_at?: string;
          id?: string;
          lesson_id: string;
          type: Database["public"]["Enums"]["lesson_activity_type"];
          updated_at?: string;
        };
        Update: {
          activity_order?: number;
          content?: Json;
          coordinates?: Json | null;
          created_at?: string;
          id?: string;
          lesson_id?: string;
          type?: Database["public"]["Enums"]["lesson_activity_type"];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "lesson_activities_lesson_id_fkey";
            columns: ["lesson_id"];
            isOneToOne: false;
            referencedRelation: "lessons";
            referencedColumns: ["id"];
          }
        ];
      };
      lessons: {
        Row: {
          created_at: string;
          id: string;
          illustration_path: string;
          points: number;
          title: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          illustration_path: string;
          points?: number;
          title: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          illustration_path?: string;
          points?: number;
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      levels: {
        Row: {
          created_at: string;
          id: string;
          min_points_to_reach: number;
          name: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          min_points_to_reach: number;
          name: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          min_points_to_reach?: number;
          name?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      module_steps: {
        Row: {
          created_at: string;
          drawing_module_id: string;
          id: string;
          name: string;
          step_order: number;
          updated_at: string;
          video_url: string;
        };
        Insert: {
          created_at?: string;
          drawing_module_id: string;
          id?: string;
          name: string;
          step_order: number;
          updated_at?: string;
          video_url: string;
        };
        Update: {
          created_at?: string;
          drawing_module_id?: string;
          id?: string;
          name?: string;
          step_order?: number;
          updated_at?: string;
          video_url?: string;
        };
        Relationships: [
          {
            foreignKeyName: "module_steps_drawing_module_id_fkey";
            columns: ["drawing_module_id"];
            isOneToOne: false;
            referencedRelation: "drawing_modules";
            referencedColumns: ["id"];
          }
        ];
      };
      points_log: {
        Row: {
          created_at: string;
          id: string;
          points: number;
          profile_id: string;
          reason: string | null;
        };
        Insert: {
          created_at?: string;
          id?: string;
          points: number;
          profile_id: string;
          reason?: string | null;
        };
        Update: {
          created_at?: string;
          id?: string;
          points?: number;
          profile_id?: string;
          reason?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "points_log_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "points_log_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      posts: {
        Row: {
          created_at: string;
          drawing_path: string;
          id: string;
          is_public: boolean;
          profile_id: string;
          type: Database["public"]["Enums"]["post_type"];
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          drawing_path: string;
          id?: string;
          is_public?: boolean;
          profile_id: string;
          type: Database["public"]["Enums"]["post_type"];
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          drawing_path?: string;
          id?: string;
          is_public?: boolean;
          profile_id?: string;
          type?: Database["public"]["Enums"]["post_type"];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "posts_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "posts_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      profile_challenges: {
        Row: {
          challenge_id: string;
          completed_tasks: number;
          completion_date: string | null;
          created_at: string;
          id: string;
          is_completed: boolean;
          is_locked: boolean;
          post_id: string | null;
          profile_id: string;
          updated_at: string;
        };
        Insert: {
          challenge_id: string;
          completed_tasks?: number;
          completion_date?: string | null;
          created_at?: string;
          id?: string;
          is_completed?: boolean;
          is_locked?: boolean;
          post_id?: string | null;
          profile_id: string;
          updated_at?: string;
        };
        Update: {
          challenge_id?: string;
          completed_tasks?: number;
          completion_date?: string | null;
          created_at?: string;
          id?: string;
          is_completed?: boolean;
          is_locked?: boolean;
          post_id?: string | null;
          profile_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profile_challenges_challenge_id_fkey";
            columns: ["challenge_id"];
            isOneToOne: false;
            referencedRelation: "challenges";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_challenges_post_id_fkey";
            columns: ["post_id"];
            isOneToOne: false;
            referencedRelation: "posts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_challenges_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_challenges_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      profile_drawing_modules: {
        Row: {
          completed_steps: number;
          created_at: string;
          drawing_module_id: string;
          id: string;
          profile_id: string;
          total_steps: number;
          updated_at: string;
        };
        Insert: {
          completed_steps?: number;
          created_at?: string;
          drawing_module_id: string;
          id?: string;
          profile_id: string;
          total_steps?: number;
          updated_at?: string;
        };
        Update: {
          completed_steps?: number;
          created_at?: string;
          drawing_module_id?: string;
          id?: string;
          profile_id?: string;
          total_steps?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profile_drawing_modules_drawing_module_id_fkey";
            columns: ["drawing_module_id"];
            isOneToOne: false;
            referencedRelation: "drawing_modules";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_drawing_modules_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_drawing_modules_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      profile_drawing_tutorials: {
        Row: {
          completed_modules: number;
          created_at: string;
          drawing_tutorial_id: string;
          id: string;
          profile_id: string;
          total_modules: number;
          updated_at: string;
        };
        Insert: {
          completed_modules?: number;
          created_at?: string;
          drawing_tutorial_id: string;
          id?: string;
          profile_id: string;
          total_modules?: number;
          updated_at?: string;
        };
        Update: {
          completed_modules?: number;
          created_at?: string;
          drawing_tutorial_id?: string;
          id?: string;
          profile_id?: string;
          total_modules?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profile_drawing_tutorials_drawing_tutorial_id_fkey";
            columns: ["drawing_tutorial_id"];
            isOneToOne: false;
            referencedRelation: "drawing_tutorials";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_drawing_tutorials_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_drawing_tutorials_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      profile_game_levels: {
        Row: {
          attempts: number;
          completed_at: string | null;
          created_at: string;
          duration_seconds: number;
          game_level_id: string;
          id: string;
          is_completed: boolean;
          precision_percentage: number;
          profile_id: string;
          updated_at: string;
        };
        Insert: {
          attempts?: number;
          completed_at?: string | null;
          created_at?: string;
          duration_seconds?: number;
          game_level_id: string;
          id?: string;
          is_completed?: boolean;
          precision_percentage?: number;
          profile_id: string;
          updated_at?: string;
        };
        Update: {
          attempts?: number;
          completed_at?: string | null;
          created_at?: string;
          duration_seconds?: number;
          game_level_id?: string;
          id?: string;
          is_completed?: boolean;
          precision_percentage?: number;
          profile_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profile_game_levels_game_level_id_fkey";
            columns: ["game_level_id"];
            isOneToOne: false;
            referencedRelation: "game_levels";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_game_levels_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_game_levels_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      profile_games: {
        Row: {
          completed_levels: number;
          created_at: string;
          game_id: string;
          id: string;
          profile_id: string;
          total_levels: number;
          updated_at: string;
        };
        Insert: {
          completed_levels?: number;
          created_at?: string;
          game_id: string;
          id?: string;
          profile_id: string;
          total_levels?: number;
          updated_at?: string;
        };
        Update: {
          completed_levels?: number;
          created_at?: string;
          game_id?: string;
          id?: string;
          profile_id?: string;
          total_levels?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profile_games_game_id_fkey";
            columns: ["game_id"];
            isOneToOne: false;
            referencedRelation: "games";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_games_game_id_fkey";
            columns: ["game_id"];
            isOneToOne: false;
            referencedRelation: "games_with_levels_count";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_games_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_games_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      profile_lesson_activities: {
        Row: {
          attempts: number;
          completed_at: string | null;
          created_at: string;
          id: string;
          is_completed: boolean;
          lesson_activity_id: string;
          precision_percentage: number;
          profile_id: string;
          updated_at: string;
        };
        Insert: {
          attempts?: number;
          completed_at?: string | null;
          created_at?: string;
          id?: string;
          is_completed?: boolean;
          lesson_activity_id: string;
          precision_percentage?: number;
          profile_id: string;
          updated_at?: string;
        };
        Update: {
          attempts?: number;
          completed_at?: string | null;
          created_at?: string;
          id?: string;
          is_completed?: boolean;
          lesson_activity_id?: string;
          precision_percentage?: number;
          profile_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profile_lesson_activities_lesson_activity_id_fkey";
            columns: ["lesson_activity_id"];
            isOneToOne: false;
            referencedRelation: "lesson_activities";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_lesson_activities_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_lesson_activities_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      profile_lessons: {
        Row: {
          completed_activities: number;
          created_at: string;
          id: string;
          lesson_id: string;
          precision_percentage: number;
          profile_id: string;
          total_activities: number;
          updated_at: string;
        };
        Insert: {
          completed_activities?: number;
          created_at?: string;
          id?: string;
          lesson_id: string;
          precision_percentage?: number;
          profile_id: string;
          total_activities?: number;
          updated_at?: string;
        };
        Update: {
          completed_activities?: number;
          created_at?: string;
          id?: string;
          lesson_id?: string;
          precision_percentage?: number;
          profile_id?: string;
          total_activities?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profile_lessons_lesson_id_fkey";
            columns: ["lesson_id"];
            isOneToOne: false;
            referencedRelation: "lessons";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_lessons_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_lessons_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      profile_module_steps: {
        Row: {
          completed_at: string | null;
          created_at: string;
          id: string;
          is_completed: boolean;
          module_step_id: string;
          profile_id: string;
          updated_at: string;
        };
        Insert: {
          completed_at?: string | null;
          created_at?: string;
          id?: string;
          is_completed?: boolean;
          module_step_id: string;
          profile_id: string;
          updated_at?: string;
        };
        Update: {
          completed_at?: string | null;
          created_at?: string;
          id?: string;
          is_completed?: boolean;
          module_step_id?: string;
          profile_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profile_module_steps_module_step_id_fkey";
            columns: ["module_step_id"];
            isOneToOne: false;
            referencedRelation: "module_steps";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_module_steps_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_module_steps_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      profile_unlocked_pieces: {
        Row: {
          id: string;
          investigation_piece_id: string;
          profile_id: string;
          unlocked_at: string;
        };
        Insert: {
          id?: string;
          investigation_piece_id: string;
          profile_id: string;
          unlocked_at?: string;
        };
        Update: {
          id?: string;
          investigation_piece_id?: string;
          profile_id?: string;
          unlocked_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profile_unlocked_pieces_investigation_piece_id_fkey";
            columns: ["investigation_piece_id"];
            isOneToOne: false;
            referencedRelation: "investigation_pieces";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_unlocked_pieces_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_unlocked_pieces_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      profile_visits: {
        Row: {
          created_at: string;
          id: string;
          updated_at: string;
          visited_at: string;
          visited_profile_id: string;
          visitor_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          updated_at?: string;
          visited_at?: string;
          visited_profile_id: string;
          visitor_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          updated_at?: string;
          visited_at?: string;
          visited_profile_id?: string;
          visitor_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profile_visits_visited_profile_id_fkey";
            columns: ["visited_profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_visits_visited_profile_id_fkey";
            columns: ["visited_profile_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_visits_visitor_id_fkey";
            columns: ["visitor_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profile_visits_visitor_id_fkey";
            columns: ["visitor_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      profiles: {
        Row: {
          avatar_path: string | null;
          created_at: string;
          email: string;
          first_name: string | null;
          id: string;
          last_name: string | null;
          level_id: string;
          pin: string | null;
          points: number;
          role: Database["public"]["Enums"]["profile_role"];
          share_posts: boolean;
          stripe_customer_id: string | null;
          updated_at: string;
          username: string | null;
        };
        Insert: {
          avatar_path?: string | null;
          created_at?: string;
          email: string;
          first_name?: string | null;
          id: string;
          last_name?: string | null;
          level_id: string;
          pin?: string | null;
          points?: number;
          role?: Database["public"]["Enums"]["profile_role"];
          share_posts?: boolean;
          stripe_customer_id?: string | null;
          updated_at?: string;
          username?: string | null;
        };
        Update: {
          avatar_path?: string | null;
          created_at?: string;
          email?: string;
          first_name?: string | null;
          id?: string;
          last_name?: string | null;
          level_id?: string;
          pin?: string | null;
          points?: number;
          role?: Database["public"]["Enums"]["profile_role"];
          share_posts?: boolean;
          stripe_customer_id?: string | null;
          updated_at?: string;
          username?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_level_id_fkey";
            columns: ["level_id"];
            isOneToOne: false;
            referencedRelation: "levels";
            referencedColumns: ["id"];
          }
        ];
      };
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean;
          canceled_at: string | null;
          created_at: string;
          current_period_end: string;
          current_period_start: string;
          id: string;
          profile_id: string;
          status: Database["public"]["Enums"]["subscription_status"];
          stripe_price_id: string | null;
          stripe_product_id: string | null;
          stripe_subscription_id: string;
          trial_end: string | null;
          trial_start: string | null;
          updated_at: string;
        };
        Insert: {
          cancel_at_period_end?: boolean;
          canceled_at?: string | null;
          created_at?: string;
          current_period_end: string;
          current_period_start: string;
          id?: string;
          profile_id: string;
          status?: Database["public"]["Enums"]["subscription_status"];
          stripe_price_id?: string | null;
          stripe_product_id?: string | null;
          stripe_subscription_id: string;
          trial_end?: string | null;
          trial_start?: string | null;
          updated_at?: string;
        };
        Update: {
          cancel_at_period_end?: boolean;
          canceled_at?: string | null;
          created_at?: string;
          current_period_end?: string;
          current_period_start?: string;
          id?: string;
          profile_id?: string;
          status?: Database["public"]["Enums"]["subscription_status"];
          stripe_price_id?: string | null;
          stripe_product_id?: string | null;
          stripe_subscription_id?: string;
          trial_end?: string | null;
          trial_start?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "subscriptions_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "subscriptions_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: {
      games_with_levels_count: {
        Row: {
          created_at: string | null;
          id: string | null;
          name: string | null;
          points: number | null;
          slug: string | null;
          total_levels: number | null;
          updated_at: string | null;
        };
        Relationships: [];
      };
      public_profiles: {
        Row: {
          avatar_path: string | null;
          id: string | null;
          level_id: string | null;
          level_name: string | null;
          points: number | null;
          username: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_level_id_fkey";
            columns: ["level_id"];
            isOneToOne: false;
            referencedRelation: "levels";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Functions: {
      get_drawing_tutorials_with_user_progression: {
        Args: { p_profile_id: string };
        Returns: {
          completed_modules: number;
          created_at: string;
          id: string;
          illustration_path: string;
          name: string;
          profile_drawing_tutorial_created_at: string;
          profile_drawing_tutorial_id: string;
          profile_drawing_tutorial_updated_at: string;
          profile_id: string;
          total_modules: number;
          updated_at: string;
        }[];
      };
      get_games_with_user_relationships: {
        Args: { p_profile_id: string };
        Returns: {
          completed_levels: number;
          created_at: string;
          id: string;
          name: string;
          points: number;
          profile_game_created_at: string;
          profile_game_id: string;
          profile_game_updated_at: string;
          profile_id: string;
          profile_total_levels: number;
          slug: string;
          total_levels: number;
          updated_at: string;
        }[];
      };
      is_username_available: { Args: { p_username: string }; Returns: boolean };
    };
    Enums: {
      challenge_type: "monthly" | "default";
      game_mode:
        | "orientation_select_options"
        | "orientation_drag_and_drop"
        | "orientation_place_points_to_create_lines"
        | "proportion_1_drag_horizontal_lines"
        | "proportion_1_correct_order_based_on_height"
        | "proportion_1_select_double_height_modal"
        | "proportion_1_select_objects_with_double_height"
        | "proportion_2_select_lines_same_height"
        | "proportion_2_select_objects_same_size_as_modal"
        | "proportion_2_stretch_out_lines_to_match_modal"
        | "line_art_connect_points"
        | "line_art_connect_points_beside"
        | "simple_shape_place_objects"
        | "simple_shape_select_objects_beside"
        | "shadow_select_most_darkest_area"
        | "shadow_order_color_shade"
        | "shadow_select_most_darkest_area_multiple"
        | "exercise_drag_form_and_associate_with_modal";
      lesson_activity_type: "lecture" | "exercise" | "quiz";
      post_type:
        | "personnal"
        | "challenge"
        | "drawing_tutorial"
        | "investigation";
      profile_role: "user" | "admin";
      subscription_status:
        | "active"
        | "canceled"
        | "past_due"
        | "trialing"
        | "incomplete"
        | "incomplete_expired"
        | "unpaid"
        | "paused";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
      DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] &
      DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R;
    }
    ? R
    : never
  : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I;
    }
    ? I
    : never
  : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U;
    }
    ? U
    : never
  : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never;

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      challenge_type: ["monthly", "default"],
      game_mode: [
        "orientation_select_options",
        "orientation_drag_and_drop",
        "orientation_place_points_to_create_lines",
        "proportion_1_drag_horizontal_lines",
        "proportion_1_correct_order_based_on_height",
        "proportion_1_select_double_height_modal",
        "proportion_1_select_objects_with_double_height",
        "proportion_2_select_lines_same_height",
        "proportion_2_select_objects_same_size_as_modal",
        "proportion_2_stretch_out_lines_to_match_modal",
        "line_art_connect_points",
        "line_art_connect_points_beside",
        "simple_shape_place_objects",
        "simple_shape_select_objects_beside",
        "shadow_select_most_darkest_area",
        "shadow_order_color_shade",
        "shadow_select_most_darkest_area_multiple",
        "exercise_drag_form_and_associate_with_modal",
      ],
      lesson_activity_type: ["lecture", "exercise", "quiz"],
      post_type: [
        "personnal",
        "challenge",
        "drawing_tutorial",
        "investigation",
      ],
      profile_role: ["user", "admin"],
      subscription_status: [
        "active",
        "canceled",
        "past_due",
        "trialing",
        "incomplete",
        "incomplete_expired",
        "unpaid",
        "paused",
      ],
    },
  },
} as const;
