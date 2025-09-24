
"use client";

import { useState, useEffect } from "react";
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
import { Loader2, GraduationCap, ArrowRight } from "lucide-react";
import Link from "next/link";
import { authenticate } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z
    .string()
    .min(1, { message: "Password tidak boleh kosong." }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginPageContent() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    // Clear any previous user session on mount
    if (typeof window !== 'undefined') {
      localStorage.removeItem('loggedInUser');
    }
  }, [])

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('loggedInUser', data.email);
    }

    try {
      await authenticate(data);
    } catch (error) {
      if (error instanceof Error && error.message === 'NEXT_REDIRECT') {
          throw error;
      }
      
      if (error instanceof Error) {
        toast({
          variant: "destructive",
          title: "Login Gagal",
          description: error.message,
        });
      }
      if (typeof window !== 'undefined') {
        localStorage.removeItem('loggedInUser');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#343a40] p-4 font-body text-white">
      <div className="w-full max-w-4xl rounded-lg bg-[#2c3e50] p-8 md:p-12 shadow-2xl">
        <div className="flex flex-col md:flex-row items-center gap-8">

          {/* Left Side: Info */}
          <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
            <div className="flex justify-center md:justify-start items-center gap-3">
              <GraduationCap className="h-12 w-12 text-yellow-400" />
              <div>
                <h1 className="text-3xl font-bold text-white">SIAKAD TKJ</h1>
                <p className="text-lg text-gray-300">Sistem Informasi Akademik Terpadu</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm">
             Sistem Informasi Akademik (SIAKAD) adalah sistem manajemen berbasis web yang dirancang untuk dosen dan siswa. Program ini memanfaatkan teknologi internet (online) untuk memfasilitasi pengalaman belajar yang fleksibel tanpa batasan ruang dan waktu, memungkinkan pendidikan 'kapan saja di mana saja'.
            </p>
             <Link href="/signup" passHref>
               <Button variant="outline" className="w-full md:w-auto bg-transparent border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black">
                Belum punya akun? Daftar
              </Button>
            </Link>
          </div>

          {/* Right Side: Login Form */}
          <div className="w-full md:w-1/2">
            <div className="p-8 rounded-lg bg-[#34495e]">
              <h2 className="text-2xl font-bold mb-6 text-center">Login Akun</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="you@gmail.com"
                            {...field}
                            disabled={isLoading}
                             className="bg-[#2c3e50] border-gray-600 text-white focus:ring-cyan-500"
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
                             className="bg-[#2c3e50] border-gray-600 text-white focus:ring-cyan-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700" disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Login'}
                    {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
                  </Button>
                </form>
              </Form>
            </div>
          </div>

        </div>
      </div>
       <footer className="mt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} SIAKAD TKJ. Dibuat untuk SMKN 1 Karawang.</p>
        </footer>
    </main>
  );
}

export default function Page() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#343a40] p-4">
        <Skeleton className="h-[450px] w-full max-w-4xl rounded-lg bg-[#2c3e50]" />
      </main>
    )
  }

  return <LoginPageContent />;
}
