
import LoginPage from '@/app/auth/login/page';
import { NextResponse } from 'next/server';

export async function GET(response:NextResponse) {
  return LoginPage;
}

