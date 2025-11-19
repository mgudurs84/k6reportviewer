import RequestRateChart from '../RequestRateChart';

//todo: remove mock functionality
const mockData = [
  { time: '0s', requests: 45 },
  { time: '30s', requests: 78 },
  { time: '60s', requests: 92 },
  { time: '90s', requests: 85 },
  { time: '120s', requests: 88 },
  { time: '150s', requests: 75 },
];

export default function RequestRateChartExample() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <RequestRateChart data={mockData} />
    </div>
  );
}
