import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Package, Mail, FileText } from 'lucide-react';

interface Stats {
  collectionsCount: number;
  catalogRequestsCount: number;
  contactRequestsCount: number;
}

export default function AdminDashboard() {
  const { data: stats, isLoading } = useQuery<Stats>({
    queryKey: ['/api/admin/stats'],
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-heading font-bold">Панель управления</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="p-6 animate-pulse">
              <div className="h-20 bg-muted rounded" />
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Коллекции',
      value: stats?.collectionsCount || 0,
      icon: Package,
      color: 'text-blue-600',
    },
    {
      title: 'Запросы каталога',
      value: stats?.catalogRequestsCount || 0,
      icon: FileText,
      color: 'text-purple-600',
    },
    {
      title: 'Контактные запросы',
      value: stats?.contactRequestsCount || 0,
      icon: Mail,
      color: 'text-green-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-heading font-bold" data-testid="heading-dashboard">
          Панель управления
        </h2>
        <p className="text-muted-foreground">Обзор данных вашей швейной фабрики</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat) => (
          <Card key={stat.title} className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-3xl font-bold" data-testid={`stat-${stat.title.toLowerCase().replace(' ', '-')}`}>
                  {stat.value}
                </p>
              </div>
              <div className={`p-4 rounded-full bg-muted ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-2">Добро пожаловать в панель администратора Batyr</h3>
        <p className="text-muted-foreground">
          Управляйте коллекциями, просматривайте запросы клиентов и отслеживайте ваш бизнес. Используйте боковую панель для навигации между разделами.
        </p>
      </Card>
    </div>
  );
}
