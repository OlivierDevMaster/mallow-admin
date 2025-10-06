"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { IconUsers } from "@tabler/icons-react";
import { TeamsList } from "@/components/teams-table";
import { TeamMemberForm } from "@/components/team-member-form";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { TeamMember, teamMemberSchema } from "@/types/teams";
import teamsData from "./data.json";

export default function TeamsPage() {
  const [members, setMembers] = useState<TeamMember[]>(
    teamsData.map((item) => teamMemberSchema.parse(item))
  );
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [memberToDelete, setMemberToDelete] = useState<number | null>(null);

  const handleCreate = () => {
    setSelectedMember(null);
    setIsCreateOpen(true);
  };

  const handleEdit = (member: TeamMember) => {
    setSelectedMember(member);
    setIsEditOpen(true);
  };

  const handleDelete = (id: number) => {
    setMemberToDelete(id);
    setIsDeleteOpen(true);
  };

  const handleCreateSubmit = (data: any) => {
    const newMember: TeamMember = {
      id: Math.max(...members.map((m) => m.id)) + 1,
      ...data,
      avatar: `https://github.com/${data.name
        .toLowerCase()
        .replace(/\s+/g, "")}.png`,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setMembers([...members, newMember]);
    setIsCreateOpen(false);
  };

  const handleEditSubmit = (data: any) => {
    if (!selectedMember) return;

    const updatedMembers = members.map((member) =>
      member.id === selectedMember.id ? { ...member, ...data } : member
    );
    setMembers(updatedMembers);
    setIsEditOpen(false);
    setSelectedMember(null);
  };

  const handleDeleteConfirm = () => {
    if (memberToDelete === null) return;

    setMembers(members.filter((member) => member.id !== memberToDelete));
    setIsDeleteOpen(false);
    setMemberToDelete(null);
  };

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      <h1 className="text-2xl font-bold px-6">Équipes</h1>
      <div className="px-4 lg:px-6">
        <Card className="border-none shadow-sm rounded-3xl">
          <CardContent>
            <TeamsList
              data={members}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onCreate={handleCreate}
            />
          </CardContent>
        </Card>
      </div>

      {/* Create Member Dialog */}
      <TeamMemberForm
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onSubmit={handleCreateSubmit}
        title="Ajouter un membre"
        description="Ajoutez un nouveau membre à l'équipe d'administration."
      />

      {/* Edit Member Dialog */}
      <TeamMemberForm
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        onSubmit={handleEditSubmit}
        member={selectedMember}
        title="Modifier le membre"
        description="Modifiez les informations du membre de l'équipe."
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer le membre</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir supprimer ce membre de l'équipe ? Cette
              action ne peut pas être annulée.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
