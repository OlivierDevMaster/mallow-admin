import { ChartAreaInteractive } from "@/features/dashboard/components/appointment-chart";
import { SectionCards } from "@/features/dashboard/components/section-cards";

export default function Page() {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <h1 className="text-2xl font-bold px-6">Tableau de bord</h1>
      <SectionCards />
      <div className="px-4 lg:px-6">
        <ChartAreaInteractive />
      </div>
    </div>
  );
}
