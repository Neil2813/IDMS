import { Case } from '@/pages/Cases';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { 
  MoreHorizontal, 
  Eye, 
  UserPlus, 
  MessageSquare, 
  AlertTriangle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface CaseTableProps {
  cases: Case[];
  onSelectCase: (caseItem: Case) => void;
  selectedCases: string[];
  onSelectAll: (checked: boolean) => void;
  onSelectOne: (caseId: string, checked: boolean) => void;
}

const priorityColors = {
  critical: 'bg-destructive/20 text-destructive border-destructive/30',
  high: 'bg-warning/20 text-warning border-warning/30',
  medium: 'bg-secondary/20 text-secondary border-secondary/30',
  low: 'bg-muted text-muted-foreground border-border',
};

const statusColors = {
  new: 'bg-primary/20 text-primary border-primary/30',
  assigned: 'bg-secondary/20 text-secondary border-secondary/30',
  in_progress: 'bg-warning/20 text-warning border-warning/30',
  payment_pending: 'bg-success/20 text-success border-success/30',
  resolved: 'bg-success/20 text-success border-success/30',
  escalated: 'bg-destructive/20 text-destructive border-destructive/30',
  closed: 'bg-muted text-muted-foreground border-border',
};

const slaColors = {
  within: 'text-success',
  at_risk: 'text-warning',
  breached: 'text-destructive',
};

export const CaseTable = ({ 
  cases, 
  onSelectCase, 
  selectedCases, 
  onSelectAll, 
  onSelectOne 
}: CaseTableProps) => {
  const allSelected = selectedCases.length === cases.length;
  const someSelected = selectedCases.length > 0 && !allSelected;

  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="table-glass">
          <thead>
            <tr>
              <th className="w-12">
                <Checkbox 
                  checked={allSelected}
                  onCheckedChange={onSelectAll}
                  className={someSelected ? 'data-[state=checked]:bg-primary' : ''}
                />
              </th>
              <th>Case ID</th>
              <th>Customer</th>
              <th>Account</th>
              <th>Amount</th>
              <th>Priority</th>
              <th>Status</th>
              <th>DCA Assigned</th>
              <th>Age</th>
              <th>SLA</th>
              <th>Last Activity</th>
              <th className="w-20">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cases.map((caseItem) => (
              <tr 
                key={caseItem.id}
                className={`cursor-pointer transition-colors ${
                  caseItem.slaStatus === 'breached' ? 'bg-destructive/5' : 
                  caseItem.slaStatus === 'at_risk' ? 'bg-warning/5' : ''
                }`}
                onClick={() => onSelectCase(caseItem)}
              >
                <td onClick={(e) => e.stopPropagation()}>
                  <Checkbox 
                    checked={selectedCases.includes(caseItem.id)}
                    onCheckedChange={(checked) => onSelectOne(caseItem.id, checked as boolean)}
                  />
                </td>
                <td className="font-medium text-primary">{caseItem.id}</td>
                <td className="font-medium">{caseItem.customerName}</td>
                <td className="text-muted-foreground font-mono text-sm">{caseItem.accountNumber}</td>
                <td className="font-semibold">${caseItem.amount.toLocaleString()}</td>
                <td>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${priorityColors[caseItem.priority]}`}>
                    {caseItem.priority.charAt(0).toUpperCase() + caseItem.priority.slice(1)}
                  </span>
                </td>
                <td>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${statusColors[caseItem.status]}`}>
                    {caseItem.status.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
                  </span>
                </td>
                <td>
                  {caseItem.dcaAssigned ? (
                    <span className="text-sm">{caseItem.dcaAssigned}</span>
                  ) : (
                    <span className="text-sm text-muted-foreground italic">Unassigned</span>
                  )}
                </td>
                <td className="text-sm">{caseItem.age} days</td>
                <td>
                  <span className={`text-sm font-medium ${slaColors[caseItem.slaStatus]}`}>
                    {caseItem.slaStatus === 'within' ? '✓ Within' : 
                     caseItem.slaStatus === 'at_risk' ? '⚠ At Risk' : '✗ Breached'}
                  </span>
                </td>
                <td className="text-sm text-muted-foreground">{caseItem.lastActivity}</td>
                <td onClick={(e) => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onSelectCase(caseItem)}>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <UserPlus className="w-4 h-4 mr-2" />
                        Assign/Reassign
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Add Note
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <AlertTriangle className="w-4 h-4 mr-2" />
                        Escalate
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between p-4 border-t border-border">
        <div className="text-sm text-muted-foreground">
          Showing 1-10 of 342 cases
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" className="bg-primary/20">1</Button>
          <Button variant="outline" size="sm">2</Button>
          <Button variant="outline" size="sm">3</Button>
          <span className="text-muted-foreground">...</span>
          <Button variant="outline" size="sm">35</Button>
          <Button variant="outline" size="sm">
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
