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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      ai_knowledge_base: {
        Row: {
          content: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          title?: string | null
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          created_at: string
          device_type: string | null
          event_name: string
          id: string
          metadata: NonNullable<Json>
          page: string | null
          product_id: string | null
          session_id: string | null
          source: string | null
          user_id: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_type?: string | null
          event_name: string
          id?: string
          metadata?: NonNullable<Json>
          page?: string | null
          product_id?: string | null
          session_id?: string | null
          source?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Update: {
          created_at?: string
          device_type?: string | null
          event_name?: string
          id?: string
          metadata?: NonNullable<Json>
          page?: string | null
          product_id?: string | null
          session_id?: string | null
          source?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analytics_events_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      branches: {
        Row: {
          address: string | null
          created_at: string
          id: string
          is_active: boolean
          logo_url: string | null
          name: string
          phone: string | null
          sort_order: number
          updated_at: string
          warranty_prefix: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name: string
          phone?: string | null
          sort_order?: number
          updated_at?: string
          warranty_prefix?: string | null
        }
        Update: {
          address?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name?: string
          phone?: string | null
          sort_order?: number
          updated_at?: string
          warranty_prefix?: string | null
        }
        Relationships: []
      }
      car_makes: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      cars: {
        Row: {
          brand_id: string | null
          color: string | null
          created_at: string
          customer_id: string
          id: string
          model: string | null
          notes: string | null
          plate_number: string | null
          updated_at: string
          vin: string | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          color?: string | null
          created_at?: string
          customer_id: string
          id?: string
          model?: string | null
          notes?: string | null
          plate_number?: string | null
          updated_at?: string
          vin?: string | null
          year?: number | null
        }
        Update: {
          brand_id?: string | null
          color?: string | null
          created_at?: string
          customer_id?: string
          id?: string
          model?: string | null
          notes?: string | null
          plate_number?: string | null
          updated_at?: string
          vin?: string | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cars_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "car_makes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cars_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          icon: string | null
          id: string
          name: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon?: string | null
          id?: string
          name: string
          slug: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          icon?: string | null
          id?: string
          name?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      coupons: {
        Row: {
          code: string
          created_at: string
          expires_at: string | null
          id: string
          is_active: boolean
          kind: string
          max_discount: number | null
          max_uses: number | null
          min_order: number
          note: string | null
          starts_at: string | null
          used_count: number
          value: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          kind: string
          max_discount?: number | null
          max_uses?: number | null
          min_order?: number
          note?: string | null
          starts_at?: string | null
          used_count?: number
          value: number
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          max_discount?: number | null
          max_uses?: number | null
          min_order?: number
          note?: string | null
          starts_at?: string | null
          used_count?: number
          value?: number
        }
        Relationships: []
      }
      customer_reviews: {
        Row: {
          city: string | null
          comment: string
          created_at: string
          customer_name: string
          id: string
          images: string[]
          is_approved: boolean
          is_featured: boolean
          rating: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          comment: string
          created_at?: string
          customer_name: string
          id?: string
          images?: string[]
          is_approved?: boolean
          is_featured?: boolean
          rating: number
          updated_at?: string
        }
        Update: {
          city?: string | null
          comment?: string
          created_at?: string
          customer_name?: string
          id?: string
          images?: string[]
          is_approved?: boolean
          is_featured?: boolean
          rating?: number
          updated_at?: string
        }
        Relationships: []
      }
      customers: {
        Row: {
          created_at: string
          email: string | null
          full_name: string
          id: string
          notes: string | null
          phone: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          notes?: string | null
          phone: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          notes?: string | null
          phone?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      film_types: {
        Row: {
          brand_id: string | null
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
          warranty_months: number
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
          warranty_months?: number
        }
        Update: {
          brand_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
          warranty_months?: number
        }
        Relationships: [
          {
            foreignKeyName: "film_types_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "warranty_brands"
            referencedColumns: ["id"]
          },
        ]
      }
      hero_slides: {
        Row: {
          alt_text: string | null
          created_at: string
          id: string
          image_url: string
          is_active: boolean
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alt_text?: string | null
          created_at?: string
          id?: string
          image_url: string
          is_active?: boolean
          sort_order?: number
          updated_at?: string
        }
        Update: {
          alt_text?: string | null
          created_at?: string
          id?: string
          image_url?: string
          is_active?: boolean
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      installation_centers: {
        Row: {
          address: string | null
          city: string
          created_at: string
          google_maps_url: string | null
          id: string
          images: string[] | null
          is_active: boolean
          is_approved: boolean
          logo_url: string | null
          name: string
          phone: string | null
          services: string[]
          sort_order: number
          updated_at: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city: string
          created_at?: string
          google_maps_url?: string | null
          id?: string
          images?: string[] | null
          is_active?: boolean
          is_approved?: boolean
          logo_url?: string | null
          name: string
          phone?: string | null
          services?: string[]
          sort_order?: number
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          address?: string | null
          city?: string
          created_at?: string
          google_maps_url?: string | null
          id?: string
          images?: string[] | null
          is_active?: boolean
          is_approved?: boolean
          logo_url?: string | null
          name?: string
          phone?: string | null
          services?: string[]
          sort_order?: number
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      invoices: {
        Row: {
          address: string | null
          created_at: string
          customer_name: string
          discount: number
          id: string
          invoice_number: string
          issued_at: string
          items: NonNullable<Json>
          notes: string | null
          order_id: string | null
          paid_at: string | null
          payment_method: string | null
          phone: string
          quote_id: string | null
          status: string
          subtotal: number
          total: number
          vehicle: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          customer_name: string
          discount?: number
          id?: string
          invoice_number?: string
          issued_at?: string
          items?: NonNullable<Json>
          notes?: string | null
          order_id?: string | null
          paid_at?: string | null
          payment_method?: string | null
          phone: string
          quote_id?: string | null
          status?: string
          subtotal?: number
          total?: number
          vehicle?: string | null
        }
        Update: {
          address?: string | null
          created_at?: string
          customer_name?: string
          discount?: number
          id?: string
          invoice_number?: string
          issued_at?: string
          items?: NonNullable<Json>
          notes?: string | null
          order_id?: string | null
          paid_at?: string | null
          payment_method?: string | null
          phone?: string
          quote_id?: string | null
          status?: string
          subtotal?: number
          total?: number
          vehicle?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          id: string
          is_read: boolean
          ref_id: string | null
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          is_read?: boolean
          ref_id?: string | null
          title: string
          type: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          is_read?: boolean
          ref_id?: string | null
          title?: string
          type?: string
        }
        Relationships: []
      }
      order_status_history: {
        Row: {
          changed_by: string
          created_at: string
          from_status: string | null
          id: string
          note: string | null
          order_id: string
          source: string
          to_status: string
        }
        ComputedFields: never
        Insert: {
          changed_by?: string
          created_at?: string
          from_status?: string | null
          id?: string
          note?: string | null
          order_id: string
          source?: string
          to_status: string
        }
        Update: {
          changed_by?: string
          created_at?: string
          from_status?: string | null
          id?: string
          note?: string | null
          order_id?: string
          source?: string
          to_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_status_history_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address: string | null
          coupon_code: string | null
          created_at: string
          customer_name: string
          discount: number
          id: string
          idempotency_key: string | null
          items: NonNullable<Json>
          notes: string | null
          payment_ref: string | null
          phone: string
          status: string
          stock_state: string
          subtotal: number
          total: number
          wallet_id: string | null
          wallet_name: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          coupon_code?: string | null
          created_at?: string
          customer_name: string
          discount?: number
          id?: string
          idempotency_key?: string | null
          items?: NonNullable<Json>
          notes?: string | null
          payment_ref?: string | null
          phone: string
          status?: string
          stock_state?: string
          subtotal?: number
          total?: number
          wallet_id?: string | null
          wallet_name?: string | null
        }
        Update: {
          address?: string | null
          coupon_code?: string | null
          created_at?: string
          customer_name?: string
          discount?: number
          id?: string
          idempotency_key?: string | null
          items?: NonNullable<Json>
          notes?: string | null
          payment_ref?: string | null
          phone?: string
          status?: string
          stock_state?: string
          subtotal?: number
          total?: number
          wallet_id?: string | null
          wallet_name?: string | null
        }
        Relationships: []
      }
      packages: {
        Row: {
          badge: string | null
          created_at: string
          description: string | null
          features: string[]
          id: string
          name: string
          old_price: string | null
          price: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          badge?: string | null
          created_at?: string
          description?: string | null
          features?: string[]
          id?: string
          name: string
          old_price?: string | null
          price: string
          slug: string
          sort_order?: number
        }
        Update: {
          badge?: string | null
          created_at?: string
          description?: string | null
          features?: string[]
          id?: string
          name?: string
          old_price?: string | null
          price?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      product_reviews: {
        Row: {
          comment: string | null
          created_at: string
          customer_name: string
          id: string
          product_id: string
          rating: number
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          customer_name: string
          id?: string
          product_id: string
          rating: number
        }
        Update: {
          comment?: string | null
          created_at?: string
          customer_name?: string
          id?: string
          product_id?: string
          rating?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category_id: string | null
          created_at: string
          description: string | null
          id: string
          images: string[]
          in_stock: boolean
          is_bestseller: boolean
          is_featured: boolean
          name: string
          old_price: number | null
          price: number
          rating: number
          stock_qty: number | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          images?: string[]
          in_stock?: boolean
          is_bestseller?: boolean
          is_featured?: boolean
          name: string
          old_price?: number | null
          price?: number
          rating?: number
          stock_qty?: number | null
          video_url?: string | null
        }
        Update: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          images?: string[]
          in_stock?: boolean
          is_bestseller?: boolean
          is_featured?: boolean
          name?: string
          old_price?: number | null
          price?: number
          rating?: number
          stock_qty?: number | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      push_campaigns: {
        Row: {
          body: string
          click_count: number
          created_at: string
          id: string
          image_url: string | null
          link_url: string | null
          sent_at: string | null
          sent_count: number
          target: string
          title: string
        }
        ComputedFields: never
        Insert: {
          body: string
          click_count?: number
          created_at?: string
          id?: string
          image_url?: string | null
          link_url?: string | null
          sent_at?: string | null
          sent_count?: number
          target?: string
          title: string
        }
        Update: {
          body?: string
          click_count?: number
          created_at?: string
          id?: string
          image_url?: string | null
          link_url?: string | null
          sent_at?: string | null
          sent_count?: number
          target?: string
          title?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          device_type: string | null
          endpoint: string
          id: string
          p256dh: string
          subscriber_type: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          device_type?: string | null
          endpoint: string
          id?: string
          p256dh: string
          subscriber_type?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          auth?: string
          created_at?: string
          device_type?: string | null
          endpoint?: string
          id?: string
          p256dh?: string
          subscriber_type?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      quotes: {
        Row: {
          created_at: string
          customer_name: string
          discount: number
          id: string
          items: NonNullable<Json>
          notes: string | null
          order_id: string | null
          phone: string
          quote_number: string
          status: string
          subtotal: number
          total: number
          updated_at: string
          valid_until: string | null
          vehicle: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name: string
          discount?: number
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          order_id?: string | null
          phone: string
          quote_number?: string
          status?: string
          subtotal?: number
          total?: number
          updated_at?: string
          valid_until?: string | null
          vehicle?: string | null
        }
        Update: {
          created_at?: string
          customer_name?: string
          discount?: number
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          order_id?: string | null
          phone?: string
          quote_number?: string
          status?: string
          subtotal?: number
          total?: number
          updated_at?: string
          valid_until?: string | null
          vehicle?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quotes_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_limits: {
        Row: {
          count: number
          key: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          key: string
          window_start?: string
        }
        Update: {
          count?: number
          key?: string
          window_start?: string
        }
        Relationships: []
      }
      service_categories: {
        Row: {
          created_at: string
          id: string
          image_url: string | null
          long_desc: string | null
          name: string
          short_desc: string | null
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url?: string | null
          long_desc?: string | null
          name: string
          short_desc?: string | null
          slug: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string | null
          long_desc?: string | null
          name?: string
          short_desc?: string | null
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      site_content: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          active_theme_json: NonNullable<Json>
          created_at: string
          default_theme_json: NonNullable<Json>
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active_theme_json?: NonNullable<Json>
          created_at?: string
          default_theme_json?: NonNullable<Json>
          id?: string
          updated_at?: string
        }
        Update: {
          active_theme_json?: NonNullable<Json>
          created_at?: string
          default_theme_json?: NonNullable<Json>
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          branch_id: string | null
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          branch_id?: string | null
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          branch_id?: string | null
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
        ]
      }
      wallets: {
        Row: {
          account_number: string
          created_at: string
          id: string
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          account_number: string
          created_at?: string
          id?: string
          name: string
          sort_order?: number
        }
        Update: {
          account_number?: string
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      warranties: {
        Row: {
          activation_date: string
          branch_id: string | null
          brand_id: string | null
          car_id: string | null
          created_at: string
          customer_id: string
          employee_id: string | null
          expiry_date: string
          film_type_id: string | null
          id: string
          notes: string | null
          status: Database["public"]["Enums"]["warranty_status"]
          updated_at: string
          vin: string | null
          warranty_number: string
        }
        ComputedFields: never
        Insert: {
          activation_date?: string
          branch_id?: string | null
          brand_id?: string | null
          car_id?: string | null
          created_at?: string
          customer_id: string
          employee_id?: string | null
          expiry_date: string
          film_type_id?: string | null
          id?: string
          notes?: string | null
          status?: Database["public"]["Enums"]["warranty_status"]
          updated_at?: string
          vin?: string | null
          warranty_number: string
        }
        Update: {
          activation_date?: string
          branch_id?: string | null
          brand_id?: string | null
          car_id?: string | null
          created_at?: string
          customer_id?: string
          employee_id?: string | null
          expiry_date?: string
          film_type_id?: string | null
          id?: string
          notes?: string | null
          status?: Database["public"]["Enums"]["warranty_status"]
          updated_at?: string
          vin?: string | null
          warranty_number?: string
        }
        Relationships: [
          {
            foreignKeyName: "warranties_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranties_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "warranty_brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranties_car_id_fkey"
            columns: ["car_id"]
            isOneToOne: false
            referencedRelation: "cars"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranties_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranties_film_type_id_fkey"
            columns: ["film_type_id"]
            isOneToOne: false
            referencedRelation: "film_types"
            referencedColumns: ["id"]
          },
        ]
      }
      warranty_brands: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          logo_url: string | null
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      website_backups: {
        Row: {
          created_at: string
          id: string
          label: string | null
          snapshot_json: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label?: string | null
          snapshot_json?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          id?: string
          label?: string | null
          snapshot_json?: NonNullable<Json>
        }
        Relationships: []
      }
      website_components: {
        Row: {
          category: string
          created_at: string
          id: string
          name: string
          schema_json: NonNullable<Json>
          settings_json: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          id?: string
          name: string
          schema_json?: NonNullable<Json>
          settings_json?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          name?: string
          schema_json?: NonNullable<Json>
          settings_json?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      website_layouts: {
        Row: {
          created_at: string
          id: string
          layout_json: NonNullable<Json>
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          layout_json?: NonNullable<Json>
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          layout_json?: NonNullable<Json>
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      website_media: {
        Row: {
          created_at: string
          file_url: string
          folder: string | null
          id: string
          metadata: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_url: string
          folder?: string | null
          id?: string
          metadata?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          file_url?: string
          folder?: string | null
          id?: string
          metadata?: NonNullable<Json>
        }
        Relationships: []
      }
      website_menus: {
        Row: {
          created_at: string
          id: string
          location: string | null
          menu_json: NonNullable<Json>
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          location?: string | null
          menu_json?: NonNullable<Json>
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          location?: string | null
          menu_json?: NonNullable<Json>
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      website_pages: {
        Row: {
          created_at: string
          id: string
          name: string
          page_json: NonNullable<Json>
          seo_json: NonNullable<Json>
          slug: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          page_json?: NonNullable<Json>
          seo_json?: NonNullable<Json>
          slug: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          page_json?: NonNullable<Json>
          seo_json?: NonNullable<Json>
          slug?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      website_settings: {
        Row: {
          custom_css: string | null
          custom_html: string | null
          custom_js: string | null
          id: string
          settings_json: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          custom_css?: string | null
          custom_html?: string | null
          custom_js?: string | null
          id?: string
          settings_json?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          custom_css?: string | null
          custom_html?: string | null
          custom_js?: string | null
          id?: string
          settings_json?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      website_templates: {
        Row: {
          category: string | null
          created_at: string
          id: string
          name: string
          template_json: NonNullable<Json>
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          id?: string
          name: string
          template_json?: NonNullable<Json>
          type?: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          id?: string
          name?: string
          template_json?: NonNullable<Json>
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      website_themes: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
          theme_json: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          theme_json?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          theme_json?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_coupon: {
        Args: { p_code: string; p_commit?: boolean; p_subtotal: number }
        Returns: Json
      }
      check_rate_limit: {
        Args: { p_key: string; p_limit: number; p_window_seconds: number }
        Returns: boolean
      }
      compute_expiry_date: {
        Args: { _activation: string; _months: number }
        Returns: string
      }
      generate_warranty_number: {
        Args: { _branch_id?: string }
        Returns: string
      }
      get_user_branch: { Args: { _user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      release_coupon: { Args: { p_code: string }; Returns: undefined }
      release_order_stock: { Args: { p_items: Json }; Returns: undefined }
      reserve_order_stock: { Args: { p_items: Json }; Returns: undefined }
      verify_warranty_public: {
        Args: { _num: string }
        Returns: {
          activation_date: string
          branch_logo_url: string
          branch_name: string
          brand_name: string
          customer_name: string
          expiry_date: string
          film_type_name: string
          status: Database["public"]["Enums"]["warranty_status"]
          vin: string
          warranty_number: string
        }[]
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "branch_staff"
        | "customer"
        | "super_admin"
        | "manager"
      warranty_status: "active" | "expired" | "cancelled" | "pending"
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
    Enums: {
      app_role: ["admin", "branch_staff", "customer", "super_admin", "manager"],
      warranty_status: ["active", "expired", "cancelled", "pending"],
    },
  },
} as const
