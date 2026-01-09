import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { 
  FileText, 
  BarChart3, 
  PieChart, 
  TrendingUp,
  Clock,
  DollarSign,
  Users,
  Target,
  Save,
  Play
} from 'lucide-react';

const prebuiltReports = [
  { id: 'dca-performance', name: 'DCA Performance Summary', icon: BarChart3 },
  { id: 'recovery-analysis', name: 'Recovery Analysis', icon: DollarSign },
  { id: 'sla-compliance', name: 'SLA Compliance Report', icon: Clock },
  { id: 'aging-report', name: 'Aging Report', icon: TrendingUp },
  { id: 'payment-trends', name: 'Payment Trends', icon: PieChart },
  { id: 'escalation-analysis', name: 'Escalation Analysis', icon: Target },
];

const metrics = [
  { id: 'recovery_rate', name: 'Recovery Rate', category: 'performance' },
  { id: 'resolution_rate', name: 'Resolution Rate', category: 'performance' },
  { id: 'avg_days_resolve', name: 'Avg Days to Resolve', category: 'performance' },
  { id: 'first_contact_success', name: 'First Contact Success', category: 'performance' },
  { id: 'sla_compliance', name: 'SLA Compliance Rate', category: 'sla' },
  { id: 'breach_count', name: 'Breach Count', category: 'sla' },
  { id: 'at_risk_cases', name: 'At-Risk Cases', category: 'sla' },
  { id: 'total_outstanding', name: 'Total Outstanding', category: 'financial' },
  { id: 'recovered_mtd', name: 'Recovered MTD', category: 'financial' },
  { id: 'recovered_ytd', name: 'Recovered YTD', category: 'financial' },
  { id: 'roi_per_dca', name: 'ROI per DCA', category: 'financial' },
];

export const ReportBuilder = () => {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(['recovery_rate', 'resolution_rate']);

  const toggleMetric = (metricId: string) => {
    setSelectedMetrics(prev => 
      prev.includes(metricId) 
        ? prev.filter(m => m !== metricId)
        : [...prev, metricId]
    );
  };

  return (
    <div className="glass-card p-4 space-y-4">
      <h3 className="font-semibold flex items-center gap-2">
        <FileText className="w-5 h-5 text-primary" />
        Report Builder
      </h3>

      <Accordion type="single" collapsible defaultValue="prebuilt">
        {/* Pre-built Reports */}
        <AccordionItem value="prebuilt">
          <AccordionTrigger className="text-sm">Pre-built Reports</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-1">
              {prebuiltReports.map((report) => (
                <button
                  key={report.id}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                    selectedReport === report.id 
                      ? 'bg-primary/20 text-primary' 
                      : 'hover:bg-accent'
                  }`}
                  onClick={() => setSelectedReport(report.id)}
                >
                  <report.icon className="w-4 h-4" />
                  {report.name}
                </button>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Custom Metrics */}
        <AccordionItem value="metrics">
          <AccordionTrigger className="text-sm">Performance Metrics</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {metrics.filter(m => m.category === 'performance').map((metric) => (
                <label 
                  key={metric.id} 
                  className="flex items-center gap-2 text-sm cursor-pointer"
                >
                  <Checkbox 
                    checked={selectedMetrics.includes(metric.id)}
                    onCheckedChange={() => toggleMetric(metric.id)}
                  />
                  {metric.name}
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="sla">
          <AccordionTrigger className="text-sm">SLA Metrics</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {metrics.filter(m => m.category === 'sla').map((metric) => (
                <label 
                  key={metric.id} 
                  className="flex items-center gap-2 text-sm cursor-pointer"
                >
                  <Checkbox 
                    checked={selectedMetrics.includes(metric.id)}
                    onCheckedChange={() => toggleMetric(metric.id)}
                  />
                  {metric.name}
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="financial">
          <AccordionTrigger className="text-sm">Financial Metrics</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {metrics.filter(m => m.category === 'financial').map((metric) => (
                <label 
                  key={metric.id} 
                  className="flex items-center gap-2 text-sm cursor-pointer"
                >
                  <Checkbox 
                    checked={selectedMetrics.includes(metric.id)}
                    onCheckedChange={() => toggleMetric(metric.id)}
                  />
                  {metric.name}
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Dimensions */}
        <AccordionItem value="dimensions">
          <AccordionTrigger className="text-sm">Dimensions</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <Checkbox defaultChecked />
                By DCA
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <Checkbox />
                By Month
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <Checkbox />
                By Priority
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <Checkbox />
                By Status
              </label>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Actions */}
      <div className="pt-4 border-t border-border space-y-2">
        <Button className="w-full btn-primary">
          <Play className="w-4 h-4 mr-2" />
          Generate Report
        </Button>
        <Button variant="outline" className="w-full">
          <Save className="w-4 h-4 mr-2" />
          Save as Custom Report
        </Button>
      </div>
    </div>
  );
};
