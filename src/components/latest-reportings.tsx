import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "./ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { MoreHorizontal } from "lucide-react";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { IconFlag, IconReport } from "@tabler/icons-react";

type Props = {};

export default function LatestReportings({}: Props) {
  return (
    <Card className="border-none shadow-sm gap-0 rounded-3xl">
      <CardHeader>
        <CardTitle className="text-lg">
          <div className="flex items-center gap-2">
            <span className="bg-pink-100 rounded-md p-1">
              <IconFlag className="size-5 text-pink-500" />
            </span>
            Signalements
          </div>
        </CardTitle>
        <CardAction>
          <Button variant="link" size="sm">
            Voir tout
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-1">
          <Item className="px-0">
            <ItemMedia>
              <Avatar className="size-10">
                <AvatarImage src="https://github.com/evilrabbit.png" />
                <AvatarFallback>ER</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>
                <div className="flex items-center gap-2">
                  <div className="font-medium">Signalement de No show</div>

                  <Badge>en attente</Badge>
                </div>
              </ItemTitle>
              <ItemDescription>Il y a 2 jours</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="outline" size="icon">
                <MoreHorizontal />
              </Button>
            </ItemActions>
          </Item>

          <Separator />

          <Item className="px-0">
            <ItemMedia>
              <Avatar className="size-10">
                <AvatarImage src="https://github.com/evilrabbit.png" />
                <AvatarFallback>ER</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>
                <div className="flex items-center gap-2">
                  <div className="font-medium">Signalement de No show</div>

                  <Badge>en attente</Badge>
                </div>
              </ItemTitle>
              <ItemDescription>Il y a 2 jours</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="outline" size="icon">
                <MoreHorizontal />
              </Button>
            </ItemActions>
          </Item>
        </div>
      </CardContent>
    </Card>
  );
}
