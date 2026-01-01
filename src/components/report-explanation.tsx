import type { ExplainMedicalReportOutput } from '@/ai/flows/explain-medical-report';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { AlertTriangle, BookOpen, CircleHelp, Info, Beaker } from 'lucide-react';

interface ReportExplanationProps {
  analysis: ExplainMedicalReportOutput;
}

const getStatusBadgeClassName = (status: string): string => {
    const lowerStatus = status.toLowerCase();
    if (lowerStatus.includes('normal')) {
        return 'bg-accent text-accent-foreground';
    }
    if (lowerStatus.includes('borderline')) {
        return 'bg-warning text-warning-foreground';
    }
    if (lowerStatus.includes('consult')) {
        return 'bg-destructive text-destructive-foreground';
    }
    return 'bg-secondary text-secondary-foreground';
}

export function ReportExplanation({ analysis }: ReportExplanationProps) {
  const abnormalOrBorderlineResults = analysis.testResults.filter(
    (result) => result.status && !result.status.toLowerCase().includes('normal')
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Info className="h-6 w-6 text-primary" />
            Report Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/90">{analysis.summary}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Beaker className="h-6 w-6 text-primary" />
            Test Results
          </CardTitle>
          <CardDescription>
            Here's a breakdown of your test results from the report.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Test Name</TableHead>
                  <TableHead>Your Value</TableHead>
                  <TableHead>Normal Range</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {analysis.testResults.map((result, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{result.testName}</TableCell>
                    <TableCell>{result.reportedValue}</TableCell>
                    <TableCell>{result.normalRange}</TableCell>
                    <TableCell className="text-right">
                      {result.status && (
                        <Badge className={cn('border-transparent', getStatusBadgeClassName(result.status))}>
                          {result.status}
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {(abnormalOrBorderlineResults.length > 0) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <BookOpen className="h-6 w-6 text-primary" />
              Understanding Your Results
            </CardTitle>
            <CardDescription>
              Simplified explanations for results that are not in the normal range. This is for general understanding only.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {abnormalOrBorderlineResults.map((result, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger>{result.testName}</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 p-1">
                        <p><strong>What it measures:</strong> {result.whatItMeasures}</p>
                        <p><strong>Explanation:</strong> {result.explanation}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      )}

      {analysis.questionsForDoctor && analysis.questionsForDoctor.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <CircleHelp className="h-6 w-6 text-primary" />
              Questions for Your Doctor
            </CardTitle>
            <CardDescription>
              You might want to ask your doctor some of these questions to better understand your health.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-2 pl-5 text-foreground/90">
              {analysis.questionsForDoctor.map((question, index) => (
                <li key={index}>{question}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <Card className="border-destructive/50 bg-destructive/5 dark:bg-destructive/10">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive font-headline">
                <AlertTriangle className="h-6 w-6" />
                Important Disclaimer
            </CardTitle>
        </CardHeader>
        <CardContent>
            <p className="font-medium text-destructive/90">
                {analysis.disclaimer}
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
