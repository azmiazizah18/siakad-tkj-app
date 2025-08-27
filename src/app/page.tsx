
"use client";

import { useState } from "react";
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
import { useMounted } from "@/hooks/use-mounted";
import { Skeleton } from "@/components/ui/skeleton";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginForm() {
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
    try {
      await authenticate(data);
    } catch (error) {
      // This is a special case to handle the NEXT_REDIRECT error
      // thrown by the redirect() function. We need to re-throw it
      // to allow Next.js to handle the redirection.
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
    } finally {
      setIsLoading(false);
    }
  };

  return (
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
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="you@example.com"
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
      <CardFooter className="flex-col gap-4 pt-4">
        <div className="text-center text-sm">
          Don't have an account?{" "}
          <Link href="/signup" className="text-primary hover:underline">
            Sign Up
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}

function LoginFormSkeleton() {
  return (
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
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-10 w-full" />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Skeleton className="h-10 w-full" />
      </CardFooter>
       <div className="pb-6 px-6 text-center text-sm">
        <Skeleton className="h-4 w-1/2 mx-auto" />
      </div>
    </Card>
  )
}


export default function LoginPage() {
  const { isMounted } = useMounted();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-blue-50 p-4 font-body">
      {isMounted ? <LoginForm /> : <LoginFormSkeleton />}
    </main>
  );
}
