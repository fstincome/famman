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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      accounting_settings: {
        Row: {
          allow_future_dates: boolean
          base_currency: string
          basis: string
          company_id: string
          created_at: string
          id: string
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allow_future_dates?: boolean
          base_currency?: string
          basis?: string
          company_id: string
          created_at?: string
          id?: string
          timezone?: string
          updated_at?: string
        }
        Update: {
          allow_future_dates?: boolean
          base_currency?: string
          basis?: string
          company_id?: string
          created_at?: string
          id?: string
          timezone?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "accounting_settings_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      accounts: {
        Row: {
          account_number: string | null
          account_type: string
          balance: number
          bank_name: string | null
          company_id: string
          created_at: string
          currency: string
          holder_name: string | null
          iban: string | null
          id: string
          is_active: boolean
          name: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_number?: string | null
          account_type?: string
          balance?: number
          bank_name?: string | null
          company_id: string
          created_at?: string
          currency?: string
          holder_name?: string | null
          iban?: string | null
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          account_number?: string | null
          account_type?: string
          balance?: number
          bank_name?: string | null
          company_id?: string
          created_at?: string
          currency?: string
          holder_name?: string | null
          iban?: string | null
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      activity_log: {
        Row: {
          action: string
          company_id: string
          created_at: string
          details: Json | null
          entity_id: string | null
          entity_name: string | null
          entity_type: string
          id: string
          user_id: string | null
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          company_id: string
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_name?: string | null
          entity_type: string
          id?: string
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          action?: string
          company_id?: string
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_name?: string | null
          entity_type?: string
          id?: string
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      application_documents: {
        Row: {
          application_id: string
          company_id: string
          created_at: string
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          mime_type: string | null
        }
        ComputedFields: never
        Insert: {
          application_id: string
          company_id: string
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
        }
        Update: {
          application_id?: string
          company_id?: string
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "application_documents_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "application_documents_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      applications: {
        Row: {
          applicant_name: string | null
          applicant_type: string
          company_id: string
          created_at: string
          deadline: string | null
          description: string | null
          id: string
          organization: string | null
          poster_mime: string | null
          poster_path: string | null
          result_note: string | null
          status: string
          submission_date: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          applicant_name?: string | null
          applicant_type?: string
          company_id: string
          created_at?: string
          deadline?: string | null
          description?: string | null
          id?: string
          organization?: string | null
          poster_mime?: string | null
          poster_path?: string | null
          result_note?: string | null
          status?: string
          submission_date?: string
          title: string
          updated_at?: string
        }
        Update: {
          applicant_name?: string | null
          applicant_type?: string
          company_id?: string
          created_at?: string
          deadline?: string | null
          description?: string | null
          id?: string
          organization?: string | null
          poster_mime?: string | null
          poster_path?: string | null
          result_note?: string | null
          status?: string
          submission_date?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          company_id: string
          created_at: string
          id: string
          import_batch_id: string | null
          new_values: Json | null
          old_values: Json | null
          record_id: string | null
          table_name: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          company_id: string
          created_at?: string
          id?: string
          import_batch_id?: string | null
          new_values?: Json | null
          old_values?: Json | null
          record_id?: string | null
          table_name?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          company_id?: string
          created_at?: string
          id?: string
          import_batch_id?: string | null
          new_values?: Json | null
          old_values?: Json | null
          record_id?: string | null
          table_name?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_log_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_transactions: {
        Row: {
          account_id: string
          amount: number
          amount_base: number | null
          category: string | null
          company_id: string
          counterparty: string | null
          created_at: string
          date: string
          id: string
          original_amount: number | null
          original_currency: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          amount: number
          amount_base?: number | null
          category?: string | null
          company_id: string
          counterparty?: string | null
          created_at?: string
          date: string
          id?: string
          original_amount?: number | null
          original_currency?: string | null
          type: string
          updated_at?: string
        }
        Update: {
          account_id?: string
          amount?: number
          amount_base?: number | null
          category?: string | null
          company_id?: string
          counterparty?: string | null
          created_at?: string
          date?: string
          id?: string
          original_amount?: number | null
          original_currency?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bank_transactions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      budget_envelopes: {
        Row: {
          allocated_amount: number
          category: string
          company_id: string
          created_at: string
          currency: string
          id: string
          percentage: number
          spent_amount: number
          subcategory: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allocated_amount?: number
          category: string
          company_id: string
          created_at?: string
          currency?: string
          id?: string
          percentage?: number
          spent_amount?: number
          subcategory: string
          updated_at?: string
        }
        Update: {
          allocated_amount?: number
          category?: string
          company_id?: string
          created_at?: string
          currency?: string
          id?: string
          percentage?: number
          spent_amount?: number
          subcategory?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "budget_envelopes_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          company_id: string
          created_at: string
          growth_rate: number | null
          id: string
          name: string
          period_end: string
          period_start: string
          revenue: number
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          growth_rate?: number | null
          id?: string
          name: string
          period_end: string
          period_start: string
          revenue: number
        }
        Update: {
          company_id?: string
          created_at?: string
          growth_rate?: number | null
          id?: string
          name?: string
          period_end?: string
          period_start?: string
          revenue?: number
        }
        Relationships: [
          {
            foreignKeyName: "clients_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      companies: {
        Row: {
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      contacts: {
        Row: {
          address: string | null
          avatar_color: string | null
          company_id: string
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          avatar_color?: string | null
          company_id: string
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          avatar_color?: string | null
          company_id?: string
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      customers: {
        Row: {
          company_id: string
          country: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      data_rejects: {
        Row: {
          company_id: string
          created_at: string
          id: string
          import_batch_id: string | null
          rejection_reason: string
          row_data: NonNullable<Json>
          table_name: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          import_batch_id?: string | null
          rejection_reason: string
          row_data: NonNullable<Json>
          table_name: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          import_batch_id?: string | null
          rejection_reason?: string
          row_data?: NonNullable<Json>
          table_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "data_rejects_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      demo_baseline_accounts: {
        Row: {
          balance: number
          company_id: string
          created_at: string
          currency: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          company_id: string
          created_at?: string
          currency?: string
          id: string
          name: string
        }
        Update: {
          balance?: number
          company_id?: string
          created_at?: string
          currency?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      demo_baseline_bank_transactions: {
        Row: {
          account_id: string
          amount: number
          amount_base: number | null
          category: string | null
          company_id: string
          counterparty: string | null
          created_at: string
          date: string
          id: string
          original_amount: number | null
          original_currency: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          amount: number
          amount_base?: number | null
          category?: string | null
          company_id: string
          counterparty?: string | null
          created_at?: string
          date: string
          id: string
          original_amount?: number | null
          original_currency?: string | null
          type: string
        }
        Update: {
          account_id?: string
          amount?: number
          amount_base?: number | null
          category?: string | null
          company_id?: string
          counterparty?: string | null
          created_at?: string
          date?: string
          id?: string
          original_amount?: number | null
          original_currency?: string | null
          type?: string
        }
        Relationships: []
      }
      demo_baseline_customers: {
        Row: {
          company_id: string
          country: string | null
          created_at: string
          email: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          country?: string | null
          created_at?: string
          email?: string | null
          id: string
          name: string
        }
        Update: {
          company_id?: string
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      demo_baseline_expense_categories: {
        Row: {
          amount: number
          budget_amount: number | null
          category: string
          company_id: string
          created_at: string
          growth_rate: number | null
          id: string
          name: string
          percentage: number | null
          period_end: string
          period_start: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          budget_amount?: number | null
          category: string
          company_id: string
          created_at?: string
          growth_rate?: number | null
          id: string
          name: string
          percentage?: number | null
          period_end: string
          period_start: string
        }
        Update: {
          amount?: number
          budget_amount?: number | null
          category?: string
          company_id?: string
          created_at?: string
          growth_rate?: number | null
          id?: string
          name?: string
          percentage?: number | null
          period_end?: string
          period_start?: string
        }
        Relationships: []
      }
      demo_baseline_expenses: {
        Row: {
          amount: number
          amount_base: number | null
          category: string
          company_id: string
          created_at: string
          date: string
          id: string
          original_amount: number | null
          original_currency: string | null
          project_id: string | null
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          amount_base?: number | null
          category: string
          company_id: string
          created_at?: string
          date: string
          id: string
          original_amount?: number | null
          original_currency?: string | null
          project_id?: string | null
          vendor?: string | null
        }
        Update: {
          amount?: number
          amount_base?: number | null
          category?: string
          company_id?: string
          created_at?: string
          date?: string
          id?: string
          original_amount?: number | null
          original_currency?: string | null
          project_id?: string | null
          vendor?: string | null
        }
        Relationships: []
      }
      demo_baseline_financial_metrics: {
        Row: {
          amount: number
          company_id: string
          created_at: string
          id: string
          metric_type: string
          period_end: string
          period_start: string
          period_type: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          company_id: string
          created_at?: string
          id: string
          metric_type: string
          period_end: string
          period_start: string
          period_type: string
        }
        Update: {
          amount?: number
          company_id?: string
          created_at?: string
          id?: string
          metric_type?: string
          period_end?: string
          period_start?: string
          period_type?: string
        }
        Relationships: []
      }
      demo_baseline_fx_rates: {
        Row: {
          company_id: string
          currency: string
          date: string
          id: string
          is_imputed: boolean
          rate_to_base: number
        }
        ComputedFields: never
        Insert: {
          company_id: string
          currency: string
          date: string
          id?: string
          is_imputed?: boolean
          rate_to_base: number
        }
        Update: {
          company_id?: string
          currency?: string
          date?: string
          id?: string
          is_imputed?: boolean
          rate_to_base?: number
        }
        Relationships: []
      }
      demo_baseline_invoices: {
        Row: {
          amount_total: number
          amount_total_base: number | null
          channel: string | null
          company_id: string
          created_at: string
          customer_id: string
          due_date: string
          id: string
          issue_date: string
          open_amount: number
          original_amount: number | null
          original_currency: string | null
          product_id: string | null
          region: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          amount_total: number
          amount_total_base?: number | null
          channel?: string | null
          company_id: string
          created_at?: string
          customer_id: string
          due_date: string
          id: string
          issue_date: string
          open_amount: number
          original_amount?: number | null
          original_currency?: string | null
          product_id?: string | null
          region?: string | null
          status: string
        }
        Update: {
          amount_total?: number
          amount_total_base?: number | null
          channel?: string | null
          company_id?: string
          created_at?: string
          customer_id?: string
          due_date?: string
          id?: string
          issue_date?: string
          open_amount?: number
          original_amount?: number | null
          original_currency?: string | null
          product_id?: string | null
          region?: string | null
          status?: string
        }
        Relationships: []
      }
      demo_baseline_payments: {
        Row: {
          amount: number
          amount_base: number | null
          company_id: string
          created_at: string
          date: string
          id: string
          invoice_id: string
          original_amount: number | null
          original_currency: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          amount_base?: number | null
          company_id: string
          created_at?: string
          date: string
          id: string
          invoice_id: string
          original_amount?: number | null
          original_currency?: string | null
          status: string
        }
        Update: {
          amount?: number
          amount_base?: number | null
          company_id?: string
          created_at?: string
          date?: string
          id?: string
          invoice_id?: string
          original_amount?: number | null
          original_currency?: string | null
          status?: string
        }
        Relationships: []
      }
      demo_baseline_revenue_sources: {
        Row: {
          amount: number
          category: string
          company_id: string
          created_at: string
          growth_rate: number | null
          id: string
          name: string
          percentage: number | null
          period_end: string
          period_start: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          company_id: string
          created_at?: string
          growth_rate?: number | null
          id: string
          name: string
          percentage?: number | null
          period_end: string
          period_start: string
        }
        Update: {
          amount?: number
          category?: string
          company_id?: string
          created_at?: string
          growth_rate?: number | null
          id?: string
          name?: string
          percentage?: number | null
          period_end?: string
          period_start?: string
        }
        Relationships: []
      }
      expense_categories: {
        Row: {
          amount: number
          budget_amount: number | null
          category: string
          company_id: string
          created_at: string
          growth_rate: number | null
          id: string
          name: string
          percentage: number | null
          period_end: string
          period_start: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          budget_amount?: number | null
          category: string
          company_id: string
          created_at?: string
          growth_rate?: number | null
          id?: string
          name: string
          percentage?: number | null
          period_end: string
          period_start: string
        }
        Update: {
          amount?: number
          budget_amount?: number | null
          category?: string
          company_id?: string
          created_at?: string
          growth_rate?: number | null
          id?: string
          name?: string
          percentage?: number | null
          period_end?: string
          period_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "expense_categories_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_records: {
        Row: {
          amount: number
          category: string
          company_id: string
          created_at: string
          currency: string
          date: string
          description: string | null
          id: string
          subcategory: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          company_id: string
          created_at?: string
          currency?: string
          date?: string
          description?: string | null
          id?: string
          subcategory: string
          updated_at?: string
        }
        Update: {
          amount?: number
          category?: string
          company_id?: string
          created_at?: string
          currency?: string
          date?: string
          description?: string | null
          id?: string
          subcategory?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "expense_records_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses_new: {
        Row: {
          amount: number
          amount_base: number | null
          category: string
          company_id: string
          created_at: string
          date: string
          id: string
          original_amount: number | null
          original_currency: string | null
          project_id: string | null
          updated_at: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          amount_base?: number | null
          category: string
          company_id: string
          created_at?: string
          date: string
          id?: string
          original_amount?: number | null
          original_currency?: string | null
          project_id?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          amount?: number
          amount_base?: number | null
          category?: string
          company_id?: string
          created_at?: string
          date?: string
          id?: string
          original_amount?: number | null
          original_currency?: string | null
          project_id?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Relationships: []
      }
      facts_ap: {
        Row: {
          aging_bucket: string
          company_id: string
          created_at: string
          days_overdue: number
          id: string
          open_amount_base: number
          updated_at: string
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          aging_bucket: string
          company_id: string
          created_at?: string
          days_overdue?: number
          id?: string
          open_amount_base?: number
          updated_at?: string
          vendor_id?: string | null
        }
        Update: {
          aging_bucket?: string
          company_id?: string
          created_at?: string
          days_overdue?: number
          id?: string
          open_amount_base?: number
          updated_at?: string
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "facts_ap_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      facts_ar: {
        Row: {
          aging_bucket: string
          company_id: string
          created_at: string
          days_overdue: number
          id: string
          invoice_id: string
          open_amount_base: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aging_bucket: string
          company_id: string
          created_at?: string
          days_overdue?: number
          id?: string
          invoice_id: string
          open_amount_base?: number
          updated_at?: string
        }
        Update: {
          aging_bucket?: string
          company_id?: string
          created_at?: string
          days_overdue?: number
          id?: string
          invoice_id?: string
          open_amount_base?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "facts_ar_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "facts_ar_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: true
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      facts_cashflow_daily: {
        Row: {
          company_id: string
          created_at: string
          date: string
          id: string
          inflow: number
          outflow: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          date: string
          id?: string
          inflow?: number
          outflow?: number
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          date?: string
          id?: string
          inflow?: number
          outflow?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "facts_cashflow_daily_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      facts_expenses_daily: {
        Row: {
          amount: number
          category: string
          company_id: string
          created_at: string
          date: string
          id: string
          updated_at: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category: string
          company_id: string
          created_at?: string
          date: string
          id?: string
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          amount?: number
          category?: string
          company_id?: string
          created_at?: string
          date?: string
          id?: string
          updated_at?: string
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "facts_expenses_daily_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      facts_revenue_daily: {
        Row: {
          amount_accrual: number
          amount_cash: number
          channel: string | null
          company_id: string
          created_at: string
          date: string
          id: string
          product_id: string | null
          region: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_accrual?: number
          amount_cash?: number
          channel?: string | null
          company_id: string
          created_at?: string
          date: string
          id?: string
          product_id?: string | null
          region?: string | null
          updated_at?: string
        }
        Update: {
          amount_accrual?: number
          amount_cash?: number
          channel?: string | null
          company_id?: string
          created_at?: string
          date?: string
          id?: string
          product_id?: string | null
          region?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "facts_revenue_daily_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      family_assets: {
        Row: {
          asset_type: string
          company_id: string
          created_at: string
          currency: string
          current_value: number | null
          description: string | null
          id: string
          location: string | null
          name: string
          notes: string | null
          purchase_date: string | null
          purchase_price: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          asset_type?: string
          company_id: string
          created_at?: string
          currency?: string
          current_value?: number | null
          description?: string | null
          id?: string
          location?: string | null
          name: string
          notes?: string | null
          purchase_date?: string | null
          purchase_price?: number | null
          updated_at?: string
        }
        Update: {
          asset_type?: string
          company_id?: string
          created_at?: string
          currency?: string
          current_value?: number | null
          description?: string | null
          id?: string
          location?: string | null
          name?: string
          notes?: string | null
          purchase_date?: string | null
          purchase_price?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_assets_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      family_debts: {
        Row: {
          category: string | null
          company_id: string
          counterparty: string
          created_at: string
          currency: string
          debt_type: string
          due_date: string | null
          id: string
          interest_rate: number | null
          monthly_payment: number | null
          name: string
          notes: string | null
          original_amount: number
          remaining_balance: number
          start_date: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          company_id: string
          counterparty: string
          created_at?: string
          currency?: string
          debt_type?: string
          due_date?: string | null
          id?: string
          interest_rate?: number | null
          monthly_payment?: number | null
          name: string
          notes?: string | null
          original_amount?: number
          remaining_balance?: number
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          company_id?: string
          counterparty?: string
          created_at?: string
          currency?: string
          debt_type?: string
          due_date?: string | null
          id?: string
          interest_rate?: number | null
          monthly_payment?: number | null
          name?: string
          notes?: string | null
          original_amount?: number
          remaining_balance?: number
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_debts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      family_events: {
        Row: {
          actual_cost: number | null
          budget: number | null
          company_id: string
          created_at: string
          currency: string
          description: string | null
          end_date: string | null
          event_type: string
          id: string
          is_recurring: boolean | null
          location: string | null
          participants: string[] | null
          start_date: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actual_cost?: number | null
          budget?: number | null
          company_id: string
          created_at?: string
          currency?: string
          description?: string | null
          end_date?: string | null
          event_type?: string
          id?: string
          is_recurring?: boolean | null
          location?: string | null
          participants?: string[] | null
          start_date: string
          title: string
          updated_at?: string
        }
        Update: {
          actual_cost?: number | null
          budget?: number | null
          company_id?: string
          created_at?: string
          currency?: string
          description?: string | null
          end_date?: string | null
          event_type?: string
          id?: string
          is_recurring?: boolean | null
          location?: string | null
          participants?: string[] | null
          start_date?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_events_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      family_health: {
        Row: {
          amount: number
          company_id: string
          created_at: string
          currency: string
          date: string
          description: string | null
          health_type: string
          id: string
          person_name: string | null
          pharmacy: string | null
          priority: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          company_id: string
          created_at?: string
          currency?: string
          date?: string
          description?: string | null
          health_type?: string
          id?: string
          person_name?: string | null
          pharmacy?: string | null
          priority?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          amount?: number
          company_id?: string
          created_at?: string
          currency?: string
          date?: string
          description?: string | null
          health_type?: string
          id?: string
          person_name?: string | null
          pharmacy?: string | null
          priority?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_health_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      family_members: {
        Row: {
          address: string | null
          avatar_color: string | null
          biography: string | null
          birth_date: string | null
          birth_place: string | null
          blood_type: string | null
          children_count: number | null
          company_id: string
          created_at: string
          current_city: string | null
          current_country: string | null
          death_date: string | null
          email: string | null
          employer: string | null
          family_role: string | null
          father_name: string | null
          first_name: string
          gender: string | null
          hobbies: string | null
          id: string
          is_alive: boolean
          languages: string[] | null
          last_name: string | null
          marital_status: string | null
          mother_name: string | null
          national_id: string | null
          nationality: string | null
          nickname: string | null
          notes: string | null
          passport_number: string | null
          phone: string | null
          photo_url: string | null
          profession: string | null
          religion: string | null
          spouse_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          avatar_color?: string | null
          biography?: string | null
          birth_date?: string | null
          birth_place?: string | null
          blood_type?: string | null
          children_count?: number | null
          company_id: string
          created_at?: string
          current_city?: string | null
          current_country?: string | null
          death_date?: string | null
          email?: string | null
          employer?: string | null
          family_role?: string | null
          father_name?: string | null
          first_name: string
          gender?: string | null
          hobbies?: string | null
          id?: string
          is_alive?: boolean
          languages?: string[] | null
          last_name?: string | null
          marital_status?: string | null
          mother_name?: string | null
          national_id?: string | null
          nationality?: string | null
          nickname?: string | null
          notes?: string | null
          passport_number?: string | null
          phone?: string | null
          photo_url?: string | null
          profession?: string | null
          religion?: string | null
          spouse_name?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          avatar_color?: string | null
          biography?: string | null
          birth_date?: string | null
          birth_place?: string | null
          blood_type?: string | null
          children_count?: number | null
          company_id?: string
          created_at?: string
          current_city?: string | null
          current_country?: string | null
          death_date?: string | null
          email?: string | null
          employer?: string | null
          family_role?: string | null
          father_name?: string | null
          first_name?: string
          gender?: string | null
          hobbies?: string | null
          id?: string
          is_alive?: boolean
          languages?: string[] | null
          last_name?: string | null
          marital_status?: string | null
          mother_name?: string | null
          national_id?: string | null
          nationality?: string | null
          nickname?: string | null
          notes?: string | null
          passport_number?: string | null
          phone?: string | null
          photo_url?: string | null
          profession?: string | null
          religion?: string | null
          spouse_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      family_needs: {
        Row: {
          company_id: string
          created_at: string
          currency: string
          description: string | null
          estimated_price: number
          id: string
          priority: string
          requested_by: string | null
          status: string
          title: string
          updated_at: string
          validated_at: string | null
          validated_by: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          currency?: string
          description?: string | null
          estimated_price?: number
          id?: string
          priority?: string
          requested_by?: string | null
          status?: string
          title: string
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string
          currency?: string
          description?: string | null
          estimated_price?: number
          id?: string
          priority?: string
          requested_by?: string | null
          status?: string
          title?: string
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "family_needs_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      family_projects: {
        Row: {
          budget: number | null
          company_id: string
          created_at: string
          currency: string
          deadline: string | null
          description: string | null
          id: string
          name: string
          priority: string
          progress: number | null
          spent: number | null
          start_date: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          budget?: number | null
          company_id: string
          created_at?: string
          currency?: string
          deadline?: string | null
          description?: string | null
          id?: string
          name: string
          priority?: string
          progress?: number | null
          spent?: number | null
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          budget?: number | null
          company_id?: string
          created_at?: string
          currency?: string
          deadline?: string | null
          description?: string | null
          id?: string
          name?: string
          priority?: string
          progress?: number | null
          spent?: number | null
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_projects_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      filter_segments: {
        Row: {
          company_id: string
          created_at: string
          id: string
          is_active: boolean
          segment_type: string
          segment_value: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          segment_type: string
          segment_value: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          segment_type?: string
          segment_value?: string
          updated_at?: string
        }
        Relationships: []
      }
      financial_metrics: {
        Row: {
          amount: number
          company_id: string
          created_at: string
          id: string
          metric_type: string
          period_end: string
          period_start: string
          period_type: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          company_id: string
          created_at?: string
          id?: string
          metric_type: string
          period_end: string
          period_start: string
          period_type: string
        }
        Update: {
          amount?: number
          company_id?: string
          created_at?: string
          id?: string
          metric_type?: string
          period_end?: string
          period_start?: string
          period_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "financial_metrics_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      fx_calendar: {
        Row: {
          company_id: string
          created_at: string
          currency: string
          date: string
          id: string
          is_imputed: boolean
          rate_to_base: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          currency: string
          date: string
          id?: string
          is_imputed?: boolean
          rate_to_base: number
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          currency?: string
          date?: string
          id?: string
          is_imputed?: boolean
          rate_to_base?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fx_calendar_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      fx_rates: {
        Row: {
          company_id: string
          created_at: string
          currency: string
          date: string
          id: string
          is_imputed: boolean
          rate_to_base: number
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          currency: string
          date: string
          id?: string
          is_imputed?: boolean
          rate_to_base: number
        }
        Update: {
          company_id?: string
          created_at?: string
          currency?: string
          date?: string
          id?: string
          is_imputed?: boolean
          rate_to_base?: number
        }
        Relationships: []
      }
      fx_rates_session: {
        Row: {
          company_id: string
          created_at: string
          currency: string
          date: string
          id: string
          is_imputed: boolean
          rate_to_base: number
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          currency: string
          date: string
          id?: string
          is_imputed?: boolean
          rate_to_base: number
        }
        Update: {
          company_id?: string
          created_at?: string
          currency?: string
          date?: string
          id?: string
          is_imputed?: boolean
          rate_to_base?: number
        }
        Relationships: []
      }
      income_records: {
        Row: {
          amount: number
          company_id: string
          created_at: string
          currency: string
          date: string
          description: string | null
          id: string
          source: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          company_id: string
          created_at?: string
          currency?: string
          date?: string
          description?: string | null
          id?: string
          source?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          company_id?: string
          created_at?: string
          currency?: string
          date?: string
          description?: string | null
          id?: string
          source?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "income_records_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          amount_total: number
          amount_total_base: number | null
          channel: string | null
          company_id: string
          created_at: string
          customer_id: string
          due_date: string
          id: string
          issue_date: string
          open_amount: number
          original_amount: number | null
          original_currency: string | null
          product_id: string | null
          region: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_total: number
          amount_total_base?: number | null
          channel?: string | null
          company_id: string
          created_at?: string
          customer_id: string
          due_date: string
          id?: string
          issue_date: string
          open_amount: number
          original_amount?: number | null
          original_currency?: string | null
          product_id?: string | null
          region?: string | null
          status: string
          updated_at?: string
        }
        Update: {
          amount_total?: number
          amount_total_base?: number | null
          channel?: string | null
          company_id?: string
          created_at?: string
          customer_id?: string
          due_date?: string
          id?: string
          issue_date?: string
          open_amount?: number
          original_amount?: number | null
          original_currency?: string | null
          product_id?: string | null
          region?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      kpis: {
        Row: {
          company_id: string
          created_at: string
          growth_rate: number | null
          id: string
          kpi_name: string
          period_end: string
          period_start: string
          unit: string | null
          value: number
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          growth_rate?: number | null
          id?: string
          kpi_name: string
          period_end: string
          period_start: string
          unit?: string | null
          value: number
        }
        Update: {
          company_id?: string
          created_at?: string
          growth_rate?: number | null
          id?: string
          kpi_name?: string
          period_end?: string
          period_start?: string
          unit?: string | null
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "kpis_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      member_career: {
        Row: {
          company_id: string
          created_at: string
          description: string | null
          end_date: string | null
          id: string
          is_current: boolean
          location: string | null
          member_id: string
          organization: string | null
          position: string
          start_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          is_current?: boolean
          location?: string | null
          member_id: string
          organization?: string | null
          position: string
          start_date?: string | null
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          is_current?: boolean
          location?: string | null
          member_id?: string
          organization?: string | null
          position?: string
          start_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_career_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "family_members"
            referencedColumns: ["id"]
          },
        ]
      }
      member_education: {
        Row: {
          company_id: string
          created_at: string
          degree: string | null
          description: string | null
          end_year: number | null
          field_of_study: string | null
          grade: string | null
          id: string
          institution: string
          location: string | null
          member_id: string
          start_year: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          degree?: string | null
          description?: string | null
          end_year?: number | null
          field_of_study?: string | null
          grade?: string | null
          id?: string
          institution: string
          location?: string | null
          member_id: string
          start_year?: number | null
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          degree?: string | null
          description?: string | null
          end_year?: number | null
          field_of_study?: string | null
          grade?: string | null
          id?: string
          institution?: string
          location?: string | null
          member_id?: string
          start_year?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_education_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "family_members"
            referencedColumns: ["id"]
          },
        ]
      }
      member_milestones: {
        Row: {
          company_id: string
          created_at: string
          date: string | null
          description: string | null
          id: string
          location: string | null
          member_id: string
          milestone_type: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          date?: string | null
          description?: string | null
          id?: string
          location?: string | null
          member_id: string
          milestone_type?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          date?: string | null
          description?: string | null
          id?: string
          location?: string | null
          member_id?: string
          milestone_type?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_milestones_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "family_members"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_deliveries: {
        Row: {
          action: string | null
          batch_id: string
          company_id: string
          created_at: string
          entity_name: string | null
          entity_type: string | null
          error_message: string | null
          id: string
          recipient_email: string
          recipient_name: string | null
          status: string
          subject: string
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          action?: string | null
          batch_id: string
          company_id: string
          created_at?: string
          entity_name?: string | null
          entity_type?: string | null
          error_message?: string | null
          id?: string
          recipient_email: string
          recipient_name?: string | null
          status?: string
          subject: string
          triggered_by?: string | null
        }
        Update: {
          action?: string | null
          batch_id?: string
          company_id?: string
          created_at?: string
          entity_name?: string | null
          entity_type?: string | null
          error_message?: string | null
          id?: string
          recipient_email?: string
          recipient_name?: string | null
          status?: string
          subject?: string
          triggered_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_deliveries_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          company_id: string
          created_at: string
          id: string
          link: string | null
          message: string
          read: boolean
          title: string
          type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          link?: string | null
          message: string
          read?: boolean
          title: string
          type?: string
          user_id?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          link?: string | null
          message?: string
          read?: boolean
          title?: string
          type?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          amount_base: number | null
          company_id: string
          created_at: string
          date: string
          id: string
          invoice_id: string
          original_amount: number | null
          original_currency: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          amount_base?: number | null
          company_id: string
          created_at?: string
          date: string
          id?: string
          invoice_id: string
          original_amount?: number | null
          original_currency?: string | null
          status: string
          updated_at?: string
        }
        Update: {
          amount?: number
          amount_base?: number | null
          company_id?: string
          created_at?: string
          date?: string
          id?: string
          invoice_id?: string
          original_amount?: number | null
          original_currency?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          company_id: string | null
          created_at: string
          email: string | null
          family_role: string | null
          first_name: string | null
          id: string
          last_name: string | null
          role: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          created_at?: string
          email?: string | null
          family_role?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          role?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          company_id?: string | null
          created_at?: string
          email?: string | null
          family_role?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          role?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      project_tasks: {
        Row: {
          company_id: string
          completed_at: string | null
          created_at: string
          deadline: string | null
          id: string
          is_completed: boolean
          project_id: string
          task_name: string
          task_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          completed_at?: string | null
          created_at?: string
          deadline?: string | null
          id?: string
          is_completed?: boolean
          project_id: string
          task_name: string
          task_order?: number
          updated_at?: string
        }
        Update: {
          company_id?: string
          completed_at?: string | null
          created_at?: string
          deadline?: string | null
          id?: string
          is_completed?: boolean
          project_id?: string
          task_name?: string
          task_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_tasks_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "family_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      recurring_transactions: {
        Row: {
          amount: number
          category: string
          company_id: string
          created_at: string
          currency: string
          day_of_month: number | null
          description: string | null
          frequency: string
          id: string
          is_active: boolean
          last_generated_at: string | null
          next_due_date: string
          title: string
          transaction_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          company_id: string
          created_at?: string
          currency?: string
          day_of_month?: number | null
          description?: string | null
          frequency?: string
          id?: string
          is_active?: boolean
          last_generated_at?: string | null
          next_due_date?: string
          title: string
          transaction_type?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          category?: string
          company_id?: string
          created_at?: string
          currency?: string
          day_of_month?: number | null
          description?: string | null
          frequency?: string
          id?: string
          is_active?: boolean
          last_generated_at?: string | null
          next_due_date?: string
          title?: string
          transaction_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recurring_transactions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      regional_revenue: {
        Row: {
          amount: number
          company_id: string
          created_at: string
          growth_rate: number | null
          id: string
          percentage: number | null
          period_end: string
          period_start: string
          region: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          company_id: string
          created_at?: string
          growth_rate?: number | null
          id?: string
          percentage?: number | null
          period_end: string
          period_start: string
          region: string
        }
        Update: {
          amount?: number
          company_id?: string
          created_at?: string
          growth_rate?: number | null
          id?: string
          percentage?: number | null
          period_end?: string
          period_start?: string
          region?: string
        }
        Relationships: [
          {
            foreignKeyName: "regional_revenue_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      revenue_sources: {
        Row: {
          amount: number
          category: string
          company_id: string
          created_at: string
          growth_rate: number | null
          id: string
          name: string
          percentage: number | null
          period_end: string
          period_start: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          company_id: string
          created_at?: string
          growth_rate?: number | null
          id?: string
          name: string
          percentage?: number | null
          period_end: string
          period_start: string
        }
        Update: {
          amount?: number
          category?: string
          company_id?: string
          created_at?: string
          growth_rate?: number | null
          id?: string
          name?: string
          percentage?: number | null
          period_end?: string
          period_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "revenue_sources_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      role_permissions: {
        Row: {
          action_key: string
          allowed: boolean
          company_id: string
          created_at: string
          family_role: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_key: string
          allowed?: boolean
          company_id: string
          created_at?: string
          family_role: string
          id?: string
          updated_at?: string
        }
        Update: {
          action_key?: string
          allowed?: boolean
          company_id?: string
          created_at?: string
          family_role?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      savings_contributions: {
        Row: {
          amount: number
          company_id: string
          contributor: string | null
          created_at: string
          date: string
          goal_id: string
          id: string
          note: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          company_id: string
          contributor?: string | null
          created_at?: string
          date?: string
          goal_id: string
          id?: string
          note?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          company_id?: string
          contributor?: string | null
          created_at?: string
          date?: string
          goal_id?: string
          id?: string
          note?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "savings_contributions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "savings_contributions_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "savings_goals"
            referencedColumns: ["id"]
          },
        ]
      }
      savings_goals: {
        Row: {
          category: string
          color: string | null
          company_id: string
          created_at: string
          currency: string
          current_amount: number
          description: string | null
          id: string
          name: string
          priority: string
          status: string
          target_amount: number
          target_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          color?: string | null
          company_id: string
          created_at?: string
          currency?: string
          current_amount?: number
          description?: string | null
          id?: string
          name: string
          priority?: string
          status?: string
          target_amount?: number
          target_date?: string | null
          updated_at?: string
        }
        Update: {
          category?: string
          color?: string | null
          company_id?: string
          created_at?: string
          currency?: string
          current_amount?: number
          description?: string | null
          id?: string
          name?: string
          priority?: string
          status?: string
          target_amount?: number
          target_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "savings_goals_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduled_reports: {
        Row: {
          company_id: string
          created_at: string
          format: string
          frequency: string
          id: string
          is_active: boolean
          next_run_date: string
          recipients: string[]
          report_name: string
          report_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          format?: string
          frequency: string
          id?: string
          is_active?: boolean
          next_run_date: string
          recipients?: string[]
          report_name: string
          report_type: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          format?: string
          frequency?: string
          id?: string
          is_active?: boolean
          next_run_date?: string
          recipients?: string[]
          report_name?: string
          report_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          company_id: string
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_bills: {
        Row: {
          amount_total: number
          amount_total_base: number | null
          category: string | null
          company_id: string
          created_at: string
          description: string | null
          due_date: string
          id: string
          issue_date: string
          open_amount: number
          original_amount: number | null
          original_currency: string | null
          status: string
          updated_at: string
          vendor_name: string
        }
        ComputedFields: never
        Insert: {
          amount_total: number
          amount_total_base?: number | null
          category?: string | null
          company_id: string
          created_at?: string
          description?: string | null
          due_date: string
          id?: string
          issue_date: string
          open_amount: number
          original_amount?: number | null
          original_currency?: string | null
          status: string
          updated_at?: string
          vendor_name: string
        }
        Update: {
          amount_total?: number
          amount_total_base?: number | null
          category?: string | null
          company_id?: string
          created_at?: string
          description?: string | null
          due_date?: string
          id?: string
          issue_date?: string
          open_amount?: number
          original_amount?: number | null
          original_currency?: string | null
          status?: string
          updated_at?: string
          vendor_name?: string
        }
        Relationships: []
      }
      vendors: {
        Row: {
          amount: number
          category: string
          company_id: string
          created_at: string
          id: string
          name: string
          period_end: string
          period_start: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          company_id: string
          created_at?: string
          id?: string
          name: string
          period_end: string
          period_start: string
        }
        Update: {
          amount?: number
          category?: string
          company_id?: string
          created_at?: string
          id?: string
          name?: string
          period_end?: string
          period_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendors_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      calculate_dso: {
        Args: { _company_id: string; _end_date: string; _start_date: string }
        Returns: number
      }
      get_accounting_basis: { Args: { _company_id: string }; Returns: string }
      get_user_company_id: { Args: Record<PropertyKey, never>; Returns: string }
      has_permission: { Args: { _action_key: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      reset_demo_data: { Args: Record<PropertyKey, never>; Returns: undefined }
      setup_demo_user_profile: {
        Args: { demo_user_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "viewer"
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
      app_role: ["admin", "viewer"],
    },
  },
} as const
