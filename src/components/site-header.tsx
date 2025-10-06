import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { IconBell, IconNotification } from "@tabler/icons-react";
import { Input } from "./ui/input";

export function SiteHeader() {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />

        <div className="ml-auto flex items-center gap-2">
          <Input placeholder="Rechercher..." className="bg-white" />
          <Button variant="outline" size="icon" className="bg-white">
            <IconBell className="size-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
