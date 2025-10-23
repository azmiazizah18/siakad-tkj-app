
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2, BookOpen } from "lucide-react";
import { registerUser } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const registerSchema = z.object({
  name: z.string().min(3, { message: "Nama harus memiliki setidaknya 3 karakter." }),
  email: z.string().email({ message: "Format email tidak valid." }),
  password: z
    .string()
    .min(6, { message: "Password harus memiliki setidaknya 6 karakter." }),
  role: z.enum(["student", "lecturer", "admin"], { required_error: "Anda harus memilih peran." }),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

interface RegisterDialogProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onSwitchToLogin: () => void;
}

export function RegisterDialog({ isOpen, onOpenChange, onSwitchToLogin }: RegisterDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "student",
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    try {
      await registerUser(data);
       toast({
        title: "Pendaftaran Berhasil (Simulasi)",
        description:
          "Akun telah disimulasikan. Silakan login dengan akun demo yang telah disediakan.",
      });
      onSwitchToLogin();
    } catch (error) {
      if (error instanceof Error && error.message !== 'NEXT_REDIRECT') {
        toast({
          variant: "destructive",
          title: "Pendaftaran Gagal",
          description: error.message,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
            <DialogHeader className="items-center text-center">
                <div className="p-3 bg-primary/10 rounded-full w-fit mb-2">
                    <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <DialogTitle className="text-2xl">Buat Akun Baru</DialogTitle>
                <DialogDescription>
                    Daftar untuk mulai mengelola kelas Anda.
                </DialogDescription>
            </DialogHeader>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 px-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nama Lengkap</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Masukkan nama lengkap Anda"
                            {...field}
                            disabled={isLoading}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Masukkan email Anda"
                            {...field}
                            disabled={isLoading}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input
                            type="password"
                            placeholder="Buat password Anda"
                            {...field}
                            disabled={isLoading}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                      <FormLabel>Daftar sebagai</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                          <SelectTrigger disabled={isLoading}>
                              <SelectValue placeholder="Pilih peran Anda" />
                          </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                          <SelectItem value="student">Siswa</SelectItem>
                          <SelectItem value="lecturer">Guru</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                          </SelectContent>
                      </Select>
                      <FormMessage />
                      </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Daftar Sekarang
                </Button>
              </form>
            </Form>
            
            <DialogFooter className="text-sm text-muted-foreground pt-4 mt-4 border-t w-full">
              <p>
                Sudah punya akun?{" "}
                <Button variant="link" className="p-0 h-auto" onClick={onSwitchToLogin}>
                  Masuk di sini
                </Button>
              </p>
            </DialogFooter>
        </DialogContent>
    </Dialog>
  );
}

// Default export renders null as the page is now a dialog
export default function SignUpPage() {
    return null;
}
