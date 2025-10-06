import { ServiceCategoriesTable } from "@/components/service-categories-table";
import { Card, CardContent } from "@/components/ui/card";
import { serviceCategorySchema } from "@/types/service-categories";
import data from "./data.json";

export default function ServiceCategoriesPage() {
  const serviceCategories = data.map((item) =>
    serviceCategorySchema.parse(item)
  );

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">
            Demandes de nouvelles catégories de services
          </h2>
          <p className="text-muted-foreground">
            Gérez les demandes de nouvelles catégories de services soumises par
            les salons partenaires
          </p>
        </div>
      </div>
      <Card className="border-none shadow-sm rounded-3xl">
        <CardContent>
          <ServiceCategoriesTable data={serviceCategories} />
        </CardContent>
      </Card>
    </div>
  );
}
