
"use client";

import type { Classroom } from "@/lib/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreVertical, Users, Folder, TrendingUp, Edit, Copy, Move, Link2, Archive } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { useToast } from "@/hooks/use-toast";

interface ClassroomCardProps {
  classroom: Classroom;
  onEdit?: () => void;
  onArchive?: () => void;
}

export function ClassroomCard({ classroom, onEdit, onArchive }: ClassroomCardProps) {
  const { toast } = useToast();

  const showNotImplementedToast = (feature: string) => {
    toast({ title: "Fitur Dalam Pengembangan", description: `Fungsionalitas "${feature}" akan segera hadir.` });
  };
  
  const handleEdit = onEdit ?? (() => showNotImplementedToast('Edit'));
  const handleArchive = onArchive ?? (() => showNotImplementedToast('Archive'));

  return (
    <Card className="flex flex-col overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader className="flex flex-row items-start justify-between p-4">
        <div>
          <Link href="#" className="hover:underline">
            <CardTitle className="text-lg font-bold">{classroom.className}</CardTitle>
          </Link>
          <CardDescription className="text-sm">{classroom.courseName}</CardDescription>
        </div>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:bg-muted h-8 w-8 -mt-2 -mr-2">
                    <MoreVertical className="h-5 w-5" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => showNotImplementedToast('Move')}>
                  <Move className="mr-2 h-4 w-4"/> Move
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => showNotImplementedToast('Copy invite link')}>
                  <Link2 className="mr-2 h-4 w-4"/> Copy invite link
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={handleEdit}>
                  <Edit className="mr-2 h-4 w-4"/> Edit
                </DropdownMenuItem>
                 <DropdownMenuItem onSelect={() => showNotImplementedToast('Copy')}>
                  <Copy className="mr-2 h-4 w-4"/> Copy
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive" onSelect={handleArchive}>
                  <Archive className="mr-2 h-4 w-4"/> Archive
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="flex-grow p-4 pt-0">
         <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                    <AvatarFallback>{classroom.lecturerName.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium text-foreground">{classroom.lecturerName}</span>
            </div>
             <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4"/>
                <span>{classroom.studentCount}</span>
            </div>
        </div>
      </CardContent>
      <CardFooter className="border-t p-2 bg-muted/50">
        <TooltipProvider>
            <div className="flex w-full justify-end items-center gap-1">
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                            <Link href="/dashboard/lecturer/grading">
                                <TrendingUp className="h-5 w-5" />
                                <span className="sr-only">Buka Penilaian</span>
                            </Link>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Buka Penilaian</p>
                    </TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                            <Link href="#" target="_blank">
                                <Folder className="h-5 w-5" />
                                <span className="sr-only">Buka Folder Kelas</span>
                            </Link>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Buka Folder Kelas</p>
                    </TooltipContent>
                </Tooltip>
            </div>
        </TooltipProvider>
      </CardFooter>
    </Card>
  );
}
