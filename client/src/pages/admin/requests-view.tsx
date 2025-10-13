import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Loader2, Mail, Phone, FileText, Calendar } from 'lucide-react';
import type { CatalogRequest, ContactRequest } from '@shared/schema';

function formatDate(date: string | Date) {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function RequestsView() {
  const { data: catalogRequests, isLoading: catalogLoading } = useQuery<CatalogRequest[]>({
    queryKey: ['/api/admin/catalog-requests'],
  });

  const { data: contactRequests, isLoading: contactLoading } = useQuery<ContactRequest[]>({
    queryKey: ['/api/admin/contact-requests'],
  });

  const isLoading = catalogLoading || contactLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-heading font-bold" data-testid="heading-requests">
          Управление запросами
        </h2>
        <p className="text-muted-foreground">Просмотр и управление запросами клиентов</p>
      </div>

      <Tabs defaultValue="catalog" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="catalog" data-testid="tab-catalog">
            <FileText className="mr-2 h-4 w-4" />
            Запросы каталога
            {catalogRequests && catalogRequests.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {catalogRequests.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="contact" data-testid="tab-contact">
            <Mail className="mr-2 h-4 w-4" />
            Контактные запросы
            {contactRequests && contactRequests.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {contactRequests.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="catalog" className="space-y-4 mt-6">
          {catalogRequests && catalogRequests.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">Пока нет запросов каталога</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {catalogRequests?.map((request) => (
                <Card key={request.id} className="p-6" data-testid={`card-catalog-${request.id}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1" data-testid={`text-name-${request.id}`}>
                        {request.name}
                      </h3>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(request.createdAt)}
                      </div>
                    </div>
                    <Badge variant="secondary">Запрос каталога</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                      <a
                        href={`tel:${request.phone}`}
                        className="hover:underline"
                        data-testid={`link-phone-${request.id}`}
                      >
                        {request.phone}
                      </a>
                    </div>
                    <div className="flex items-center text-sm">
                      <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                      <a
                        href={`mailto:${request.email}`}
                        className="hover:underline"
                        data-testid={`link-email-${request.id}`}
                      >
                        {request.email}
                      </a>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="contact" className="space-y-4 mt-6">
          {contactRequests && contactRequests.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">Пока нет контактных запросов</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {contactRequests?.map((request) => (
                <Card key={request.id} className="p-6" data-testid={`card-contact-${request.id}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1" data-testid={`text-contact-name-${request.id}`}>
                        {request.name}
                      </h3>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(request.createdAt)}
                      </div>
                    </div>
                    <Badge variant="secondary">Контактный запрос</Badge>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm">
                      <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                      <a
                        href={`tel:${request.phone}`}
                        className="hover:underline"
                        data-testid={`link-contact-phone-${request.id}`}
                      >
                        {request.phone}
                      </a>
                    </div>
                    <div className="flex items-center text-sm">
                      <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                      <a
                        href={`mailto:${request.email}`}
                        className="hover:underline"
                        data-testid={`link-contact-email-${request.id}`}
                      >
                        {request.email}
                      </a>
                    </div>
                    {request.message && (
                      <div className="mt-3 pt-3 border-t">
                        <p className="text-sm font-medium mb-1">Сообщение:</p>
                        <p className="text-sm text-muted-foreground whitespace-pre-wrap" data-testid={`text-message-${request.id}`}>
                          {request.message}
                        </p>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
