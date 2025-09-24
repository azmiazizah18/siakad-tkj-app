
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Loader2, GraduationCap, ArrowRight } from "lucide-react";
import Link from "next/link";
import { registerUser } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";

const registerSchema = z.object({
  name: z.string().min(3, { message: "Nama harus memiliki setidaknya 3 karakter." }),
  email: z.string().email({ message: "Format email tidak valid." }),
  password: z
    .string()
    .min(6, { message: "Password harus memiliki setidaknya 6 karakter." }),
  role: z.enum(["admin", "lecturer", "student"], { required_error: "Anda harus memilih peran." }),
});

type RegisterFormValues = z.infer<typeof registerSchema>;


export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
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
    } catch (error) {
      if (error instanceof Error) {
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
     <main className="flex min-h-screen flex-col items-center justify-center bg-[#343a40] p-4 font-body text-white">
      <div className="w-full max-w-md rounded-lg bg-[#2c3e50] p-8 shadow-2xl">
         <div className="text-center mb-6">
            <div className="flex justify-center items-center gap-3 mb-4">
              <GraduationCap className="h-10 w-10 text-yellow-400" />
              <div>
                <h1 className="text-2xl font-bold text-white">Buat Akun Baru</h1>
                <p className="text-md text-gray-300">SIAKAD TKJ - SMKN 1 Karawang</p>
              </div>
            </div>
          </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Lengkap</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Budi Sanjaya"
                        {...field}
                        disabled={isLoading}
                        className="bg-[#34495e] border-gray-600 text-white focus:ring-cyan-500"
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
                        placeholder="anda@gmail.com"
                        {...field}
                        disabled={isLoading}
                        className="bg-[#34495e] border-gray-600 text-white focus:ring-cyan-500"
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
                        placeholder="••••••••"
                        {...field}
                        disabled={isLoading}
                        className="bg-[#34495e] border-gray-600 text-white focus:ring-cyan-500"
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
                  <FormItem className="space-y-3">
                    <FormLabel>Pilih peran Anda</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex items-center space-x-4"
                        disabled={isLoading}
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="student" id="student" />
                          </FormControl>
                          <FormLabel htmlFor="student" className="font-normal text-gray-200">
                            Siswa
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="lecturer" id="lecturer"/>
                          </FormControl>
                          <FormLabel htmlFor="lecturer" className="font-normal text-gray-200">
                            Guru
                          </FormLabel>
                        </FormItem>
                         <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="admin" id="admin"/>
                          </FormControl>
                          <FormLabel htmlFor="admin" className="font-normal text-gray-200">
                            Admin
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Buat Akun
            </Button>

             <div className="text-center text-sm text-gray-400 pt-4 border-t border-gray-700">
                Sudah punya akun?{" "}
                <Link href="/login" className="text-yellow-400 hover:underline">
                  Login di sini
                </Link>
              </div>
          </form>
        </Form>
      </div>
    </main>
  );
}
