"use client";

import {
  IconCalendarCheck,
  IconCurrencyEuro,
  IconMoneybag,
  IconTrendingDown,
  IconTrendingUp,
  IconUsers,
} from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Building2 } from "lucide-react";
import { useGetMetrics } from "../hooks/queries";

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

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="px-6">
      <div className="*:data-[slot=card]:border-none *:data-[slot=card]:rounded-3xl *:data-[slot=card]:bg-white *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:shadow-sm @xl/main:grid-cols-2 @5xl/main:grid-cols-3">
        <Card className="@container/card  gap-4">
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
        <Card className="@container/card  gap-4">
          <CardHeader>
            <CardDescription>
              <CardDescription className="flex items-center justify-between">
                <span>Instituts</span>
                <span className="p-1 bg-pink-100 rounded-lg">
                  <Building2 className="size-5 text-pink-500" />
                </span>
              </CardDescription>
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
        <Card className="@container/card  gap-4">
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
              {getChangeText(data?.clients?.changePercentage ?? 0)}% par rapport
              au mois dernier
            </div>
          </CardFooter>
        </Card>
        {/* <Card className="@container/card gap-4">
          <CardHeader>
            <CardDescription className="flex items-center justify-between">
              <span>Revenues</span>
              <span className="p-1 bg-pink-100 rounded-lg">
                <IconCurrencyEuro className="size-5 text-pink-500" />
              </span>
            </CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {data?.revenues?.value}%
            </CardTitle>
          </CardHeader>
          <CardFooter className="flex-col items-start text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium text-gray-600">
              {getChangeText(data?.revenues?.changePercentage ?? 0)}% par
              rapport au mois dernier
            </div>
          </CardFooter>
        </Card> */}
      </div>
    </div>
  );
}
