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
import { Badge } from "@/components/ui/badge";

//todo: remove mock functionality
const generateMockData = () => ({
  summary: {
    duration: "2m 30s",
    startTime: "14:30:15",
    peakVUs: 150,
    avgVUs: 100,
    totalRequests: "12.5K",
    requestRate: "83.3 req/s",
    successRate: "99.8%",
    failedRequests: 24,
  },
  responseTime: [
    { time: '0s', p50: 45, p90: 120, p95: 150, p99: 220 },
    { time: '30s', p50: 52, p90: 135, p95: 165, p99: 245 },
    { time: '60s', p50: 48, p90: 128, p95: 158, p99: 235 },
    { time: '90s', p50: 50, p90: 130, p95: 160, p99: 240 },
    { time: '120s', p50: 46, p90: 125, p95: 155, p99: 230 },
    { time: '150s', p50: 49, p90: 132, p95: 162, p99: 242 },
  ],
  requestRate: [
    { time: '0s', requests: 45 },
    { time: '30s', requests: 78 },
    { time: '60s', requests: 92 },
    { time: '90s', requests: 85 },
    { time: '120s', requests: 88 },
    { time: '150s', requests: 75 },
  ],
  virtualUsers: [
    { time: '0s', vus: 10 },
    { time: '30s', vus: 50 },
    { time: '60s', vus: 100 },
    { time: '90s', vus: 150 },
    { time: '120s', vus: 150 },
    { time: '150s', vus: 100 },
  ],
  errorRate: [
    { time: '0s', success: 450, errors: 2 },
    { time: '30s', success: 780, errors: 5 },
    { time: '60s', success: 920, errors: 3 },
    { time: '90s', success: 850, errors: 4 },
    { time: '120s', success: 880, errors: 1 },
    { time: '150s', success: 750, errors: 2 },
  ],
  metricsTable: [
    { name: 'http_req_duration', min: '12.3ms', max: '456.7ms', avg: '45.2ms', p90: '120.5ms', p95: '155.3ms', p99: '235.8ms' },
    { name: 'http_req_waiting', min: '10.1ms', max: '420.3ms', avg: '40.8ms', p90: '110.2ms', p95: '145.7ms', p99: '225.4ms' },
    { name: 'http_req_connecting', min: '0.5ms', max: '25.4ms', avg: '2.3ms', p90: '5.8ms', p95: '8.2ms', p99: '15.6ms' },
    { name: 'http_req_sending', min: '0.1ms', max: '8.5ms', avg: '0.8ms', p90: '1.5ms', p95: '2.1ms', p99: '4.2ms' },
    { name: 'http_req_receiving', min: '0.2ms', max: '12.3ms', avg: '1.2ms', p90: '2.8ms', p95: '4.5ms', p99: '8.9ms' },
  ],
});

export default function Dashboard() {
  const [reportData, setReportData] = useState<any | null>(null);
  const [fileName, setFileName] = useState<string>("");

  const handleFileUpload = (data: any) => {
    console.log('k6 report data loaded:', data);
    //todo: remove mock functionality - parse actual k6 data
    setReportData(generateMockData());
    setFileName('performance-test.json');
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
          <ThemeToggle />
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
              />
              <SummaryCard
                title="Peak VUs"
                value={reportData.summary.peakVUs}
                subtitle={`Average: ${reportData.summary.avgVUs} VUs`}
                icon={Users}
              />
              <SummaryCard
                title="Total Requests"
                value={reportData.summary.totalRequests}
                subtitle={reportData.summary.requestRate}
                icon={Activity}
              />
              <SummaryCard
                title="Success Rate"
                value={reportData.summary.successRate}
                subtitle={`${reportData.summary.failedRequests} failed requests`}
                icon={CheckCircle2}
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
