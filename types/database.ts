export type Plan = 'free' | 'basic' | 'premium';

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          plan: Plan;
          created_at: string;
        };
        Insert: {
          id: string;
          email: string;
          name: string;
          plan?: Plan;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string;
          plan?: Plan;
          created_at?: string;
        };
        Relationships: [];
      };
      payments: {
        Row: {
          id: string;
          user_id: string;
          plan: Plan;
          card_last4: string;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          plan: Plan;
          card_last4: string;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          plan?: Plan;
          card_last4?: string;
          status?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      blogs: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          content: string;
          excerpt: string | null;
          cover_image: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          content: string;
          excerpt?: string | null;
          cover_image?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          content?: string;
          excerpt?: string | null;
          cover_image?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type UserRow = Database['public']['Tables']['users']['Row'];
export type PaymentRow = Database['public']['Tables']['payments']['Row'];
export type BlogRow = Database['public']['Tables']['blogs']['Row'];
