import { createServiceRoleClient } from "@/lib/supabase/server";
import type { Report, ReportUpdate } from "@/types/models";

export interface ReportWithRelations extends Report {
  sender: {
    id: string;
    user_name: string | null;
    role: string;
    customer?: {
      id: string;
      first_name: string;
      last_name: string;
      email: string;
    } | null;
  };
  reported_entity: {
    id: string;
    name?: string;
    type: string;
  } | null;
}

export interface GetReportsParams {
  status?: string;
  reported_type?: string;
  limit?: number;
  offset?: number;
}

export async function getReports(
  params?: GetReportsParams,
): Promise<{ data: ReportWithRelations[]; count: number }> {
  const supabase = createServiceRoleClient();

  // Build base query with sender info
  let query = supabase
    .from("reports")
    .select(
      `
      *,
      sender:users!reports_user_id_fkey(
        id,
        user_name,
        role,
        customer:customers!users_customer_id_fkey(
          id,
          first_name,
          last_name,
          email
        )
      )
    `,
      { count: "exact" },
    )
    .order("created_at", { ascending: false });

  if (params?.status) {
    query = query.eq("status", params.status);
  }

  if (params?.reported_type) {
    query = query.eq("reported_type", params.reported_type);
  }

  if (params?.limit) {
    query = query.limit(params.limit);
  }

  if (params?.offset !== undefined) {
    const limit = params.limit || 10;
    query = query.range(params.offset, params.offset + limit - 1);
  }

  const { data, error, count } = await query;

  if (error) {
    throw new Error(error.message);
  }

  if (!data || data.length === 0) {
    return {
      data: [],
      count: count ?? 0,
    };
  }

  // Fetch reported entities based on type
  const reportsWithEntities = await Promise.all(
    data.map(async (report: any) => {
      let reportedEntity: ReportWithRelations["reported_entity"] = null;

      try {
        switch (report.reported_type) {
          case "post": {
            const { data: post } = await supabase
              .from("posts")
              .select("id, name")
              .eq("id", report.reported_id)
              .single();
            if (post) {
              reportedEntity = {
                id: post.id,
                name: post.name,
                type: "post",
              };
            }
            break;
          }
          case "user": {
            const { data: user } = await supabase
              .from("users")
              .select(
                `
                id,
                user_name,
                customer:customers(
                  id,
                  first_name,
                  last_name
                )
              `,
              )
              .eq("id", report.reported_id)
              .single();
            if (user) {
              const customer = user.customer as any;
              reportedEntity = {
                id: user.id,
                name: customer
                  ? `${customer.first_name} ${customer.last_name}`
                  : user.user_name || "Utilisateur",
                type: "user",
              };
            }
            break;
          }
          case "institute": {
            const { data: institute } = await supabase
              .from("institutes")
              .select("id, business_name")
              .eq("id", report.reported_id)
              .single();
            if (institute) {
              reportedEntity = {
                id: institute.id,
                name: institute.business_name,
                type: "institute",
              };
            }
            break;
          }
          case "review": {
            const { data: review } = await supabase
              .from("reviews")
              .select("id, comment")
              .eq("id", report.reported_id)
              .single();
            if (review) {
              reportedEntity = {
                id: review.id,
                name: review.comment
                  ? review.comment.substring(0, 50) + "..."
                  : "Avis",
                type: "review",
              };
            }
            break;
          }
          case "service": {
            const { data: service } = await supabase
              .from("services")
              .select("id, name")
              .eq("id", report.reported_id)
              .single();
            if (service) {
              reportedEntity = {
                id: service.id,
                name: service.name || "Service",
                type: "service",
              };
            }
            break;
          }
        }
      } catch (err) {
        console.error(
          `Error fetching reported entity for ${report.reported_type}:`,
          err,
        );
      }

      // Transform sender data
      const senderData = report.sender as any;
      const customerData = Array.isArray(senderData.customer)
        ? senderData.customer[0]
        : senderData.customer;
      const sender = {
        id: senderData.id,
        user_name: senderData.user_name,
        role: senderData.role,
        customer: customerData || null,
      };

      return {
        ...report,
        sender,
        reported_entity: reportedEntity,
      } as ReportWithRelations;
    }),
  );

  return {
    data: reportsWithEntities,
    count: count ?? 0,
  };
}

export async function getReportById(
  id: string,
): Promise<ReportWithRelations | null> {
  const supabase = createServiceRoleClient();
  const { data, error } = await supabase
    .from("reports")
    .select(
      `
      *,
      sender:users!reports_user_id_fkey(
        id,
        user_name,
        role,
        customer:customers!users_customer_id_fkey(
          id,
          first_name,
          last_name,
          email
        )
      )
    `,
    )
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }
    throw new Error(error.message);
  }

  if (!data) {
    return null;
  }

  // Fetch reported entity
  let reportedEntity: ReportWithRelations["reported_entity"] = null;

  try {
    switch (data.reported_type) {
      case "post": {
        const { data: post } = await supabase
          .from("posts")
          .select("id, name")
          .eq("id", data.reported_id)
          .single();
        if (post) {
          reportedEntity = {
            id: post.id,
            name: post.name,
            type: "post",
          };
        }
        break;
      }
      case "user": {
        const { data: user } = await supabase
          .from("users")
          .select(
            `
            id,
            user_name,
            customer:customers(
              id,
              first_name,
              last_name
            )
          `,
          )
          .eq("id", data.reported_id)
          .single();
        if (user) {
          const customer = user.customer as any;
          reportedEntity = {
            id: user.id,
            name: customer
              ? `${customer.first_name} ${customer.last_name}`
              : user.user_name || "Utilisateur",
            type: "user",
          };
        }
        break;
      }
      case "institute": {
        const { data: institute } = await supabase
          .from("institutes")
          .select("id, business_name")
          .eq("id", data.reported_id)
          .single();
        if (institute) {
          reportedEntity = {
            id: institute.id,
            name: institute.business_name,
            type: "institute",
          };
        }
        break;
      }
      case "review": {
        const { data: review } = await supabase
          .from("reviews")
          .select("id, comment")
          .eq("id", data.reported_id)
          .single();
        if (review) {
          reportedEntity = {
            id: review.id,
            name: review.comment
              ? review.comment.substring(0, 50) + "..."
              : "Avis",
            type: "review",
          };
        }
        break;
      }
      case "service": {
        const { data: service } = await supabase
          .from("services")
          .select("id, name")
          .eq("id", data.reported_id)
          .single();
        if (service) {
          reportedEntity = {
            id: service.id,
            name: service.name || "Service",
            type: "service",
          };
        }
        break;
      }
    }
  } catch (err) {
    console.error(
      `Error fetching reported entity for ${data.reported_type}:`,
      err,
    );
  }

  // Transform sender data
  const senderData = data.sender as any;
  const customerData = Array.isArray(senderData.customer)
    ? senderData.customer[0]
    : senderData.customer;
  const sender = {
    id: senderData.id,
    user_name: senderData.user_name,
    role: senderData.role,
    customer: customerData || null,
  };

  return {
    ...data,
    sender,
    reported_entity: reportedEntity,
  } as ReportWithRelations;
}

export async function updateReport(
  id: string,
  data: ReportUpdate,
): Promise<Report> {
  const supabase = createServiceRoleClient();
  const { data: result, error } = await supabase
    .from("reports")
    .update({
      ...data,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return result as Report;
}

export async function deleteReport(id: string): Promise<void> {
  const supabase = createServiceRoleClient();
  const { error } = await supabase.from("reports").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}
