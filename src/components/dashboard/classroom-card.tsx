
"use client";

import Image from "next/image";
import type { Classroom } from "@/lib/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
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
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { useToast } from "@/hooks/use-toast";

interface ClassroomCardProps {
  classroom: Classroom;
  onEdit?: () => void;
  onArchive?: () => void;
  // Add other handlers as needed
}

export function ClassroomCard({ classroom, onEdit, onArchive }: ClassroomCardProps) {
  const { toast } = useToast();

  const showNotImplementedToast = (feature: string) => {
    toast({ title: "Fitur Dalam Pengembangan", description: `Fungsionalitas "${feature}" akan segera hadir.` });
  };
  
  // Use passed handlers if they exist, otherwise use the toast.
  const handleEdit = onEdit ?? (() => showNotImplementedToast('Edit'));
  const handleArchive = onArchive ?? (() => showNotImplementedToast('Archive'));

  return (
    <Card className="flex flex-col overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="p-0 relative h-32">
        <Image
          src={classroom.imageUrl}
          alt={`Gambar header untuk kelas ${classroom.className}`}
          fill
          style={{ objectFit: 'cover' }}
          data-ai-hint={classroom.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 p-4">
          <Link href="#" className="hover:underline">
            <h3 className="text-xl font-bold text-white truncate">
              {classroom.className}
            </h3>
            <p className="text-sm text-gray-200">{classroom.courseName}</p>
          </Link>
        </div>
         <div className="absolute top-2 right-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-white hover:bg-black/20 hover:text-white h-8 w-8">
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
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4">
         <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                    <AvatarImage src={`https://i.pravatar.cc/40?u=${classroom.lecturerName}`} alt={classroom.lecturerName} data-ai-hint="lecturer avatar"/>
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
