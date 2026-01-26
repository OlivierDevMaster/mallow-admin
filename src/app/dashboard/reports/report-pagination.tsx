import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

type Props = {
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  setCurrentPage: Dispatch<SetStateAction<number>>;
};

export default function ReportPagination({
  currentPage,
  totalPages,
  totalRecords,
  setCurrentPage,
}: Props) {
  return (
    <div className="flex items-center justify-between px-2 py-4">
      <div className="text-sm text-gray-700">
        Page {currentPage} sur {totalPages} ({totalRecords} signalement
        {totalRecords > 1 ? "s" : ""})
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
        >
          <ChevronLeft className="h-4 w-4" />
          Précédent
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            setCurrentPage((prev) => Math.min(totalPages, prev + 1))
          }
          disabled={currentPage === totalPages}
        >
          Suivant
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
