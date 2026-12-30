/**
 * Settings Page
 * Comprehensive settings with 9 tabs for all configurations
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  User,
  Bell,
  Shield,
  Database,
  Palette,
  Globe,
  Zap,
  CreditCard,
  HelpCircle,
  Save,
  RefreshCw,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type SettingsTab =
  | 'profile'
  | 'notifications'
  | 'security'
  | 'data'
  | 'appearance'
  | 'language'
  | 'integrations'
  | 'billing'
  | 'help';

const tabs: {
  key: SettingsTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}[] = [
  {
    key: 'profile',
    label: 'Profile',
    icon: User,
    description: 'Manage your personal information',
  },
  {
    key: 'notifications',
    label: 'Notifications',
    icon: Bell,
    description: 'Configure notification preferences',
  },
  {
    key: 'security',
    label: 'Security',
    icon: Shield,
    description: 'Password and authentication settings',
  },
  {
    key: 'data',
    label: 'Data & Privacy',
    icon: Database,
    description: 'Data management and privacy controls',
  },
  {
    key: 'appearance',
    label: 'Appearance',
    icon: Palette,
    description: 'Customize the look and feel',
  },
  {
    key: 'language',
    label: 'Language & Region',
    icon: Globe,
    description: 'Language and regional settings',
  },
  {
    key: 'integrations',
    label: 'Integrations',
    icon: Zap,
    description: 'Connect third-party services',
  },
  {
    key: 'billing',
    label: 'Billing',
    icon: CreditCard,
    description: 'Subscription and payment settings',
  },
  {
    key: 'help',
    label: 'Help & Support',
    icon: HelpCircle,
    description: 'Get help and contact support',
  },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = React.useState<SettingsTab>('profile');
  const [hasChanges, setHasChanges] = React.useState(false);

  // Profile settings
  const [profile, setProfile] = React.useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+62 812 3456 7890',
    company: 'My Business',
    role: 'Entrepreneur',
    bio: 'Passionate about building sustainable businesses',
  });

  // Notification settings
  const [notifications, setNotifications] = React.useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    marketingEmails: false,
    weeklyReport: true,
    opportunityAlerts: true,
    strategyUpdates: true,
  });

  // Security settings
  const [security, setSecuritySettings] = React.useState({
    twoFactorEnabled: false,
    sessionTimeout: 30,
    loginAlerts: true,
  });

  // Appearance settings
  const [appearance, setAppearance] = React.useState({
    theme: 'light',
    accentColor: 'blue',
    fontSize: 'medium',
    compactMode: false,
  });

  // Language settings
  const [language, setLanguage] = React.useState({
    language: 'en',
    timezone: 'Asia/Jakarta',
    dateFormat: 'DD/MM/YYYY',
    currency: 'IDR',
  });

  const handleSave = () => {
    console.log('Saving settings...', {
      profile,
      notifications,
      security,
      appearance,
      language,
    });
    setHasChanges(false);
    // In production: save to API
  };

  const handleReset = () => {
    // Reset to defaults
    setHasChanges(false);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">Personal Information</h3>
              <p className="text-sm text-muted-foreground">
                Update your personal details and contact information
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <Input
                  value={profile.name}
                  onChange={(e) => {
                    setProfile({ ...profile, name: e.target.value });
                    setHasChanges(true);
                  }}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input
                  type="email"
                  value={profile.email}
                  onChange={(e) => {
                    setProfile({ ...profile, email: e.target.value });
                    setHasChanges(true);
                  }}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone</label>
                <Input
                  value={profile.phone}
                  onChange={(e) => {
                    setProfile({ ...profile, phone: e.target.value });
                    setHasChanges(true);
                  }}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Company</label>
                <Input
                  value={profile.company}
                  onChange={(e) => {
                    setProfile({ ...profile, company: e.target.value });
                    setHasChanges(true);
                  }}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Role</label>
                <Input
                  value={profile.role}
                  onChange={(e) => {
                    setProfile({ ...profile, role: e.target.value });
                    setHasChanges(true);
                  }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Bio</label>
              <textarea
                value={profile.bio}
                onChange={(e) => {
                  setProfile({ ...profile, bio: e.target.value });
                  setHasChanges(true);
                }}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                rows={4}
              />
            </div>

            <div className="flex items-center gap-4 rounded-lg border p-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                {profile.name.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="font-medium">Profile Picture</p>
                <p className="text-sm text-muted-foreground">
                  Upload a profile picture (JPG, PNG, max 2MB)
                </p>
              </div>
              <Button variant="outline">Upload</Button>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">Notification Preferences</h3>
              <p className="text-sm text-muted-foreground">
                Choose how you want to be notified
              </p>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Communication Channels</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive notifications via email' },
                    { key: 'pushNotifications', label: 'Push Notifications', description: 'Receive push notifications in browser' },
                    { key: 'smsNotifications', label: 'SMS Notifications', description: 'Receive important alerts via SMS' },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications[item.key as keyof typeof notifications] as boolean}
                        onChange={(e) => {
                          setNotifications({ ...notifications, [item.key]: e.target.checked });
                          setHasChanges(true);
                        }}
                        className="h-4 w-4"
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Content Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { key: 'marketingEmails', label: 'Marketing Emails', description: 'Receive updates about new features and tips' },
                    { key: 'weeklyReport', label: 'Weekly Report', description: 'Get weekly summary of your activities' },
                    { key: 'opportunityAlerts', label: 'Opportunity Alerts', description: 'Notify when new opportunities are found' },
                    { key: 'strategyUpdates', label: 'Strategy Updates', description: 'Updates on your business strategies' },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications[item.key as keyof typeof notifications] as boolean}
                        onChange={(e) => {
                          setNotifications({ ...notifications, [item.key]: e.target.checked });
                          setHasChanges(true);
                        }}
                        className="h-4 w-4"
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">Security Settings</h3>
              <p className="text-sm text-muted-foreground">
                Manage your account security and authentication
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Password</CardTitle>
                <CardDescription>Change your password regularly for security</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Current Password</label>
                  <Input type="password" placeholder="Enter current password" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">New Password</label>
                  <Input type="password" placeholder="Enter new password" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Confirm New Password</label>
                  <Input type="password" placeholder="Confirm new password" />
                </div>
                <Button>Change Password</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Two-Factor Authentication</CardTitle>
                <CardDescription>Add an extra layer of security to your account</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">2FA Status</p>
                    <p className="text-sm text-muted-foreground">
                      {security.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                    </p>
                  </div>
                  <Button
                    variant={security.twoFactorEnabled ? 'destructive' : 'default'}
                    onClick={() => {
                      setSecuritySettings({
                        ...security,
                        twoFactorEnabled: !security.twoFactorEnabled,
                      });
                      setHasChanges(true);
                    }}
                  >
                    {security.twoFactorEnabled ? 'Disable' : 'Enable'} 2FA
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Session Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Session Timeout (minutes)</label>
                  <Input
                    type="number"
                    value={security.sessionTimeout}
                    onChange={(e) => {
                      setSecuritySettings({
                        ...security,
                        sessionTimeout: parseInt(e.target.value) || 30,
                      });
                      setHasChanges(true);
                    }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Login Alerts</p>
                    <p className="text-sm text-muted-foreground">
                      Get notified of new login attempts
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={security.loginAlerts}
                    onChange={(e) => {
                      setSecuritySettings({ ...security, loginAlerts: e.target.checked });
                      setHasChanges(true);
                    }}
                    className="h-4 w-4"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'data':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">Data & Privacy</h3>
              <p className="text-sm text-muted-foreground">
                Manage your data and privacy preferences
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Data Export</CardTitle>
                <CardDescription>Download a copy of your data</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline">
                  <Database className="mr-2 h-4 w-4" />
                  Export All Data
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Data Sync</CardTitle>
                <CardDescription>Manage offline data synchronization</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Auto Sync</p>
                    <p className="text-sm text-muted-foreground">
                      Automatically sync data when online
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Sync on WiFi Only</p>
                    <p className="text-sm text-muted-foreground">
                      Only sync when connected to WiFi
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="h-4 w-4" />
                </div>
                <Button variant="outline">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Sync Now
                </Button>
              </CardContent>
            </Card>

            <Card className="border-destructive">
              <CardHeader>
                <CardTitle className="text-base text-destructive">Danger Zone</CardTitle>
                <CardDescription>Irreversible actions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Clear All Data</p>
                    <p className="text-sm text-muted-foreground">
                      Remove all local data (cannot be undone)
                    </p>
                  </div>
                  <Button variant="destructive">Clear Data</Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Delete Account</p>
                    <p className="text-sm text-muted-foreground">
                      Permanently delete your account and all data
                    </p>
                  </div>
                  <Button variant="destructive">Delete Account</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'appearance':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">Appearance</h3>
              <p className="text-sm text-muted-foreground">
                Customize how the app looks
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Theme</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  {['light', 'dark', 'system'].map((theme) => (
                    <div
                      key={theme}
                      className={cn(
                        'cursor-pointer rounded-lg border-2 p-4 text-center transition-all',
                        appearance.theme === theme
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      )}
                      onClick={() => {
                        setAppearance({ ...appearance, theme });
                        setHasChanges(true);
                      }}
                    >
                      <p className="font-medium capitalize">{theme}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Accent Color</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-6">
                  {['blue', 'green', 'purple', 'orange', 'red', 'pink'].map((color) => (
                    <div
                      key={color}
                      className={cn(
                        'h-12 w-12 cursor-pointer rounded-full transition-all',
                        `bg-${color}-500`,
                        appearance.accentColor === color && 'ring-4 ring-offset-2'
                      )}
                      onClick={() => {
                        setAppearance({ ...appearance, accentColor: color });
                        setHasChanges(true);
                      }}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Display Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Font Size</label>
                  <select
                    value={appearance.fontSize}
                    onChange={(e) => {
                      setAppearance({ ...appearance, fontSize: e.target.value });
                      setHasChanges(true);
                    }}
                    className="w-full rounded-md border bg-background px-3 py-2"
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Compact Mode</p>
                    <p className="text-sm text-muted-foreground">
                      Reduce spacing for more content
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={appearance.compactMode}
                    onChange={(e) => {
                      setAppearance({ ...appearance, compactMode: e.target.checked });
                      setHasChanges(true);
                    }}
                    className="h-4 w-4"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'language':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">Language & Region</h3>
              <p className="text-sm text-muted-foreground">
                Set your language and regional preferences
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Language</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Display Language</label>
                  <select
                    value={language.language}
                    onChange={(e) => {
                      setLanguage({ ...language, language: e.target.value });
                      setHasChanges(true);
                    }}
                    className="w-full rounded-md border bg-background px-3 py-2"
                  >
                    <option value="en">English</option>
                    <option value="id">Bahasa Indonesia</option>
                    <option value="zh">中文</option>
                    <option value="ja">日本語</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Regional Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Timezone</label>
                  <select
                    value={language.timezone}
                    onChange={(e) => {
                      setLanguage({ ...language, timezone: e.target.value });
                      setHasChanges(true);
                    }}
                    className="w-full rounded-md border bg-background px-3 py-2"
                  >
                    <option value="Asia/Jakarta">Asia/Jakarta (GMT+7)</option>
                    <option value="Asia/Singapore">Asia/Singapore (GMT+8)</option>
                    <option value="Asia/Tokyo">Asia/Tokyo (GMT+9)</option>
                    <option value="UTC">UTC (GMT+0)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Date Format</label>
                  <select
                    value={language.dateFormat}
                    onChange={(e) => {
                      setLanguage({ ...language, dateFormat: e.target.value });
                      setHasChanges(true);
                    }}
                    className="w-full rounded-md border bg-background px-3 py-2"
                  >
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Currency</label>
                  <select
                    value={language.currency}
                    onChange={(e) => {
                      setLanguage({ ...language, currency: e.target.value });
                      setHasChanges(true);
                    }}
                    className="w-full rounded-md border bg-background px-3 py-2"
                  >
                    <option value="IDR">IDR (Rp)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                  </select>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'integrations':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">Integrations</h3>
              <p className="text-sm text-muted-foreground">
                Connect third-party services and APIs
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { name: 'Google Maps', status: 'connected', description: 'Location and mapping services' },
                { name: 'Google Places', status: 'connected', description: 'Business data and reviews' },
                { name: 'Stripe', status: 'disconnected', description: 'Payment processing' },
                { name: 'Mailchimp', status: 'disconnected', description: 'Email marketing' },
                { name: 'Slack', status: 'disconnected', description: 'Team notifications' },
                { name: 'Zapier', status: 'disconnected', description: 'Workflow automation' },
              ].map((integration) => (
                <Card key={integration.name}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{integration.name}</CardTitle>
                      <Badge variant={integration.status === 'connected' ? 'default' : 'outline'}>
                        {integration.status}
                      </Badge>
                    </div>
                    <CardDescription>{integration.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant={integration.status === 'connected' ? 'destructive' : 'default'}
                      size="sm"
                      className="w-full"
                    >
                      {integration.status === 'connected' ? 'Disconnect' : 'Connect'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'billing':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">Billing & Subscription</h3>
              <p className="text-sm text-muted-foreground">
                Manage your subscription and payment methods
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Current Plan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold">Free Plan</p>
                    <p className="text-sm text-muted-foreground">
                      Limited features, perfect for getting started
                    </p>
                  </div>
                  <Button>Upgrade</Button>
                </div>
                <div className="grid gap-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span>Market Analyses</span>
                    <span className="font-medium">5 / 10 used</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Reports</span>
                    <span className="font-medium">2 / 5 used</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Strategies</span>
                    <span className="font-medium">3 / 10 used</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">No payment method added</p>
                <Button variant="outline" className="mt-4">
                  Add Payment Method
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Billing History</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">No billing history</p>
              </CardContent>
            </Card>
          </div>
        );

      case 'help':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">Help & Support</h3>
              <p className="text-sm text-muted-foreground">
                Get help and contact our support team
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Documentation</CardTitle>
                  <CardDescription>Learn how to use the platform</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    View Docs
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Video Tutorials</CardTitle>
                  <CardDescription>Watch step-by-step guides</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    Watch Videos
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Community Forum</CardTitle>
                  <CardDescription>Connect with other users</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    Visit Forum
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Contact Support</CardTitle>
                  <CardDescription>Get help from our team</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">Contact Us</Button>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">System Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Version</span>
                  <span className="font-medium">1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Updated</span>
                  <span className="font-medium">2024-01-15</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Database Size</span>
                  <span className="font-medium">24.5 MB</span>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="mt-2 text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>

      {/* Settings Layout */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar */}
        <div className="space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-all',
                  activeTab === tab.key
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-muted'
                )}
              >
                <Icon className="h-5 w-5" />
                <div className="flex-1">
                  <p className="font-medium">{tab.label}</p>
                  <p className={cn(
                    'text-xs',
                    activeTab === tab.key ? 'text-primary-foreground/80' : 'text-muted-foreground'
                  )}>
                    {tab.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <Card>
            <CardContent className="pt-6">
              {renderTabContent()}
            </CardContent>
          </Card>

          {/* Save Bar */}
          {hasChanges && (
            <Card className="mt-4 border-primary">
              <CardContent className="flex items-center justify-between pt-6">
                <p className="text-sm font-medium">You have unsaved changes</p>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={handleReset}>
                    Reset
                  </Button>
                  <Button onClick={handleSave}>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

// Made with Bob
