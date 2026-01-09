'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Header } from '@/components/header';
import { FilePlus2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-2xl text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-50 tracking-tight font-headline">
            Welcome to MediSync Pro
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Streamline your clinical workflow with AI-powered discharge summaries.
            Create, manage, and sync patient records effortlessly.
          </p>
          <div className="mt-10">
            <Card className="text-left shadow-lg">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <FilePlus2 className="w-6 h-6" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">
                      New Discharge Summary
                    </CardTitle>
                    <CardDescription className="mt-1">
                      Start from scratch to create a detailed and comprehensive
                      discharge summary for your patient.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Link href="/discharge-summary/new" passHref>
                  <Button size="lg" className="w-full">
                    Create New Summary
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
