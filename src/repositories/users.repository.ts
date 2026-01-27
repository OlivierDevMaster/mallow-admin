import { createClient } from "@/lib/supabase/server";
import type { User } from "@/types/models";

export interface UserWithCustomer extends User {
  customer?: {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
  } | null;
  auth_user?: {
    id: string;
    email?: string;
  };
}

/**
 * Get the current authenticated user with their customer information
 */
export async function getCurrentUser(): Promise<UserWithCustomer | null> {
  const supabase = await createClient();

  // Get the authenticated user
  const {
    data: { user: authUser },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !authUser) {
    return null;
  }

  // Get user data from users table
  const { data: user, error: userError } = await supabase
    .from("users")
    .select(
      `
      *,
      customer:customers!users_customer_id_fkey(
        id,
        first_name,
        last_name,
        email
      )
    `,
    )
    .eq("id", authUser.id)
    .single();

  if (userError || !user) {
    return null;
  }

  // Transform customer data
  const customerData = Array.isArray(user.customer)
    ? user.customer[0]
    : user.customer;

  return {
    ...user,
    customer: customerData || null,
    auth_user: {
      id: authUser.id,
      email: authUser.email,
    },
  } as UserWithCustomer;
}
