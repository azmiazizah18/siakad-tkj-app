'use server';

import { users } from '@/lib/users';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function authenticate(formData: unknown) {
  const validatedFields = loginSchema.safeParse(formData);

  if (!validatedFields.success) {
    throw new Error('Invalid email or password format.');
  }

  const { email, password } = validatedFields.data;
  const user = users.find((u) => u.email === email);

  if (!user || user.password !== password) {
    throw new Error('Invalid credentials. Please try again.');
  }

  let redirectUrl = '/';
  switch (user.role) {
    case 'admin':
      redirectUrl = '/dashboard/admin';
      break;
    case 'lecturer':
      redirectUrl = '/dashboard/lecturer';
      break;
    case 'student':
      redirectUrl = '/dashboard/student';
      break;
  }

  redirect(redirectUrl);
}
