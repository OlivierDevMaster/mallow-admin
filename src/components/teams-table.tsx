"use client";

import { IconEdit, IconTrash, IconUserPlus } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { TeamMember } from "@/types/teams";

interface TeamsListProps {
  data: TeamMember[];
  onEdit: (member: TeamMember) => void;
  onDelete: (id: number) => void;
  onCreate: () => void;
}

const roleLabels = {
  admin: "Administrateur",
  moderator: "Modérateur",
  viewer: "Observateur",
};

const statusLabels = {
  active: "Actif",
  inactive: "Inactif",
};

const roleColors = {
  admin: "destructive",
  moderator: "default",
  viewer: "secondary",
} as const;

const statusColors = {
  active: "default",
  inactive: "secondary",
} as const;

export function TeamsList({
  data,
  onEdit,
  onDelete,
  onCreate,
}: TeamsListProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Membres de l'équipe</h3>
        <Button onClick={onCreate} className="flex items-center gap-2">
          <IconUserPlus className="size-4" />
          Ajouter un membre
        </Button>
      </div>

      <div className="grid gap-4">
        {data.map((member) => (
          <Card key={member.id} className="p-4">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="size-12">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-1">
                    <div className="font-medium text-lg">{member.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {member.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={roleColors[member.role]}>
                        {roleLabels[member.role]}
                      </Badge>
                      <Badge variant={statusColors[member.status]}>
                        {statusLabels[member.status]}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right text-sm text-muted-foreground">
                    <div>
                      Ajouté le{" "}
                      {new Date(member.createdAt).toLocaleDateString("fr-FR")}
                    </div>
                    <div>
                      {member.lastLogin
                        ? `Dernière connexion: ${new Date(
                            member.lastLogin
                          ).toLocaleDateString("fr-FR")}`
                        : "Jamais connecté"}
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit(member)}>
                        <IconEdit className="size-4 mr-2" />
                        Modifier
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onDelete(member.id)}
                        className="text-destructive"
                      >
                        <IconTrash className="size-4 mr-2" />
                        Supprimer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
