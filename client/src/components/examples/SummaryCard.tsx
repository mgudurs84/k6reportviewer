import SummaryCard from '../SummaryCard';
import { Clock, Users, Activity, CheckCircle2 } from 'lucide-react';

export default function SummaryCardExample() {
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <SummaryCard 
        title="Test Duration"
        value="2m 30s"
        subtitle="Started at 14:30:15"
        icon={Clock}
      />
      <SummaryCard 
        title="Peak VUs"
        value="150"
        subtitle="Average: 100 VUs"
        icon={Users}
      />
      <SummaryCard 
        title="Total Requests"
        value="12.5K"
        subtitle="83.3 req/s"
        icon={Activity}
      />
      <SummaryCard 
        title="Success Rate"
        value="99.8%"
        subtitle="24 failed requests"
        icon={CheckCircle2}
      />
    </div>
  );
}
