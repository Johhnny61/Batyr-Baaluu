import { useEffect } from 'react';
import { useLocation, Route, Switch, Link } from 'wouter';
import { useAuth } from '@/components/auth-provider';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarHeader,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, Package, Mail, LogOut, Loader2, FileEdit, Settings } from 'lucide-react';
import CollectionsManagement from './admin/collections-management';
import RequestsView from './admin/requests-view';
import AdminDashboard from './admin/dashboard';
import ContentEditor from './admin/content-editor';
import SettingsPage from './admin/settings';

const menuItems = [
  {
    title: 'Панель управления',
    url: '/admin',
    icon: LayoutDashboard,
  },
  {
    title: 'Контент',
    url: '/admin/content',
    icon: FileEdit,
  },
  {
    title: 'Коллекции',
    url: '/admin/collections',
    icon: Package,
  },
  {
    title: 'Запросы',
    url: '/admin/requests',
    icon: Mail,
  },
  {
    title: 'Настройки',
    url: '/admin/settings',
    icon: Settings,
  },
];

function AppSidebar() {
  const { logout, user } = useAuth();
  const [location] = useLocation();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b">
        <div className="space-y-1">
          <h2 className="text-lg font-heading font-bold">Batyr Админ</h2>
          <p className="text-xs text-muted-foreground">Вы вошли как {user?.username}</p>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Управление</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`link-admin-${item.title.toLowerCase()}`}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t">
        <Button
          variant="outline"
          className="w-full justify-start"
          onClick={handleLogout}
          data-testid="button-logout"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Выйти
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}

export default function AdminPanel() {
  const { isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setLocation('/admin-login');
    }
  }, [isAuthenticated, isLoading, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="text-muted-foreground">Загрузка...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const style = {
    '--sidebar-width': '16rem',
    '--sidebar-width-icon': '3rem',
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b bg-background">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <h1 className="text-xl font-heading font-bold">Панель администратора</h1>
            <div className="w-10" />
          </header>
          <main className="flex-1 overflow-auto bg-muted/20">
            <Switch>
              <Route path="/admin" component={AdminDashboard} />
              <Route path="/admin/content" component={ContentEditor} />
              <Route path="/admin/collections" component={CollectionsManagement} />
              <Route path="/admin/requests" component={RequestsView} />
              <Route path="/admin/settings" component={SettingsPage} />
            </Switch>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
