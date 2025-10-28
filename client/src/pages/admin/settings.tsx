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
      toast({ title: 'Настройки успешно обновлены' });
    },
    onError: () => {
      toast({ title: 'Не удалось обновить настройки', variant: 'destructive' });
    },
  });

  // Change password mutation
  const changePasswordMutation = useMutation({
    mutationFn: async (data: { currentPassword: string; newPassword: string }) => {
      const res = await apiRequest('POST', '/api/admin/change-password', data);
      return await res.json();
    },
    onSuccess: () => {
      toast({ title: 'Пароль успешно изменён' });
    },
    onError: (error: any) => {
      toast({ title: error.message || 'Не удалось изменить пароль', variant: 'destructive' });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold" data-testid="heading-settings">
          Настройки
        </h1>
        <p className="text-muted-foreground">Управление доступом, интеграциями и контактами</p>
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
              Доступ администратора
            </TabsTrigger>
            <TabsTrigger value="telegram" data-testid="tab-telegram">
              <MessageSquare className="h-4 w-4 mr-2" />
              Telegram-бот
            </TabsTrigger>
            <TabsTrigger value="contact" data-testid="tab-contact">
              <Phone className="h-4 w-4 mr-2" />
              Контактная информация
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
        <CardTitle>Изменить пароль администратора</CardTitle>
        <CardDescription>Обновите пароль учётной записи администратора</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currentPassword">Текущий пароль</Label>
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
            <Label htmlFor="newPassword">Новый пароль</Label>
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
            <Label htmlFor="confirmPassword">Подтвердите новый пароль</Label>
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
                Изменение...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Изменить пароль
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
        <CardTitle>Настройка Telegram-бота</CardTitle>
        <CardDescription>
          Настройте Telegram-бота для получения заявок с форм
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="telegramBotToken">Токен бота</Label>
            <Input
              id="telegramBotToken"
              type="password"
              value={formData.telegramBotToken}
              onChange={(e) => setFormData({ ...formData, telegramBotToken: e.target.value })}
              placeholder="1234567890:ABCdefGHIjklMNOpqrsTUVwxyz"
              data-testid="input-telegram-bot-token"
            />
            <p className="text-xs text-muted-foreground">
              Получите токен у @BotFather в Telegram
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="telegramChatId">Chat ID / ID группы</Label>
            <Input
              id="telegramChatId"
              value={formData.telegramChatId}
              onChange={(e) => setFormData({ ...formData, telegramChatId: e.target.value })}
              placeholder="-1001234567890"
              data-testid="input-telegram-chat-id"
            />
            <p className="text-xs text-muted-foreground">
              Chat ID, куда будут отправляться уведомления (группа или канал)
            </p>
          </div>

          <Button type="submit" disabled={isSaving} data-testid="button-save-telegram">
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Сохранение...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Сохранить настройки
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
        <CardTitle>Контактная информация</CardTitle>
        <CardDescription>
          Управление контактными данными, отображаемыми на сайте
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="companyName">Название компании</Label>
            <Input
              id="companyName"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              data-testid="input-company-name"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Телефон</Label>
              <Input
                id="phoneNumber"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                placeholder="+7 (XXX) XXX-XX-XX"
                data-testid="input-phone-number"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="whatsappNumber">WhatsApp</Label>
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
              <Label htmlFor="telegramUsername">Имя пользователя Telegram</Label>
              <Input
                id="telegramUsername"
                value={formData.telegramUsername}
                onChange={(e) => setFormData({ ...formData, telegramUsername: e.target.value })}
                placeholder="@username"
                data-testid="input-telegram-username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Электронная почта</Label>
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
            <Label htmlFor="address">Адрес</Label>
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
                Сохранение...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Сохранить информацию
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
