

"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2, GraduationCap } from "lucide-react";
import Link from "next/link";
import { authenticate } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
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

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    // In a real app, use a proper auth context/session management
    // For this prototype, we use localStorage to simulate a logged-in user session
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
          title: "Login Failed",
          description: error.message,
        });
      }
      // Clear the simulated session on failure
      if (typeof window !== 'undefined') {
        localStorage.removeItem('loggedInUser');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <Card className="w-full max-w-md rounded-2xl shadow-xl border-gray-200/50">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex items-center justify-center gap-3">
            <GraduationCap className="h-10 w-10 text-primary" />
            <div className="text-left">
              <CardTitle className="tracking-tight text-foreground">SIAKAD TKJ</CardTitle>
              <CardDescription>SMKN 1 Karawang</CardDescription>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Sign in to your account</p>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <Alert className="text-sm">
                <Info className="h-4 w-4" />
                <AlertTitle>Demo Akun Guru</AlertTitle>
                <AlertDescription>
                  Email: <span className="font-semibold">dedi.s@gmail.com</span><br/>
                  Password: <span className="font-semibold">password123</span>
                </AlertDescription>
              </Alert>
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
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Sign In
              </Button>
            </CardFooter>
          </form>
        </Form>
        <CardFooter className="flex-col gap-4 pt-4 border-t">
          <div className="text-center text-sm">
            Don't have an account?{" "}
            <Link href="/signup" className="text-primary hover:underline">
              Sign Up
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}


export default function LoginPage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Clear any previous simulated session on load
    if (typeof window !== 'undefined') {
      localStorage.removeItem('loggedInUser');
    }
  }, []);

  if (!isMounted) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-blue-50 p-4 font-body">
        <Skeleton className="h-[550px] w-full max-w-md rounded-2xl" />
      </main>
    )
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-blue-50 p-4 font-body">
      <LoginPageContent />
    </main>
  );
}
