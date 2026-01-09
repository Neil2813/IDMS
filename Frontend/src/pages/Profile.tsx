import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { authApi } from '@/services/api';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  User,
  Shield,
  Bell,
  Settings,
  Camera,
  Key,
  Smartphone,
  Monitor,
  MapPin,
  LogOut,
  Eye,
  EyeOff,
  Check,
  Loader2
} from 'lucide-react';

interface UserProfile {
  uid: string;
  full_name: string;
  email: string;
  phone: string;
  username: string;
  organization: {
    name: string;
    id: string;
    role: string;
  },
  created_at: any;
}

const Profile = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const { uid } = JSON.parse(storedUser);
          if (uid) {
            const data = await authApi.getProfile(uid);
            setProfile(data);
          }
        }
      } catch (err) {
        console.error("Failed to fetch profile", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProfile();
  }, []);

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex h-[80vh] items-center justify-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="glass-card p-6 animate-slide-up">
          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="w-24 h-24">
                <AvatarImage src="" />
                <AvatarFallback className="text-2xl bg-primary/20 text-primary">
                  {profile?.full_name?.substring(0, 2).toUpperCase() || 'AU'}
                </AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Camera className="w-4 h-4 text-primary-foreground" />
              </button>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h1 className="font-display text-2xl font-bold">{profile?.full_name || 'User'}</h1>
                <Badge className="bg-primary/20 text-primary capitalize">{profile?.organization?.role?.replace('_', ' ') || 'User'}</Badge>
              </div>
              <p className="text-foreground-secondary mt-1">{profile?.email}</p>
              <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                <span>User ID: {profile?.uid?.substring(0, 8)}</span>
                <span>•</span>
                <span>Member since {new Date().getFullYear()}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold">1,245</p>
                  <p className="text-xs text-muted-foreground">Cases Managed</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">892</p>
                  <p className="text-xs text-muted-foreground">Resolved</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-success">71.6%</p>
                  <p className="text-xs text-muted-foreground">Success Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="personal" className="animate-slide-up" style={{ animationDelay: '50ms' }}>
          <TabsList className="bg-background-secondary w-full justify-start">
            <TabsTrigger value="personal" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Personal Info
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="preferences" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Preferences
            </TabsTrigger>
          </TabsList>

          {/* Personal Information */}
          <TabsContent value="personal" className="mt-6">
            <div className="glass-card p-6 space-y-6">
              <h3 className="font-semibold">Personal Information</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input defaultValue={profile?.full_name} className="bg-background-secondary" />
                </div>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input defaultValue={profile?.email} readOnly className="bg-background-secondary opacity-70" />
                </div>
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input defaultValue={profile?.phone} className="bg-background-secondary" />
                </div>
                <div className="space-y-2">
                  <Label>Alternate Email</Label>
                  <Input placeholder="backup@email.com" className="bg-background-secondary" />
                </div>
                <div className="space-y-2">
                  <Label>Job Title</Label>
                  <Input defaultValue={profile?.organization?.role} className="bg-background-secondary" />
                </div>
                <div className="space-y-2">
                  <Label>Organization</Label>
                  <Input defaultValue={profile?.organization?.name} className="bg-background-secondary" />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <Button variant="outline">Cancel</Button>
                <Button className="btn-primary">Save Changes</Button>
              </div>
            </div>
          </TabsContent>

          {/* Security */}
          <TabsContent value="security" className="mt-6 space-y-6">
            {/* Password */}
            <div className="glass-card p-6 space-y-6">
              <h3 className="font-semibold flex items-center gap-2">
                <Key className="w-5 h-5" />
                Change Password
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Current Password</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      className="bg-background-secondary pr-10"
                    />
                    <button
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>New Password</Label>
                  <Input type="password" className="bg-background-secondary" />
                </div>
                <div className="space-y-2">
                  <Label>Confirm New Password</Label>
                  <Input type="password" className="bg-background-secondary" />
                </div>
              </div>

              <Button className="btn-primary">Update Password</Button>
            </div>

            {/* Two-Factor Auth */}
            <div className="glass-card p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Two-Factor Authentication</h3>
                    <p className="text-sm text-muted-foreground">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                </div>
                <Switch
                  checked={twoFactorEnabled}
                  onCheckedChange={setTwoFactorEnabled}
                />
              </div>
            </div>

            {/* Active Sessions */}
            <div className="glass-card p-6 space-y-4">
              <h3 className="font-semibold">Active Sessions</h3>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-background-secondary">
                  <div className="flex items-center gap-3">
                    <Monitor className="w-5 h-5 text-success" />
                    <div>
                      <p className="text-sm font-medium">Chrome on MacOS</p>
                      <p className="text-xs text-muted-foreground">Current session • New York, US</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-success border-success">Active</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-background-secondary">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Safari on iPhone</p>
                      <p className="text-xs text-muted-foreground">2 hours ago • New York, US</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <LogOut className="w-4 h-4 mr-1" />
                    Revoke
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications" className="mt-6">
            <div className="glass-card p-6 space-y-6">
              <h3 className="font-semibold">Email Notifications</h3>

              <div className="space-y-4">
                {[
                  { label: 'Case Assignments', desc: 'New cases assigned to you' },
                  { label: 'SLA Alerts', desc: 'Cases approaching deadlines' },
                  { label: 'Escalations', desc: 'Cases escalated to you' },
                  { label: 'Payment Updates', desc: 'Payment confirmations' },
                  { label: 'Reports', desc: 'Scheduled report delivery' },
                  { label: 'System Announcements', desc: 'Platform updates' },
                  { label: 'Weekly Digest', desc: 'Summary email' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                    <Switch defaultChecked={index < 5} />
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-border">
                <h3 className="font-semibold mb-4">In-App Notifications</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Push Notifications', desc: 'Browser notifications' },
                    { label: 'Sound Alerts', desc: 'Audio for critical items' },
                    { label: 'Badge Counters', desc: 'Notification counts' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <Button variant="outline">Reset to Default</Button>
                <Button className="btn-primary">Save Preferences</Button>
              </div>
            </div>
          </TabsContent>

          {/* Preferences */}
          <TabsContent value="preferences" className="mt-6">
            <div className="glass-card p-6 space-y-6">
              <h3 className="font-semibold">Display Preferences</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Theme</Label>
                  <Select defaultValue="dark">
                    <SelectTrigger className="bg-background-secondary">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="auto">Auto (System)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Language</Label>
                  <Select defaultValue="en">
                    <SelectTrigger className="bg-background-secondary">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Date Format</Label>
                  <Select defaultValue="mdy">
                    <SelectTrigger className="bg-background-secondary">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                      <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                      <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Time Format</Label>
                  <Select defaultValue="12">
                    <SelectTrigger className="bg-background-secondary">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12">12-hour</SelectItem>
                      <SelectItem value="24">24-hour</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Currency</Label>
                  <Select defaultValue="usd">
                    <SelectTrigger className="bg-background-secondary">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="usd">USD ($)</SelectItem>
                      <SelectItem value="eur">EUR (€)</SelectItem>
                      <SelectItem value="gbp">GBP (£)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <Select defaultValue="est">
                    <SelectTrigger className="bg-background-secondary">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="est">Eastern Time (EST)</SelectItem>
                      <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                      <SelectItem value="utc">UTC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="pt-6 border-t border-border">
                <h3 className="font-semibold mb-4">Dashboard Preferences</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Default View</Label>
                    <Select defaultValue="dashboard">
                      <SelectTrigger className="bg-background-secondary">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dashboard">Dashboard</SelectItem>
                        <SelectItem value="cases">Cases</SelectItem>
                        <SelectItem value="analytics">Analytics</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Cases Per Page</Label>
                    <Select defaultValue="25">
                      <SelectTrigger className="bg-background-secondary">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="25">25</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                        <SelectItem value="100">100</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <Button variant="outline">Reset to Default</Button>
                <Button className="btn-primary">Save Preferences</Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
