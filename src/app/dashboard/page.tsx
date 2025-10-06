import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";

import data from "./data.json";
import LatestReportings from "@/components/latest-reportings";
import LatestServiceRequests from "@/components/latest-service-requests";

export default function Page() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <h1 className="text-2xl font-bold px-6">Tableau de bord</h1>
      <SectionCards />
      <div className="px-4 lg:px-6">
        <ChartAreaInteractive />
      </div>
      <div className="grid grid-cols-5 px-6 gap-4 w-full">
        <div className="col-span-3">
          <LatestReportings />
        </div>
        <div className="col-span-2">
          <LatestServiceRequests />
        </div>
      </div>
    </div>
  );
}
