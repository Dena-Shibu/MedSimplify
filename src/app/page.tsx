'use client';

import { Logo } from '@/components/logo';
import { ReportAnalyzer } from '@/components/report-analyzer';
import { ReportComparison } from '@/components/report-comparison';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UserNav } from '@/components/user-nav';
import { useUser } from '@/firebase';

export default function Home() {
  const { user } = useUser();

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        <Logo />
        <div className="ml-auto flex items-center gap-4">
          {user && <UserNav user={user} />}
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:p-8">
        <div className="mx-auto grid w-full max-w-4xl gap-2">
          <h1 className="font-headline text-3xl font-bold leading-tight tracking-tighter md:text-4xl">
            Welcome to MedSimplify
          </h1>
          <p className="text-muted-foreground md:text-lg">
            Get simplified explanations of your medical reports. Paste your report text below to get started.
          </p>
        </div>
        <Tabs defaultValue="explain" className="mx-auto w-full max-w-4xl">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="explain">Explain Report</TabsTrigger>
            <TabsTrigger value="compare">Compare Reports</TabsTrigger>
          </TabsList>
          <TabsContent value="explain">
            <ReportAnalyzer />
          </TabsContent>
          <TabsContent value="compare">
            <ReportComparison />
          </TabsContent>
        </Tabs>
      </main>
      <footer className="mt-auto py-6 text-center text-sm text-muted-foreground">
        Built with AI for educational purposes. Always consult a healthcare professional for medical advice.
      </footer>
    </div>
  );
}
