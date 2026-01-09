import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, X, Save, RotateCcw } from 'lucide-react';

export const CaseFilters = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="glass-card p-4 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by Case ID, customer name, or account number..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-background-secondary border-border"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 transform -translate-y-1/2"
          >
            <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
          </button>
        )}
      </div>

      {/* Filter Options */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-medium text-foreground-secondary">Status</label>
          <Select>
            <SelectTrigger className="bg-background-secondary border-border">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="assigned">Assigned</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="payment_pending">Payment Pending</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="escalated">Escalated</SelectItem>
              <SelectItem value="closed">Closed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-foreground-secondary">Priority</label>
          <Select>
            <SelectTrigger className="bg-background-secondary border-border">
              <SelectValue placeholder="All Priorities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-foreground-secondary">DCA Assigned</label>
          <Select>
            <SelectTrigger className="bg-background-secondary border-border">
              <SelectValue placeholder="All DCAs" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All DCAs</SelectItem>
              <SelectItem value="unassigned">Unassigned</SelectItem>
              <SelectItem value="alpha">Alpha Collections</SelectItem>
              <SelectItem value="beta">Beta Recovery</SelectItem>
              <SelectItem value="gamma">Gamma Debt Services</SelectItem>
              <SelectItem value="delta">Delta Collections</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-foreground-secondary">Aging</label>
          <Select>
            <SelectTrigger className="bg-background-secondary border-border">
              <SelectValue placeholder="All Ages" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Ages</SelectItem>
              <SelectItem value="0-30">0-30 days</SelectItem>
              <SelectItem value="31-60">31-60 days</SelectItem>
              <SelectItem value="61-90">61-90 days</SelectItem>
              <SelectItem value="90+">90+ days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-foreground-secondary">SLA Status</label>
          <Select>
            <SelectTrigger className="bg-background-secondary border-border">
              <SelectValue placeholder="All SLA" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All SLA Status</SelectItem>
              <SelectItem value="within">Within SLA</SelectItem>
              <SelectItem value="at_risk">At Risk</SelectItem>
              <SelectItem value="breached">Breached</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-foreground-secondary">Amount Range</label>
          <Select>
            <SelectTrigger className="bg-background-secondary border-border">
              <SelectValue placeholder="All Amounts" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Amounts</SelectItem>
              <SelectItem value="0-5000">$0 - $5,000</SelectItem>
              <SelectItem value="5000-15000">$5,000 - $15,000</SelectItem>
              <SelectItem value="15000-50000">$15,000 - $50,000</SelectItem>
              <SelectItem value="50000+">$50,000+</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Filter Actions */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save Filter
          </Button>
          <Button variant="ghost" size="sm">
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Quick Filters:</span>
          <Button variant="outline" size="sm">My Cases</Button>
          <Button variant="outline" size="sm">Escalations</Button>
          <Button variant="outline" size="sm">High Value</Button>
          <Button variant="outline" size="sm">Overdue</Button>
        </div>
      </div>
    </div>
  );
};
