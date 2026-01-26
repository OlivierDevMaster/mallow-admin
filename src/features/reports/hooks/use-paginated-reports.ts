import { useState } from "react";
import { useReports } from "./queries";
import { GetReportsParams } from "../apis";

const limit = 10;

export function usePaginatedReports() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<GetReportsParams["status"]>();
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading, error } = useReports({
    status: statusFilter,
    limit,
    offset: (currentPage - 1) * limit,
  });
  const totalRecords = data?.count || 0;
  const totalPages = totalRecords ? Math.ceil(totalRecords / 10) : 0;

  return {
    // state
    reports: data?.data || [],
    isLoading,
    error,
    currentPage,
    totalRecords,
    totalPages,
    statusFilter,
    searchQuery,

    // actions
    setCurrentPage,
    setStatusFilter,
    setSearchQuery,
  };
}

export function usePendingReportsCount() {
  const { data } = useReports({
    status: "pending",
    limit: 1,
    offset: 0,
  });

  return data?.count || 0;
}
