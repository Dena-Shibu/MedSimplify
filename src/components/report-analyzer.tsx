'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState, useMemo } from 'react';
import { Loader2, Sparkles, Upload, FileText, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { analyzeReportAction, extractTextAction } from '@/app/actions';
import type { ExplainMedicalReportOutput } from '@/ai/schemas/medical-report';
import { ReportExplanation } from './report-explanation';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Skeleton } from './ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label';

const formSchema = z.object({
  reportText: z.string().min(50, {
    message: 'Report text must be at least 50 characters to provide a meaningful analysis.',
  }),
});

export function ReportAnalyzer() {
  const [analysis, setAnalysis] = useState<ExplainMedicalReportOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      reportText: '',
    },
  });

  const handleFileChange = async (file: File | null) => {
    if (!file) return;

    setIsExtracting(true);
    setError(null);
    setAnalysis(null);
    setFileName(file.name);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const mediaDataUri = reader.result as string;
      const result = await extractTextAction({ mediaDataUri });
      if (result.success) {
        form.setValue('reportText', result.data.extractedText);
      } else {
        setError(result.error);
        setFileName(null);
      }
      setIsExtracting(false);
    };
    reader.onerror = () => {
        setError('Failed to read the file.');
        setIsExtracting(false);
        setFileName(null);
    }
  };


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    const result = await analyzeReportAction(values);

    if (result.success) {
      setAnalysis(result.data);
    } else {
      setError(result.error);
    }
    setIsLoading(false);
  }

  return (
    <div className="space-y-6">
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Explain Medical Report</CardTitle>
              <CardDescription>
                Provide your medical report using one of the methods below. Our AI assistant will provide a simplified, easy-to-understand explanation.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="text" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="text"><FileText className="mr-2 h-4 w-4" />Text</TabsTrigger>
                  <TabsTrigger value="pdf"><Upload className="mr-2 h-4 w-4" />PDF</TabsTrigger>
                  <TabsTrigger value="image"><ImageIcon className="mr-2 h-4 w-4" />Image</TabsTrigger>
                </TabsList>
                <TabsContent value="text" className="pt-4">
                  <FormField
                    control={form.control}
                    name="reportText"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="sr-only">Medical Report Text</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Paste your full medical report text here..."
                            rows={12}
                            {...field}
                            disabled={isLoading || isExtracting}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </TabsContent>
                <TabsContent value="pdf" className="pt-4">
                    <FileUploader 
                        onFileChange={handleFileChange} 
                        accept="application/pdf"
                        isExtracting={isExtracting}
                        fileName={fileName}
                        extractedText={form.getValues('reportText')}
                    />
                </TabsContent>
                <TabsContent value="image" className="pt-4">
                    <FileUploader 
                        onFileChange={handleFileChange} 
                        accept="image/jpeg,image/png,image/jpg"
                        isExtracting={isExtracting}
                        fileName={fileName}
                        extractedText={form.getValues('reportText')}
                    />
                </TabsContent>
              </Tabs>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading || isExtracting} className="ml-auto">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Analyze Report
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {isLoading && (
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="mt-2 h-4 w-3/4" />
          </CardHeader>
          <CardContent className="space-y-4">
             <Skeleton className="h-20 w-full" />
             <Skeleton className="h-8 w-full" />
             <Skeleton className="h-8 w-full" />
          </CardContent>
        </Card>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Operation Failed</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      {analysis && <ReportExplanation analysis={analysis} />}
    </div>
  );
}

interface FileUploaderProps {
    onFileChange: (file: File | null) => void;
    accept: string;
    isExtracting: boolean;
    fileName: string | null;
    extractedText: string;
}

function FileUploader({ onFileChange, accept, isExtracting, fileName, extractedText }: FileUploaderProps) {
    const id = useMemo(() => `file-upload-${accept.split('/')[0]}`, [accept]);
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-center w-full">
                <Label
                    htmlFor={id}
                    className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80"
                >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground">
                            <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-muted-foreground">{accept.replace(/image\//g, ' ').replace(/application\//g, ' ')}</p>
                    </div>
                    <Input id={id} type="file" className="hidden" accept={accept} onChange={(e) => onFileChange(e.target.files?.[0] || null)} disabled={isExtracting} />
                </Label>
            </div>
            {isExtracting && (
                <div className="flex items-center text-sm text-muted-foreground">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Extracting text from {fileName}...
                </div>
            )}
            {extractedText && !isExtracting && (
                <div>
                     <div className="flex items-center text-sm font-medium text-primary mb-2">
                        <CheckCircle2 className="mr-2 h-4 w-4"/>
                        Text extracted from {fileName}. You can now analyze the report.
                    </div>
                    <Textarea 
                        readOnly 
                        value={extractedText} 
                        rows={8}
                        className="bg-muted"
                    />
                </div>
            )}
        </div>
    );
}
