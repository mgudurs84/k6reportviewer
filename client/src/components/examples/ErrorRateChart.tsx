import ErrorRateChart from '../ErrorRateChart';

//todo: remove mock functionality
const mockData = [
  { time: '0s', success: 450, errors: 2 },
  { time: '30s', success: 780, errors: 5 },
  { time: '60s', success: 920, errors: 3 },
  { time: '90s', success: 850, errors: 4 },
  { time: '120s', success: 880, errors: 1 },
  { time: '150s', success: 750, errors: 2 },
];

export default function ErrorRateChartExample() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <ErrorRateChart data={mockData} />
    </div>
  );
}
