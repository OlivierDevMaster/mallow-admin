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
import { IconMailDown } from "@tabler/icons-react";

type Props = {};

export default function LatestServiceRequests({}: Props) {
  return (
    <Card className="border-none shadow-sm gap-0 h-full rounded-3xl">
      <CardHeader>
        <CardTitle className="text-lg">
          <div className="flex items-center gap-2">
            <span className="bg-pink-100 rounded-md p-1">
              <IconMailDown className="size-5 text-pink-500" />
            </span>
            Demandes
          </div>
        </CardTitle>
        <CardAction>
          <Button variant="link" size="sm">
            Voir tout
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-6">
          <Item className="px-0">
            <ItemMedia>
              <Avatar className="size-10">
                <AvatarImage src="https://github.com/evilrabbit.png" />
                <AvatarFallback>ER</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle className="line-clamp-1">
                J'aimerais ajouter une catégorie "Jardinage"
              </ItemTitle>
              <ItemDescription>
                <Badge>en attente</Badge>
              </ItemDescription>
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
