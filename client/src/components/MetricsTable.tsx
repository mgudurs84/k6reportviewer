import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { metricsGlossary } from "@/lib/metricsGlossary";

interface MetricRow {
  name: string;
  min: string;
  max: string;
  avg: string;
  p90: string;
  p95: string;
  p99: string;
}

interface MetricsTableProps {
  metrics: MetricRow[];
}

function getMetricDescription(metricName: string): string | null {
  const metric = metricsGlossary.httpMetrics[metricName as keyof typeof metricsGlossary.httpMetrics];
  return metric ? metric.description : null;
}

function getMetricDisplayName(metricName: string): string {
  const metric = metricsGlossary.httpMetrics[metricName as keyof typeof metricsGlossary.httpMetrics];
  return metric ? metric.name : metricName;
}

export default function MetricsTable({ metrics }: MetricsTableProps) {
  return (
    <Card data-testid="card-metrics-table">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Detailed Metrics Breakdown</CardTitle>
        <CardDescription className="text-xs">
          All timing metrics in milliseconds. Hover over metric names for detailed explanations.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-medium">Metric</TableHead>
                <TableHead className="font-medium text-right">Min</TableHead>
                <TableHead className="font-medium text-right">Max</TableHead>
                <TableHead className="font-medium text-right">Avg</TableHead>
                <TableHead className="font-medium text-right">p90</TableHead>
                <TableHead className="font-medium text-right">p95</TableHead>
                <TableHead className="font-medium text-right">p99</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {metrics.map((metric, idx) => {
                const description = getMetricDescription(metric.name);
                const displayName = getMetricDisplayName(metric.name);
                
                return (
                  <TableRow key={idx} data-testid={`row-metric-${idx}`}>
                    <TableCell className="font-medium">
                      {description ? (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="cursor-help underline decoration-dotted">{displayName}</span>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <p className="text-sm">{description}</p>
                          </TooltipContent>
                        </Tooltip>
                      ) : (
                        displayName
                      )}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">{metric.min}</TableCell>
                    <TableCell className="text-right font-mono text-sm">{metric.max}</TableCell>
                    <TableCell className="text-right font-mono text-sm">{metric.avg}</TableCell>
                    <TableCell className="text-right font-mono text-sm">{metric.p90}</TableCell>
                    <TableCell className="text-right font-mono text-sm">{metric.p95}</TableCell>
                    <TableCell className="text-right font-mono text-sm">{metric.p99}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
