import { ReportsDataTable } from "@/components/reports-data-table";
import { Card, CardContent } from "@/components/ui/card";

import signalementsData from "./data.json";

export default function SignalementsPage() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <h1 className="text-2xl font-bold px-6">Signalements</h1>
      <div className="px-4 lg:px-6">
        <Card className="border-none shadow-sm rounded-3xl">
          <CardContent>
            <ReportsDataTable data={signalementsData} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
