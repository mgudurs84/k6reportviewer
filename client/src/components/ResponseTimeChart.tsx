import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ResponseTimeChartProps {
  data: Array<{
    time: string;
    p50: number;
    p90: number;
    p95: number;
    p99: number;
  }>;
}

export default function ResponseTimeChart({ data }: ResponseTimeChartProps) {
  return (
    <Card data-testid="card-response-time-chart">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Response Time Distribution</CardTitle>
        <CardDescription className="text-xs">
          Lower percentiles (p50) show typical response times, while higher percentiles (p99) reveal worst-case scenarios. All values in milliseconds.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis 
              dataKey="time" 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              label={{ value: 'ms', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--popover))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px'
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="p50" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} name="p50" />
            <Line type="monotone" dataKey="p90" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} name="p90" />
            <Line type="monotone" dataKey="p95" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={false} name="p95" />
            <Line type="monotone" dataKey="p99" stroke="hsl(var(--chart-4))" strokeWidth={2} dot={false} name="p99" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
