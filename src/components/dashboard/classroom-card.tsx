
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
import { MoreVertical, Users, Folder, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";

interface ClassroomCardProps {
  classroom: Classroom;
}

export function ClassroomCard({ classroom }: ClassroomCardProps) {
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
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4"/>
          <span>{classroom.studentCount} Siswa</span>
        </div>
         <div className="flex items-center gap-3 mt-4">
            <Avatar className="h-8 w-8">
                <AvatarImage src={`https://i.pravatar.cc/40?u=${classroom.lecturerName}`} alt={classroom.lecturerName} data-ai-hint="lecturer avatar"/>
                <AvatarFallback>{classroom.lecturerName.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium text-foreground">{classroom.lecturerName}</span>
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
            
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary h-8 w-8">
                            <MoreVertical className="h-5 w-5" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>Ubah</DropdownMenuItem>
                        <DropdownMenuItem>Salin</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                            Arsipkan
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </TooltipProvider>
      </CardFooter>
    </Card>
  );
}
