import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ErrorRateChartProps {
  data: Array<{
    time: string;
    success: number;
    errors: number;
  }>;
}

export default function ErrorRateChart({ data }: ErrorRateChartProps) {
  return (
    <Card data-testid="card-error-rate-chart">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Success vs Error Rate</CardTitle>
        <CardDescription className="text-xs">
          Compares successful requests to failures. Errors include timeouts, 4xx/5xx status codes, and connection failures.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis 
              dataKey="time" 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              label={{ value: 'requests', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--popover))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px'
              }}
            />
            <Legend />
            <Bar dataKey="success" fill="hsl(var(--chart-2))" name="Successful" />
            <Bar dataKey="errors" fill="hsl(var(--chart-4))" name="Errors" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
