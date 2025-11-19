import { useState } from "react";
import { Clock, Users, Activity, CheckCircle2 } from "lucide-react";
import FileUpload from "@/components/FileUpload";
import SummaryCard from "@/components/SummaryCard";
import ResponseTimeChart from "@/components/ResponseTimeChart";
import RequestRateChart from "@/components/RequestRateChart";
import VirtualUsersChart from "@/components/VirtualUsersChart";
import ErrorRateChart from "@/components/ErrorRateChart";
import MetricsTable from "@/components/MetricsTable";
import ThemeToggle from "@/components/ThemeToggle";
import MetricsGlossaryDialog from "@/components/MetricsGlossaryDialog";
import { Badge } from "@/components/ui/badge";
import { parseK6JSON } from "@/lib/k6Parser";
import { metricsGlossary } from "@/lib/metricsGlossary";

export default function Dashboard() {
  const [reportData, setReportData] = useState<any | null>(null);
  const [fileName, setFileName] = useState<string>("");

  const handleFileUpload = (data: any, filename: string) => {
    console.log('k6 report data loaded:', data);
    try {
      const parsedData = parseK6JSON(data);
      setReportData(parsedData);
      setFileName(filename);
    } catch (error) {
      console.error('Error parsing k6 data:', error);
      // Could add error toast here
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-md bg-primary/10 p-2">
              <Activity className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-medium" data-testid="text-app-title">
                k6 Performance Report Viewer
              </h1>
              {fileName && (
                <p className="text-sm text-muted-foreground" data-testid="text-file-name">
                  {fileName}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MetricsGlossaryDialog />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {!reportData ? (
          <div className="max-w-3xl mx-auto">
            <div className="mb-6 text-center">
              <h2 className="text-xl font-medium mb-2">Upload Your k6 Test Results</h2>
              <p className="text-sm text-muted-foreground">
                Drop your k6 JSON output file to visualize performance metrics and insights
              </p>
            </div>
            <FileUpload onFileUpload={handleFileUpload} />
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <Badge variant="outline" className="mb-2">Test Complete</Badge>
                <h2 className="text-xl font-medium">Performance Overview</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <SummaryCard
                title="Test Duration"
                value={reportData.summary.duration}
                subtitle={`Started at ${reportData.summary.startTime}`}
                icon={Clock}
                description={metricsGlossary.testDuration.description}
              />
              <SummaryCard
                title="Peak VUs"
                value={reportData.summary.peakVUs}
                subtitle={`Average: ${reportData.summary.avgVUs} VUs`}
                icon={Users}
                description={metricsGlossary.virtualUsers.description}
              />
              <SummaryCard
                title="Total Requests"
                value={reportData.summary.totalRequests}
                subtitle={reportData.summary.requestRate}
                icon={Activity}
                description={metricsGlossary.totalRequests.description}
              />
              <SummaryCard
                title="Success Rate"
                value={reportData.summary.successRate}
                subtitle={`${reportData.summary.failedRequests} failed requests`}
                icon={CheckCircle2}
                description={metricsGlossary.successRate.description}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ResponseTimeChart data={reportData.responseTime} />
              <RequestRateChart data={reportData.requestRate} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <VirtualUsersChart data={reportData.virtualUsers} />
              <ErrorRateChart data={reportData.errorRate} />
            </div>

            <MetricsTable metrics={reportData.metricsTable} />
          </div>
        )}
      </main>
    </div>
  );
}
