import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface VirtualUsersChartProps {
  data: Array<{
    time: string;
    vus: number;
  }>;
}

export default function VirtualUsersChart({ data }: VirtualUsersChartProps) {
  return (
    <Card data-testid="card-virtual-users-chart">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Virtual Users Over Time</CardTitle>
        <CardDescription className="text-xs">
          Shows how many simulated users (VUs) were active during the test. Helps correlate performance with load levels.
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
              label={{ value: 'VUs', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--popover))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px'
              }}
            />
            <Line 
              type="stepAfter" 
              dataKey="vus" 
              stroke="hsl(var(--chart-2))" 
              strokeWidth={2} 
              dot={false}
              name="Virtual Users"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
