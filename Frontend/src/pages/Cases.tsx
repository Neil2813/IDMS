import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { CaseFilters } from '@/components/cases/CaseFilters';
import { CaseTable } from '@/components/cases/CaseTable';
import { CaseDetailsSidebar } from '@/components/cases/CaseDetailsSidebar';
import { Button } from '@/components/ui/button';
import { Plus, Download, Upload, Filter, Loader2 } from 'lucide-react';
import { casesApi } from '@/services/api';

export interface Case {
  id: string;
  customerName: string;
  accountNumber: string;
  amount: number;
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'new' | 'assigned' | 'in_progress' | 'payment_pending' | 'resolved' | 'escalated' | 'closed';
  dcaAssigned: string | null;
  createdDate: string;
  age: number;
  slaStatus: 'within' | 'at_risk' | 'breached';
  lastActivity: string;
}



const Cases = () => {
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [showFilters, setShowFilters] = useState(true);
  const [selectedCases, setSelectedCases] = useState<string[]>([]);
  const [cases, setCases] = useState<Case[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const data = await casesApi.getAll();
        setCases(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchCases();
  }, []);

  const handleSelectCase = (caseItem: Case) => {
    setSelectedCase(caseItem);
  };

  const handleCloseSidebar = () => {
    setSelectedCase(null);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedCases(cases.map(c => c.id));
    } else {
      setSelectedCases([]);
    }
  };

  const handleSelectOne = (caseId: string, checked: boolean) => {
    if (checked) {
      setSelectedCases([...selectedCases, caseId]);
    } else {
      setSelectedCases(selectedCases.filter(id => id !== caseId));
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between animate-slide-up">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">Case Management</h1>
            <p className="text-foreground-secondary font-body mt-1">
              View, allocate, and track all debt collection cases
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline" size="sm">
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button className="btn-primary">
              <Plus className="w-4 h-4 mr-2" />
              New Case
            </Button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="animate-slide-up" style={{ animationDelay: '50ms' }}>
            <CaseFilters />
          </div>
        )}

        {/* Bulk Actions Bar */}
        {selectedCases.length > 0 && (
          <div className="glass-card p-4 flex items-center justify-between animate-fade-in">
            <span className="text-sm text-foreground-secondary">
              {selectedCases.length} case(s) selected
            </span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">Assign to DCA</Button>
              <Button variant="outline" size="sm">Change Priority</Button>
              <Button variant="outline" size="sm">Export Selected</Button>
              <Button variant="destructive" size="sm">Mark as Escalated</Button>
            </div>
          </div>
        )}

        {/* Cases Table */}
        <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
          {isLoading ? (
            <div className="flex h-[400px] items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <CaseTable
              cases={cases}
              onSelectCase={handleSelectCase}
              selectedCases={selectedCases}
              onSelectAll={handleSelectAll}
              onSelectOne={handleSelectOne}
            />
          )}
        </div>

        {/* Case Details Sidebar */}
        {selectedCase && (
          <CaseDetailsSidebar
            caseData={selectedCase}
            onClose={handleCloseSidebar}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default Cases;
