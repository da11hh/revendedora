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
      analytics_events: {
        Row: {
          company_id: string
          created_at: string | null
          event_data: Json | null
          event_type: string
          id: string
          ip_address: string | null
          reseller_id: string | null
          user_agent: string | null
        }
        Insert: {
          company_id: string
          created_at?: string | null
          event_data?: Json | null
          event_type: string
          id?: string
          ip_address?: string | null
          reseller_id?: string | null
          user_agent?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string | null
          event_data?: Json | null
          event_type?: string
          id?: string
          ip_address?: string | null
          reseller_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analytics_events_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "analytics_events_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_splits: {
        Row: {
          amount: number
          created_at: string | null
          id: string
          level: number
          order_id: string
          paid_at: string | null
          percentage: number
          released_at: string | null
          reseller_id: string
          status: Database["public"]["Enums"]["commission_split_status"] | null
        }
        Insert: {
          amount: number
          created_at?: string | null
          id?: string
          level: number
          order_id: string
          paid_at?: string | null
          percentage: number
          released_at?: string | null
          reseller_id: string
          status?: Database["public"]["Enums"]["commission_split_status"] | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          id?: string
          level?: number
          order_id?: string
          paid_at?: string | null
          percentage?: number
          released_at?: string | null
          reseller_id?: string
          status?: Database["public"]["Enums"]["commission_split_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "commission_splits_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_splits_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      companies: {
        Row: {
          cnpj: string | null
          commission_settings: Json | null
          company_name: string
          created_at: string | null
          gateway_credentials: Json | null
          id: string
          is_active: boolean | null
          logo_url: string | null
          minimum_withdrawal: number | null
          payment_gateway: string | null
          plan_type: Database["public"]["Enums"]["plan_type"] | null
          primary_color: string | null
          secondary_color: string | null
          subdomain: string | null
          trading_name: string | null
          updated_at: string | null
          user_id: string
          withdrawal_fee_fixed: number | null
          withdrawal_fee_percentage: number | null
        }
        Insert: {
          cnpj?: string | null
          commission_settings?: Json | null
          company_name: string
          created_at?: string | null
          gateway_credentials?: Json | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          minimum_withdrawal?: number | null
          payment_gateway?: string | null
          plan_type?: Database["public"]["Enums"]["plan_type"] | null
          primary_color?: string | null
          secondary_color?: string | null
          subdomain?: string | null
          trading_name?: string | null
          updated_at?: string | null
          user_id: string
          withdrawal_fee_fixed?: number | null
          withdrawal_fee_percentage?: number | null
        }
        Update: {
          cnpj?: string | null
          commission_settings?: Json | null
          company_name?: string
          created_at?: string | null
          gateway_credentials?: Json | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          minimum_withdrawal?: number | null
          payment_gateway?: string | null
          plan_type?: Database["public"]["Enums"]["plan_type"] | null
          primary_color?: string | null
          secondary_color?: string | null
          subdomain?: string | null
          trading_name?: string | null
          updated_at?: string | null
          user_id?: string
          withdrawal_fee_fixed?: number | null
          withdrawal_fee_percentage?: number | null
        }
        Relationships: []
      }
      customers: {
        Row: {
          addresses: Json | null
          company_id: string
          cpf: string | null
          created_at: string | null
          email: string | null
          full_name: string
          id: string
          phone: string | null
          updated_at: string | null
        }
        Insert: {
          addresses?: Json | null
          company_id: string
          cpf?: string | null
          created_at?: string | null
          email?: string | null
          full_name: string
          id?: string
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          addresses?: Json | null
          company_id?: string
          cpf?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string
          id?: string
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customers_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string | null
          data: Json | null
          id: string
          message: string
          read_at: string | null
          title: string
          type: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          data?: Json | null
          id?: string
          message: string
          read_at?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          data?: Json | null
          id?: string
          message?: string
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          created_at: string | null
          id: string
          order_id: string
          product_id: string
          product_image: string | null
          product_name: string
          product_sku: string
          quantity: number
          total: number
          unit_price: number
        }
        Insert: {
          created_at?: string | null
          id?: string
          order_id: string
          product_id: string
          product_image?: string | null
          product_name: string
          product_sku: string
          quantity: number
          total: number
          unit_price: number
        }
        Update: {
          created_at?: string | null
          id?: string
          order_id?: string
          product_id?: string
          product_image?: string | null
          product_name?: string
          product_sku?: string
          quantity?: number
          total?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          commission_data: Json | null
          company_id: string
          created_at: string | null
          customer_id: string
          discount: number | null
          id: string
          ip_address: string | null
          order_number: string
          paid_at: string | null
          payment_gateway_id: string | null
          payment_method: string | null
          payment_status: Database["public"]["Enums"]["payment_status"] | null
          reseller_id: string
          shipping_address: Json | null
          shipping_cost: number | null
          status: Database["public"]["Enums"]["order_status"] | null
          subtotal: number
          total_amount: number
          tracking_code: string | null
          updated_at: string | null
          user_agent: string | null
        }
        Insert: {
          commission_data?: Json | null
          company_id: string
          created_at?: string | null
          customer_id: string
          discount?: number | null
          id?: string
          ip_address?: string | null
          order_number: string
          paid_at?: string | null
          payment_gateway_id?: string | null
          payment_method?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"] | null
          reseller_id: string
          shipping_address?: Json | null
          shipping_cost?: number | null
          status?: Database["public"]["Enums"]["order_status"] | null
          subtotal: number
          total_amount: number
          tracking_code?: string | null
          updated_at?: string | null
          user_agent?: string | null
        }
        Update: {
          commission_data?: Json | null
          company_id?: string
          created_at?: string | null
          customer_id?: string
          discount?: number | null
          id?: string
          ip_address?: string | null
          order_number?: string
          paid_at?: string | null
          payment_gateway_id?: string | null
          payment_method?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"] | null
          reseller_id?: string
          shipping_address?: Json | null
          shipping_cost?: number | null
          status?: Database["public"]["Enums"]["order_status"] | null
          subtotal?: number
          total_amount?: number
          tracking_code?: string | null
          updated_at?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_links: {
        Row: {
          company_id: string
          created_at: string | null
          current_uses: number | null
          custom_message: string | null
          discount_percentage: number | null
          expires_at: string | null
          id: string
          link_token: string
          max_uses: number | null
          metadata: Json | null
          products: Json
          reseller_id: string
          status: Database["public"]["Enums"]["payment_link_status"] | null
          total_amount: number
          updated_at: string | null
        }
        Insert: {
          company_id: string
          created_at?: string | null
          current_uses?: number | null
          custom_message?: string | null
          discount_percentage?: number | null
          expires_at?: string | null
          id?: string
          link_token: string
          max_uses?: number | null
          metadata?: Json | null
          products: Json
          reseller_id: string
          status?: Database["public"]["Enums"]["payment_link_status"] | null
          total_amount: number
          updated_at?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string | null
          current_uses?: number | null
          custom_message?: string | null
          discount_percentage?: number | null
          expires_at?: string | null
          id?: string
          link_token?: string
          max_uses?: number | null
          metadata?: Json | null
          products?: Json
          reseller_id?: string
          status?: Database["public"]["Enums"]["payment_link_status"] | null
          total_amount?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_links_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_links_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category_id: string | null
          company_id: string
          cost_price: number | null
          created_at: string | null
          description: string | null
          featured: boolean | null
          id: string
          images: Json | null
          is_active: boolean | null
          metadata: Json | null
          name: string
          price: number
          sku: string
          slug: string
          stock_quantity: number | null
          stock_type: Database["public"]["Enums"]["stock_type"] | null
          updated_at: string | null
        }
        Insert: {
          category_id?: string | null
          company_id: string
          cost_price?: number | null
          created_at?: string | null
          description?: string | null
          featured?: boolean | null
          id?: string
          images?: Json | null
          is_active?: boolean | null
          metadata?: Json | null
          name: string
          price: number
          sku: string
          slug: string
          stock_quantity?: number | null
          stock_type?: Database["public"]["Enums"]["stock_type"] | null
          updated_at?: string | null
        }
        Update: {
          category_id?: string | null
          company_id?: string
          cost_price?: number | null
          created_at?: string | null
          description?: string | null
          featured?: boolean | null
          id?: string
          images?: Json | null
          is_active?: boolean | null
          metadata?: Json | null
          name?: string
          price?: number
          sku?: string
          slug?: string
          stock_quantity?: number | null
          stock_type?: Database["public"]["Enums"]["stock_type"] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      resellers: {
        Row: {
          available_balance: number | null
          bank_account: Json | null
          commission_percentage: number | null
          company_id: string
          cpf_cnpj: string | null
          created_at: string | null
          email: string
          full_name: string
          id: string
          is_active: boolean | null
          level: number | null
          pending_balance: number | null
          phone: string | null
          sponsor_id: string | null
          store_slug: string | null
          store_url: string | null
          total_commissions: number | null
          total_sales: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          available_balance?: number | null
          bank_account?: Json | null
          commission_percentage?: number | null
          company_id: string
          cpf_cnpj?: string | null
          created_at?: string | null
          email: string
          full_name: string
          id?: string
          is_active?: boolean | null
          level?: number | null
          pending_balance?: number | null
          phone?: string | null
          sponsor_id?: string | null
          store_slug?: string | null
          store_url?: string | null
          total_commissions?: number | null
          total_sales?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          available_balance?: number | null
          bank_account?: Json | null
          commission_percentage?: number | null
          company_id?: string
          cpf_cnpj?: string | null
          created_at?: string | null
          email?: string
          full_name?: string
          id?: string
          is_active?: boolean | null
          level?: number | null
          pending_balance?: number | null
          phone?: string | null
          sponsor_id?: string | null
          store_slug?: string | null
          store_url?: string | null
          total_commissions?: number | null
          total_sales?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "resellers_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resellers_sponsor_id_fkey"
            columns: ["sponsor_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          amount: number
          company_id: string
          created_at: string | null
          description: string | null
          fee: number | null
          id: string
          metadata: Json | null
          net_amount: number
          order_id: string | null
          payment_gateway_transaction_id: string | null
          reseller_id: string | null
          type: Database["public"]["Enums"]["transaction_type"]
        }
        Insert: {
          amount: number
          company_id: string
          created_at?: string | null
          description?: string | null
          fee?: number | null
          id?: string
          metadata?: Json | null
          net_amount: number
          order_id?: string | null
          payment_gateway_transaction_id?: string | null
          reseller_id?: string | null
          type: Database["public"]["Enums"]["transaction_type"]
        }
        Update: {
          amount?: number
          company_id?: string
          created_at?: string | null
          description?: string | null
          fee?: number | null
          id?: string
          metadata?: Json | null
          net_amount?: number
          order_id?: string | null
          payment_gateway_transaction_id?: string | null
          reseller_id?: string | null
          type?: Database["public"]["Enums"]["transaction_type"]
        }
        Relationships: [
          {
            foreignKeyName: "transactions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      withdrawals: {
        Row: {
          amount: number
          bank_account: Json
          company_id: string
          created_at: string | null
          fee: number | null
          id: string
          net_amount: number
          payment_gateway_transaction_id: string | null
          processed_at: string | null
          rejected_reason: string | null
          requested_at: string | null
          reseller_id: string
          status: Database["public"]["Enums"]["commission_split_status"] | null
        }
        Insert: {
          amount: number
          bank_account: Json
          company_id: string
          created_at?: string | null
          fee?: number | null
          id?: string
          net_amount: number
          payment_gateway_transaction_id?: string | null
          processed_at?: string | null
          rejected_reason?: string | null
          requested_at?: string | null
          reseller_id: string
          status?: Database["public"]["Enums"]["commission_split_status"] | null
        }
        Update: {
          amount?: number
          bank_account?: Json
          company_id?: string
          created_at?: string | null
          fee?: number | null
          id?: string
          net_amount?: number
          payment_gateway_transaction_id?: string | null
          processed_at?: string | null
          rejected_reason?: string | null
          requested_at?: string | null
          reseller_id?: string
          status?: Database["public"]["Enums"]["commission_split_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "withdrawals_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "withdrawals_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "resellers"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_order_number: { Args: never; Returns: string }
      generate_payment_link_token: { Args: never; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "reseller"
      commission_split_status: "pending" | "released" | "paid"
      order_status:
        | "pending"
        | "paid"
        | "processing"
        | "shipped"
        | "delivered"
        | "cancelled"
      payment_link_status: "active" | "used" | "expired"
      payment_status: "pending" | "paid" | "failed" | "refunded"
      plan_type: "basic" | "pro" | "enterprise"
      stock_type: "physical" | "consignment" | "dropshipping"
      transaction_type:
        | "credit"
        | "debit"
        | "withdrawal"
        | "refund"
        | "bonus"
        | "commission"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "reseller"],
      commission_split_status: ["pending", "released", "paid"],
      order_status: [
        "pending",
        "paid",
        "processing",
        "shipped",
        "delivered",
        "cancelled",
      ],
      payment_link_status: ["active", "used", "expired"],
      payment_status: ["pending", "paid", "failed", "refunded"],
      plan_type: ["basic", "pro", "enterprise"],
      stock_type: ["physical", "consignment", "dropshipping"],
      transaction_type: [
        "credit",
        "debit",
        "withdrawal",
        "refund",
        "bonus",
        "commission",
      ],
    },
  },
} as const
