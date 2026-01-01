import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { GitCompareArrows } from 'lucide-react';

export function ReportComparison() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Compare Medical Reports</CardTitle>
        <CardDescription>
          Paste two reports to see a comparison of your test results over time. This feature is not yet available.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="previous-report">Previous Report</Label>
          <Textarea id="previous-report" placeholder="Paste your previous medical report text here." rows={10} disabled />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="current-report">Current Report</Label>
          <Textarea id="current-report" placeholder="Paste your current medical report text here." rows={10} disabled />
        </div>
      </CardContent>
      <CardFooter>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              {/* The button is wrapped in a span to allow tooltip to work on disabled elements */}
              <span tabIndex={0} className="ml-auto">
                <Button disabled>
                  <GitCompareArrows className="mr-2 h-4 w-4" />
                  Compare Reports
                </Button>
              </span>
            </TooltipTrigger>
            <TooltipContent>
              <p>This feature is coming soon. Please check back later.</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </CardFooter>
    </Card>
  );
}
