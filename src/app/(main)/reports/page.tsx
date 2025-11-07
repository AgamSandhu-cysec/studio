"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { summarizePastReports } from "@/ai/flows/summarize-past-reports";
import { LoaderCircle, FileText, BrainCircuit } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

const mockReports = [
  { id: 1, title: "Water Request - Downtown", date: "2024-07-15", status: "Resolved", details: "Requested 10 gallons of clean water for community shelter." },
  { id: 2, title: "Food Assistance - North Park", date: "2024-07-10", status: "Resolved", details: "Received food parcel for a family of 4, including baby formula." },
  { id: 3, title: "Medical Aid - Hillcrest", date: "2024-07-05", status: "Resolved", details: "Minor injury treated by a volunteer medic at the local clinic." },
  { id: 4, title: "Shelter Inquiry", date: "2024-06-28", status: "Resolved", details: "Found a temporary spot at the city emergency shelter." },
];

export default function ReportsPage() {
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSummarize = async () => {
    setIsLoading(true);
    setError("");
    setSummary("");
    try {
      const reportHistory = mockReports.map(r => `${r.title} on ${r.date}: ${r.details}`).join('\n');
      const result = await summarizePastReports({ reportHistory });
      setSummary(result.summary);
    } catch (e) {
      setError("Failed to generate summary. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Past Reports</h1>
            <p className="text-muted-foreground mt-1">Review your past interactions and requests.</p>
        </div>
        <Button onClick={handleSummarize} disabled={isLoading} className="shrink-0">
          {isLoading ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
          AI Summary
        </Button>
      </div>

      {summary && (
        <Alert className="border-primary/50">
          <FileText className="h-4 w-4" />
          <AlertTitle className="font-headline">Reports Summary</AlertTitle>
          <AlertDescription className="prose prose-sm max-w-none">{summary}</AlertDescription>
        </Alert>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {mockReports.map((report) => (
          <Card key={report.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <CardTitle>{report.title}</CardTitle>
                <Badge variant={report.status === "Resolved" ? "default" : "secondary"} className="whitespace-nowrap bg-primary/20 text-primary hover:bg-primary/30">{report.status}</Badge>
              </div>
              <CardDescription>{report.date}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <p>{report.details}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
