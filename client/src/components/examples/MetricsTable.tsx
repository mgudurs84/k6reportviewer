import MetricsTable from '../MetricsTable';

//todo: remove mock functionality
const mockMetrics = [
  { name: 'http_req_duration', min: '12.3ms', max: '456.7ms', avg: '45.2ms', p90: '120.5ms', p95: '155.3ms', p99: '235.8ms' },
  { name: 'http_req_waiting', min: '10.1ms', max: '420.3ms', avg: '40.8ms', p90: '110.2ms', p95: '145.7ms', p99: '225.4ms' },
  { name: 'http_req_connecting', min: '0.5ms', max: '25.4ms', avg: '2.3ms', p90: '5.8ms', p95: '8.2ms', p99: '15.6ms' },
];

export default function MetricsTableExample() {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <MetricsTable metrics={mockMetrics} />
    </div>
  );
}
