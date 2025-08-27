"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PlusCircle, Search, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { mockLecturers } from "@/lib/mock-data";

export default function LecturerRecordsPage() {
  return (
    <div className="container mx-auto py-4">
      <PageHeader title="Data Guru" description="Kelola data dan informasi guru.">
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Tambah Guru
        </Button>
      </PageHeader>
      
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Cari guru berdasarkan nama..." className="pl-10" />
        </div>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Nama</TableHead>
              <TableHead>Mata Pelajaran Utama</TableHead>
              <TableHead>Tanggal Perekrutan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead><span className="sr-only">Aksi</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockLecturers.map((lecturer) => (
              <TableRow key={lecturer.id}>
                <TableCell className="font-medium">{lecturer.id}</TableCell>
                <TableCell>
                  <div className="font-medium">{lecturer.name}</div>
                  <div className="text-sm text-muted-foreground">{lecturer.email}</div>
                </TableCell>
                <TableCell>{lecturer.subject}</TableCell>
                <TableCell>{lecturer.hireDate}</TableCell>
                <TableCell>
                  <Badge variant={lecturer.status === 'Active' ? 'default' : 'secondary'} className={lecturer.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-gray-100 text-gray-800'}>
                    {lecturer.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Lihat Detail</DropdownMenuItem>
                      <DropdownMenuItem>Ubah</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Hapus</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
