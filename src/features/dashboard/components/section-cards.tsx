"use client";

import { IconCalendarCheck, IconUsers } from "@tabler/icons-react";
import { Building2 } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetMetrics } from "../hooks/queries";

// Reusable Skeleton Card to match your design
function CardSkeleton() {
  return (
    <Card className="@container/card gap-4">
      <CardHeader>
        <CardDescription className="flex items-center justify-between">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-8 rounded-lg" />
        </CardDescription>
        <CardTitle className="mt-2">
          <Skeleton className="h-9 w-20" />
        </CardTitle>
      </CardHeader>
      <CardFooter>
        <Skeleton className="h-4 w-full" />
      </CardFooter>
    </Card>
  );
}

function getChangeSign(value: number) {
  if (value > 0) return "+";
  if (value < 0) return "-";
  return null;
}

function getChangeText(value: number) {
  if (value > 0) return getChangeSign(value) + value.toString();
  if (value < 0) return getChangeSign(value) + Math.abs(value).toString();
  return "—";
}

export function SectionCards() {
  const { data, isLoading, error } = useGetMetrics();

  if (error)
    return <div className="px-6 text-red-500">Error: {error.message}</div>;

  return (
    <div className="px-6">
      <div className="*:data-[slot=card]:border-none *:data-[slot=card]:rounded-3xl *:data-[slot=card]:bg-white *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:shadow-sm @xl/main:grid-cols-2 @5xl/main:grid-cols-3">
        {isLoading ? (
          <>
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </>
        ) : (
          <>
            {/* Réservations */}
            <Card className="@container/card gap-4">
              <CardHeader>
                <CardDescription className="flex items-center justify-between">
                  <span>Réservations</span>
                  <span className="p-1 bg-pink-100 rounded-lg">
                    <IconCalendarCheck className="size-5 text-pink-500" />
                  </span>
                </CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                  {data?.bookings?.value}
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start text-sm">
                <div className="line-clamp-1 flex gap-2 font-medium text-gray-600">
                  {getChangeText(data?.bookings?.changePercentage ?? 0)}% par
                  rapport au mois dernier
                </div>
              </CardFooter>
            </Card>

            {/* Instituts */}
            <Card className="@container/card gap-4">
              <CardHeader>
                <CardDescription className="flex items-center justify-between">
                  <span>Instituts</span>
                  <span className="p-1 bg-pink-100 rounded-lg">
                    <Building2 className="size-5 text-pink-500" />
                  </span>
                </CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                  {data?.institutes?.value}
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start text-sm">
                <div className="line-clamp-1 flex gap-2 font-medium text-gray-600">
                  {getChangeText(data?.institutes?.changePercentage ?? 0)}% par
                  rapport au mois dernier
                </div>
              </CardFooter>
            </Card>

            {/* Clients */}
            <Card className="@container/card gap-4">
              <CardHeader>
                <CardDescription className="flex items-center justify-between">
                  <span>Clients</span>
                  <span className="p-1 bg-pink-100 rounded-lg">
                    <IconUsers className="size-5 text-pink-500" />
                  </span>
                </CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                  {data?.clients?.value}
                </CardTitle>
              </CardHeader>
              <CardFooter className="flex-col items-start text-sm">
                <div className="line-clamp-1 flex gap-2 font-medium text-gray-600">
                  {getChangeText(data?.clients?.changePercentage ?? 0)}% par
                  rapport au mois dernier
                </div>
              </CardFooter>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
