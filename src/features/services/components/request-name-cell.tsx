"use client";

import { Button } from "@/components/ui/button";
import type { ServiceCategoryRequest } from "../types";

interface RequestNameCellProps {
  item: ServiceCategoryRequest;
  onView: (item: ServiceCategoryRequest) => void;
}

export function RequestNameCell({ item, onView }: RequestNameCellProps) {
  return (
    <Button
      variant="link"
      className="text-foreground w-fit px-0 text-left"
      onClick={() => onView(item)}
    >
      {item.name}
    </Button>
  );
}
