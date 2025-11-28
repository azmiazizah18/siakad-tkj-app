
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
import { Loader2, BookOpen, Eye, EyeOff } from "lucide-react";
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
  className: z.string().optional(),
}).refine(data => {
    // Make className required if the role is student
    if (data.role === 'student') {
        return !!data.className && data.className.length > 0;
    }
    return true;
}, {
    message: "Kelas tidak boleh kosong untuk siswa.",
    path: ["className"], // Specify the path of the error
});

type RegisterFormValues = z.infer<typeof registerSchema>;

interface RegisterDialogProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onSwitchToLogin: () => void;
}

export function RegisterDialog({ isOpen, onOpenChange, onSwitchToLogin }: RegisterDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "student",
      className: "",
    },
  });

  const role = form.watch("role");

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    try {
        // Construct the data to be sent, excluding className if not a student
        const userData = {
            ...data,
            className: data.role === 'student' ? data.className : undefined,
        };
      await registerUser(userData);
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
                    Daftar untuk mulai mengelola sekolah Anda.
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
                        <div className="relative">
                            <FormControl>
                            <Input
                                type={showPassword ? "text" : "password"}
                                placeholder="Buat password Anda"
                                {...field}
                                disabled={isLoading}
                                className="pr-10"
                            />
                            </FormControl>
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground"
                                disabled={isLoading}
                            >
                                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                            </button>
                        </div>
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

                {role === 'student' && (
                    <FormField
                        control={form.control}
                        name="className"
                        render={({ field }) => (
                        <FormItem>
                        <FormLabel>Kelas</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger disabled={isLoading}>
                                <SelectValue placeholder="Pilih kelas Anda" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <SelectItem value="X TKJ 1">X TKJ 1</SelectItem>
                            <SelectItem value="X TKJ 2">X TKJ 2</SelectItem>
                            <SelectItem value="XI TKJ 1">XI TKJ 1</SelectItem>
                            <SelectItem value="XI TKJ 2">XI TKJ 2</SelectItem>
                            <SelectItem value="XII TKJ 1">XII TKJ 1</SelectItem>
                            <SelectItem value="XII TKJ 2">XII TKJ 2</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                )}

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Daftar
                </Button>
              </form>
            </Form>
            
            <DialogFooter className="text-sm text-muted-foreground pt-4 mt-4 border-t w-full flex-row justify-center items-center">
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

    