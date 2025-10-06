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

export function SectionCards() {
  return (
    <div className="px-6">
      <div className="*:data-[slot=card]:border-none *:data-[slot=card]:rounded-3xl *:data-[slot=card]:bg-white *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:shadow-sm @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
        <Card className="@container/card  gap-4">
          <CardHeader>
            <CardDescription className="flex items-center justify-between">
              <span>Réservations</span>
              <span className="p-1 bg-pink-100 rounded-lg">
                <IconCalendarCheck className="size-5 text-pink-500" />
              </span>
            </CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              $1,250.00
            </CardTitle>
          </CardHeader>
          <CardFooter className="flex-col items-start text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium text-gray-600">
              +2.5% par rapport au mois dernier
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
              1,234
            </CardTitle>
          </CardHeader>
          <CardFooter className="flex-col items-start text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium text-gray-600">
              +2.5% par rapport au mois dernier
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
              45,678
            </CardTitle>
          </CardHeader>
          <CardFooter className="flex-col items-start text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium text-gray-600">
              +2.5% par rapport au mois dernier
            </div>
          </CardFooter>
        </Card>
        <Card className="@container/card gap-4">
          <CardHeader>
            <CardDescription className="flex items-center justify-between">
              <span>Revenues</span>
              <span className="p-1 bg-pink-100 rounded-lg">
                <IconCurrencyEuro className="size-5 text-pink-500" />
              </span>
            </CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              4.5%
            </CardTitle>
          </CardHeader>
          <CardFooter className="flex-col items-start text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium text-gray-600">
              +2.5% par rapport au mois dernier
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
