import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Power,
  TrendingUp
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const dcaList = [
  { id: 'DCA-001', name: 'Alpha Collections', contact: 'John Doe', email: 'john@alpha.com', phone: '+1 555-0101', license: 'LIC-2024-001', status: 'active', cases: 156, score: 92 },
  { id: 'DCA-002', name: 'Beta Recovery', contact: 'Jane Smith', email: 'jane@beta.com', phone: '+1 555-0102', license: 'LIC-2024-002', status: 'active', cases: 134, score: 88 },
  { id: 'DCA-003', name: 'Gamma Debt Services', contact: 'Bob Wilson', email: 'bob@gamma.com', phone: '+1 555-0103', license: 'LIC-2024-003', status: 'active', cases: 128, score: 85 },
  { id: 'DCA-004', name: 'Delta Collections', contact: 'Alice Brown', email: 'alice@delta.com', phone: '+1 555-0104', license: 'LIC-2024-004', status: 'inactive', cases: 0, score: 72 },
  { id: 'DCA-005', name: 'Epsilon Agency', contact: 'Charlie Davis', email: 'charlie@epsilon.com', phone: '+1 555-0105', license: 'LIC-2024-005', status: 'active', cases: 98, score: 78 },
];

export const DCAManagement = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [addDialogOpen, setAddDialogOpen] = useState(false);

  const filteredDCAs = dcaList.filter(dca => 
    dca.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dca.contact.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search DCAs..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-background-secondary"
          />
        </div>
        <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="btn-primary">
              <Plus className="w-4 h-4 mr-2" />
              Add New DCA
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New DCA</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label>DCA Legal Name</Label>
                <Input placeholder="Full registered name" />
              </div>
              <div className="space-y-2">
                <Label>Short Name</Label>
                <Input placeholder="Display name" />
              </div>
              <div className="space-y-2">
                <Label>License Number</Label>
                <Input placeholder="LIC-XXXX-XXX" />
              </div>
              <div className="space-y-2">
                <Label>Contact Person</Label>
                <Input placeholder="Primary contact" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" placeholder="Official email" />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input placeholder="+1 (555) 000-0000" />
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Address</Label>
                <Input placeholder="Full address" />
              </div>
              <div className="space-y-2">
                <Label>Capacity (Max Cases)</Label>
                <Input type="number" placeholder="200" />
              </div>
              <div className="space-y-2">
                <Label>Commission Rate (%)</Label>
                <Input type="number" placeholder="15" />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setAddDialogOpen(false)}>Cancel</Button>
              <Button className="btn-primary" onClick={() => setAddDialogOpen(false)}>Add DCA</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* DCA Table */}
      <div className="glass-card overflow-hidden">
        <table className="table-glass">
          <thead>
            <tr>
              <th>DCA Name</th>
              <th>Contact Person</th>
              <th>License</th>
              <th>Status</th>
              <th>Active Cases</th>
              <th>Performance</th>
              <th className="w-20">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDCAs.map((dca) => (
              <tr key={dca.id}>
                <td>
                  <div>
                    <p className="font-medium">{dca.name}</p>
                    <p className="text-xs text-muted-foreground">{dca.id}</p>
                  </div>
                </td>
                <td>
                  <div>
                    <p className="text-sm">{dca.contact}</p>
                    <p className="text-xs text-muted-foreground">{dca.email}</p>
                  </div>
                </td>
                <td className="font-mono text-sm">{dca.license}</td>
                <td>
                  <Badge variant={dca.status === 'active' ? 'default' : 'secondary'} 
                    className={dca.status === 'active' ? 'bg-success/20 text-success' : ''}>
                    {dca.status === 'active' ? 'Active' : 'Inactive'}
                  </Badge>
                </td>
                <td className="font-semibold">{dca.cases}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <TrendingUp className={`w-4 h-4 ${dca.score >= 85 ? 'text-success' : dca.score >= 75 ? 'text-warning' : 'text-destructive'}`} />
                    <span className={`font-semibold ${dca.score >= 85 ? 'text-success' : dca.score >= 75 ? 'text-warning' : 'text-destructive'}`}>
                      {dca.score}%
                    </span>
                  </div>
                </td>
                <td>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Power className="w-4 h-4 mr-2" />
                        {dca.status === 'active' ? 'Deactivate' : 'Activate'}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
