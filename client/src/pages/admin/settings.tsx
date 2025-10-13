import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, Save, Key, MessageSquare, Phone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { SiteSettings } from '@shared/schema';

export default function Settings() {
  const { toast } = useToast();

  // Fetch site settings
  const { data: settings, isLoading } = useQuery<SiteSettings>({
    queryKey: ['/api/admin/settings'],
  });

  // Update settings mutation
  const updateSettingsMutation = useMutation({
    mutationFn: async (data: Partial<SiteSettings>) => {
      const res = await apiRequest('PATCH', `/api/admin/settings/${settings?.id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/settings'] });
      queryClient.invalidateQueries({ queryKey: ['/api/content/settings'] });
      toast({ title: 'Settings updated successfully' });
    },
    onError: () => {
      toast({ title: 'Failed to update settings', variant: 'destructive' });
    },
  });

  // Change password mutation
  const changePasswordMutation = useMutation({
    mutationFn: async (data: { currentPassword: string; newPassword: string }) => {
      const res = await apiRequest('POST', '/api/admin/change-password', data);
      return await res.json();
    },
    onSuccess: () => {
      toast({ title: 'Password changed successfully' });
    },
    onError: (error: any) => {
      toast({ title: error.message || 'Failed to change password', variant: 'destructive' });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold" data-testid="heading-settings">
          Settings
        </h1>
        <p className="text-muted-foreground">Manage admin credentials, integrations, and contact information</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : settings ? (
        <Tabs defaultValue="admin" className="space-y-4">
          <TabsList>
            <TabsTrigger value="admin" data-testid="tab-admin">
              <Key className="h-4 w-4 mr-2" />
              Admin Credentials
            </TabsTrigger>
            <TabsTrigger value="telegram" data-testid="tab-telegram">
              <MessageSquare className="h-4 w-4 mr-2" />
              Telegram Bot
            </TabsTrigger>
            <TabsTrigger value="contact" data-testid="tab-contact">
              <Phone className="h-4 w-4 mr-2" />
              Contact Information
            </TabsTrigger>
          </TabsList>

          <TabsContent value="admin">
            <AdminCredentialsTab
              onChangePassword={(data) => changePasswordMutation.mutate(data)}
              isChanging={changePasswordMutation.isPending}
            />
          </TabsContent>

          <TabsContent value="telegram">
            <TelegramBotTab
              settings={settings}
              onSave={(data) => updateSettingsMutation.mutate(data)}
              isSaving={updateSettingsMutation.isPending}
            />
          </TabsContent>

          <TabsContent value="contact">
            <ContactInformationTab
              settings={settings}
              onSave={(data) => updateSettingsMutation.mutate(data)}
              isSaving={updateSettingsMutation.isPending}
            />
          </TabsContent>
        </Tabs>
      ) : null}
    </div>
  );
}

function AdminCredentialsTab({
  onChangePassword,
  isChanging,
}: {
  onChangePassword: (data: { currentPassword: string; newPassword: string }) => void;
  isChanging: boolean;
}) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    onChangePassword({ currentPassword, newPassword });
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Change Admin Password</CardTitle>
        <CardDescription>Update your admin account password</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currentPassword">Current Password</Label>
            <Input
              id="currentPassword"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              data-testid="input-current-password"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="newPassword">New Password</Label>
            <Input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              data-testid="input-new-password"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm New Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              data-testid="input-confirm-password"
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button type="submit" disabled={isChanging} data-testid="button-change-password">
            {isChanging ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Changing...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Change Password
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function TelegramBotTab({
  settings,
  onSave,
  isSaving,
}: {
  settings: SiteSettings;
  onSave: (data: Partial<SiteSettings>) => void;
  isSaving: boolean;
}) {
  const [formData, setFormData] = useState({
    telegramBotToken: settings.telegramBotToken || '',
    telegramChatId: settings.telegramChatId || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Telegram Bot Configuration</CardTitle>
        <CardDescription>
          Configure Telegram bot to receive form submissions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="telegramBotToken">Bot Token</Label>
            <Input
              id="telegramBotToken"
              type="password"
              value={formData.telegramBotToken}
              onChange={(e) => setFormData({ ...formData, telegramBotToken: e.target.value })}
              placeholder="1234567890:ABCdefGHIjklMNOpqrsTUVwxyz"
              data-testid="input-telegram-bot-token"
            />
            <p className="text-xs text-muted-foreground">
              Get your bot token from @BotFather on Telegram
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="telegramChatId">Chat ID / Group ID</Label>
            <Input
              id="telegramChatId"
              value={formData.telegramChatId}
              onChange={(e) => setFormData({ ...formData, telegramChatId: e.target.value })}
              placeholder="-1001234567890"
              data-testid="input-telegram-chat-id"
            />
            <p className="text-xs text-muted-foreground">
              Chat ID where notifications will be sent (can be a group or channel ID)
            </p>
          </div>

          <Button type="submit" disabled={isSaving} data-testid="button-save-telegram">
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Configuration
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function ContactInformationTab({
  settings,
  onSave,
  isSaving,
}: {
  settings: SiteSettings;
  onSave: (data: Partial<SiteSettings>) => void;
  isSaving: boolean;
}) {
  const [formData, setFormData] = useState({
    companyName: settings.companyName,
    phoneNumber: settings.phoneNumber,
    whatsappNumber: settings.whatsappNumber,
    telegramUsername: settings.telegramUsername,
    email: settings.email,
    address: settings.address,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact Information</CardTitle>
        <CardDescription>
          Manage contact details displayed on the website
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="companyName">Company Name</Label>
            <Input
              id="companyName"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              data-testid="input-company-name"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input
                id="phoneNumber"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                placeholder="+7 (XXX) XXX-XX-XX"
                data-testid="input-phone-number"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
              <Input
                id="whatsappNumber"
                value={formData.whatsappNumber}
                onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                placeholder="+7 (XXX) XXX-XX-XX"
                data-testid="input-whatsapp-number"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="telegramUsername">Telegram Username</Label>
              <Input
                id="telegramUsername"
                value={formData.telegramUsername}
                onChange={(e) => setFormData({ ...formData, telegramUsername: e.target.value })}
                placeholder="@username"
                data-testid="input-telegram-username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="info@company.com"
                data-testid="input-email"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="City, Street, Building"
              data-testid="input-address"
            />
          </div>

          <Button type="submit" disabled={isSaving} data-testid="button-save-contact">
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Information
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
