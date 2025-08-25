import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase environment variables");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          password_hash: string;
          first_name: string;
          last_name: string;
          company: string | null;
          role: "admin" | "editor";
          status: "active" | "inactive";
          last_login: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          password_hash: string;
          first_name: string;
          last_name: string;
          company?: string | null;
          role?: "admin" | "editor";
          status?: "active" | "inactive";
          last_login?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          password_hash?: string;
          first_name?: string;
          last_name?: string;
          company?: string | null;
          role?: "admin" | "editor";
          status?: "active" | "inactive";
          last_login?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      audios: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          file_url: string;
          duration: number;
          language: "ko" | "en" | "ja";
          tags: string[] | null;
          owner_id: string;
          status: "uploaded" | "processed" | "error";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          file_url: string;
          duration: number;
          language?: "ko" | "en" | "ja";
          tags?: string[] | null;
          owner_id: string;
          status?: "uploaded" | "processed" | "error";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          file_url?: string;
          duration?: number;
          language?: "ko" | "en" | "ja";
          tags?: string[] | null;
          owner_id?: string;
          status?: "uploaded" | "processed" | "error";
          created_at?: string;
          updated_at?: string;
        };
      };
      highlights: {
        Row: {
          id: string;
          audio_id: string;
          start_time: number;
          end_time: number;
          transcript: string;
          summary: string | null;
          status: "auto_generated" | "edited";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          audio_id: string;
          start_time: number;
          end_time: number;
          transcript: string;
          summary?: string | null;
          status?: "auto_generated" | "edited";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          audio_id?: string;
          start_time?: number;
          end_time?: number;
          transcript?: string;
          summary?: string | null;
          status?: "auto_generated" | "edited";
          created_at?: string;
          updated_at?: string;
        };
      };
      images: {
        Row: {
          id: string;
          highlight_id: string;
          image_url: string;
          prompt: string | null;
          model_used: "dalle" | "sd15" | "gemini" | "custom" | null;
          status: "generated" | "uploaded" | "failed";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          highlight_id: string;
          image_url: string;
          prompt?: string | null;
          model_used?: "dalle" | "sd15" | "gemini" | "custom" | null;
          status?: "generated" | "uploaded" | "failed";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          highlight_id?: string;
          image_url?: string;
          prompt?: string | null;
          model_used?: "dalle" | "sd15" | "gemini" | "custom" | null;
          status?: "generated" | "uploaded" | "failed";
          created_at?: string;
          updated_at?: string;
        };
      };
      videos: {
        Row: {
          id: string;
          audio_id: string;
          highlight_id: string | null;
          thumbnail_url: string | null;
          video_url: string;
          aspect_ratio: "9:16" | "16:9" | "1:1";
          caption_style: {
            font: string;
            color: string;
            position: string;
            size: number;
          } | null;
          status: "rendering" | "completed" | "failed";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          audio_id: string;
          highlight_id?: string | null;
          thumbnail_url?: string | null;
          video_url: string;
          aspect_ratio?: "9:16" | "16:9" | "1:1";
          caption_style?: {
            font: string;
            color: string;
            position: string;
            size: number;
          } | null;
          status?: "rendering" | "completed" | "failed";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          audio_id?: string;
          highlight_id?: string | null;
          thumbnail_url?: string | null;
          video_url?: string;
          aspect_ratio?: "9:16" | "16:9" | "1:1";
          caption_style?: {
            font: string;
            color: string;
            position: string;
            size: number;
          } | null;
          status?: "rendering" | "completed" | "failed";
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};
