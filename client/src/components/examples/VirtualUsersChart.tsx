import VirtualUsersChart from '../VirtualUsersChart';

//todo: remove mock functionality
const mockData = [
  { time: '0s', vus: 10 },
  { time: '30s', vus: 50 },
  { time: '60s', vus: 100 },
  { time: '90s', vus: 150 },
  { time: '120s', vus: 150 },
  { time: '150s', vus: 100 },
];

export default function VirtualUsersChartExample() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <VirtualUsersChart data={mockData} />
    </div>
  );
}
