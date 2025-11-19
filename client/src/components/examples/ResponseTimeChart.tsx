import ResponseTimeChart from '../ResponseTimeChart';

//todo: remove mock functionality
const mockData = [
  { time: '0s', p50: 45, p90: 120, p95: 150, p99: 220 },
  { time: '30s', p50: 52, p90: 135, p95: 165, p99: 245 },
  { time: '60s', p50: 48, p90: 128, p95: 158, p99: 235 },
  { time: '90s', p50: 50, p90: 130, p95: 160, p99: 240 },
  { time: '120s', p50: 46, p90: 125, p95: 155, p99: 230 },
  { time: '150s', p50: 49, p90: 132, p95: 162, p99: 242 },
];

export default function ResponseTimeChartExample() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <ResponseTimeChart data={mockData} />
    </div>
  );
}
