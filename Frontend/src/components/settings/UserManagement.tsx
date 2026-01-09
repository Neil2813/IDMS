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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Key,
  Power
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const userList = [
  { id: 'USR-001', name: 'Admin User', email: 'admin@dcamanager.com', role: 'Admin', org: 'Enterprise', status: 'active', lastLogin: '2 hours ago' },
  { id: 'USR-002', name: 'Sarah Manager', email: 'sarah@dcamanager.com', role: 'Manager', org: 'Enterprise', status: 'active', lastLogin: '1 day ago' },
  { id: 'USR-003', name: 'John Alpha', email: 'john@alpha.com', role: 'DCA User', org: 'Alpha Collections', status: 'active', lastLogin: '3 hours ago' },
  { id: 'USR-004', name: 'Jane Beta', email: 'jane@beta.com', role: 'DCA User', org: 'Beta Recovery', status: 'active', lastLogin: '5 hours ago' },
  { id: 'USR-005', name: 'Bob Auditor', email: 'bob@dcamanager.com', role: 'Auditor', org: 'Enterprise', status: 'inactive', lastLogin: '1 week ago' },
  { id: 'USR-006', name: 'Alice Finance', email: 'alice@dcamanager.com', role: 'Finance', org: 'Enterprise', status: 'pending', lastLogin: 'Never' },
];

const roleColors = {
  Admin: 'bg-primary/20 text-primary',
  Manager: 'bg-secondary/20 text-secondary',
  'DCA User': 'bg-warning/20 text-warning',
  Auditor: 'bg-muted text-muted-foreground',
  Finance: 'bg-success/20 text-success',
};

export const UserManagement = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [addDialogOpen, setAddDialogOpen] = useState(false);

  const filteredUsers = userList.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search users..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-background-secondary"
          />
        </div>
        <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="btn-primary">
              <Plus className="w-4 h-4 mr-2" />
              Add New User
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New User</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input placeholder="Enter full name" />
              </div>
              <div className="space-y-2">
                <Label>Email Address</Label>
                <Input type="email" placeholder="user@example.com" />
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                    <SelectItem value="dca_user">DCA User</SelectItem>
                    <SelectItem value="auditor">Auditor</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Organization</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select organization" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="enterprise">Enterprise</SelectItem>
                    <SelectItem value="alpha">Alpha Collections</SelectItem>
                    <SelectItem value="beta">Beta Recovery</SelectItem>
                    <SelectItem value="gamma">Gamma Debt Services</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <Input placeholder="Optional" />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setAddDialogOpen(false)}>Cancel</Button>
              <Button className="btn-primary" onClick={() => setAddDialogOpen(false)}>Create User</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Users Table */}
      <div className="glass-card overflow-hidden">
        <table className="table-glass">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Organization</th>
              <th>Status</th>
              <th>Last Login</th>
              <th className="w-20">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </td>
                <td>
                  <Badge variant="outline" className={roleColors[user.role]}>
                    {user.role}
                  </Badge>
                </td>
                <td className="text-sm">{user.org}</td>
                <td>
                  <Badge variant={
                    user.status === 'active' ? 'default' : 
                    user.status === 'pending' ? 'secondary' : 'outline'
                  } className={
                    user.status === 'active' ? 'bg-success/20 text-success' :
                    user.status === 'pending' ? 'bg-warning/20 text-warning' : ''
                  }>
                    {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                  </Badge>
                </td>
                <td className="text-sm text-muted-foreground">{user.lastLogin}</td>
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
                        View Activity
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Key className="w-4 h-4 mr-2" />
                        Reset Password
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Power className="w-4 h-4 mr-2" />
                        {user.status === 'active' ? 'Deactivate' : 'Activate'}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Role Permissions */}
      <div className="glass-card p-6">
        <h3 className="font-semibold mb-4">Role Permissions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2">Permission</th>
                <th className="text-center py-3 px-2">Admin</th>
                <th className="text-center py-3 px-2">Manager</th>
                <th className="text-center py-3 px-2">DCA User</th>
                <th className="text-center py-3 px-2">Auditor</th>
                <th className="text-center py-3 px-2">Finance</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'View Dashboard', perms: [true, true, true, true, true] },
                { name: 'Manage Cases', perms: [true, true, true, false, false] },
                { name: 'Assign Cases', perms: [true, true, false, false, false] },
                { name: 'View Analytics', perms: [true, true, false, true, true] },
                { name: 'Export Reports', perms: [true, true, false, true, true] },
                { name: 'Manage DCAs', perms: [true, false, false, false, false] },
                { name: 'Manage Users', perms: [true, false, false, false, false] },
                { name: 'System Settings', perms: [true, false, false, false, false] },
              ].map((row, index) => (
                <tr key={index} className="border-b border-border">
                  <td className="py-3 px-2">{row.name}</td>
                  {row.perms.map((perm, i) => (
                    <td key={i} className="text-center py-3 px-2">
                      {perm ? (
                        <span className="text-success">✓</span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
