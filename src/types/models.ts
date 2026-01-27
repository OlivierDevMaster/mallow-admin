import type { Tables, TablesInsert, TablesUpdate } from "@/lib/supabase/schema";

// Appointments
export type Appointment = Tables<"appointments">;

// Customers
export type Customer = Tables<"customers">;

// Service Categories
export type ServiceCategory = Tables<"service_categories">;
export type ServiceCategoryInsert = TablesInsert<"service_categories">;
export type ServiceCategoryUpdate = TablesUpdate<"service_categories">;

// Service Category Item
export type ServiceCategoryItem = Tables<"service_category_item">;
export type ServiceCategoryItemInsert = TablesInsert<"service_category_item">;
export type ServiceCategoryItemUpdate = TablesUpdate<"service_category_item">;

// Service Category Requests
export type ServiceCategoryRequest = Tables<"service_category_requests">;
export type ServiceCategoryRequestInsert =
  TablesInsert<"service_category_requests">;
export type ServiceCategoryRequestUpdate =
  TablesUpdate<"service_category_requests">;

// Reports
export type Report = Tables<"reports">;
export type ReportUpdate = TablesUpdate<"reports">;
export type { ReportWithRelations } from "@/repositories/reports.repository";

// Users
export type User = Tables<"users">;

// Metrics
export type MetricValue = {
  value: number;
  changePercentage: number;
};

export type Metrics = {
  bookings: MetricValue;
  institutes: MetricValue;
  clients: MetricValue;
  revenues: MetricValue;
};
