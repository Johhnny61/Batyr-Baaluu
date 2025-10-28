import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { Edit, Plus, Upload } from "lucide-react";
import type { SiteContent } from "@shared/schema";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { ImageUploader } from "@/components/ImageUploader";

const sections = [
  {
    id: 'hero',
    label: 'Секция Герой',
    description: 'Главная секция на верхней части сайта',
    elements: [
      { key: 'hero.title', label: 'Заголовок', type: 'text' },
      { key: 'hero.subtitle', label: 'Подзаголовок', type: 'text' },
      { key: 'hero.description', label: 'Описание', type: 'textarea' },
    ],
    hasBackground: true,
  },
  {
    id: 'about',
    label: 'О нас',
    description: 'Секция о производстве',
    elements: [
      { key: 'about.title', label: 'Заголовок', type: 'text' },
      { key: 'about.content', label: 'Содержание', type: 'textarea' },
    ],
    hasBackground: true,
  },
  {
    id: 'collections',
    label: 'Коллекции',
    description: 'Секция коллекций',
    elements: [
      { key: 'collections.title', label: 'Заголовок', type: 'text' },
      { key: 'collections.subtitle', label: 'Подзаголовок', type: 'text' },
    ],
    hasBackground: false,
  },
  {
    id: 'whyus',
    label: 'Почему мы',
    description: 'Преимущества работы с нами',
    elements: [
      { key: 'whyus.title', label: 'Заголовок', type: 'text' },
      { key: 'whyus.subtitle', label: 'Подзаголовок', type: 'text' },
    ],
    hasBackground: false,
  },
  {
    id: 'process',
    label: 'Процесс работы',
    description: 'Этапы производства',
    elements: [
      { key: 'process.title', label: 'Заголовок', type: 'text' },
      { key: 'process.subtitle', label: 'Подзаголовок', type: 'text' },
    ],
    hasBackground: false,
  },
];

export default function ContentEditor() {
  const { toast } = useToast();
  const [selectedSection, setSelectedSection] = useState<typeof sections[0] | null>(null);

  const { data: siteContent = [] } = useQuery<SiteContent[]>({
    queryKey: ['/api/site-content'],
  });

  const form = useForm();

  const saveMutation = useMutation({
    mutationFn: async (data: any) => {
      const requests = [];
      
      // Обход вложенной структуры
      for (const [sectionKey, sectionData] of Object.entries(data)) {
        for (const [elementKey, elementData] of Object.entries(sectionData as any)) {
          const fullKey = `${sectionKey}.${elementKey}`;
          requests.push(
            apiRequest('POST', '/api/admin/site-content', {
              key: fullKey,
              ...(elementData as Record<string, any>),
            })
          );
        }
      }
      
      await Promise.all(requests);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/site-content'] });
      toast({ title: "Контент успешно сохранен" });
      setSelectedSection(null);
      form.reset();
    },
    onError: (error: Error) => {
      toast({ 
        title: "Ошибка сохранения", 
        description: error.message,
        variant: "destructive" 
      });
    },
  });

  const openEditor = (section: typeof sections[0]) => {
    setSelectedSection(section);
    
    // Заполнение формы из БД
    const formData: any = {};
    
    section.elements.forEach((element, index) => {
      const content = siteContent.find(item => item.key === element.key);
      
      if (!formData[section.id]) {
        formData[section.id] = {};
      }
      
      formData[section.id][element.key.split('.')[1]] = {
        contentRu: content?.contentRu || '',
        contentEn: content?.contentEn || '',
        fontFamily: content?.fontFamily || 'inherit',
        textColor: content?.textColor || '#000000',
        ...(section.hasBackground && index === 0 ? {
          backgroundType: content?.backgroundType || 'none',
          backgroundColor: content?.backgroundColor || '#9333EA',
          backgroundImage: content?.backgroundImage || '',
          backgroundOpacity: content?.backgroundOpacity || '100',
          backgroundBlur: content?.backgroundBlur || '0',
        } : {}),
      };
    });
    
    form.reset(formData);
  };

  const handleSave = (data: any) => {
    saveMutation.mutate(data);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="heading-content-editor">Редактор контента</h1>
        <p className="text-muted-foreground mt-2">Управление всеми секциями сайта</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map((section) => (
          <Card key={section.id} className="p-6 space-y-4 hover-elevate">
            <div>
              <h3 className="text-lg font-semibold">{section.label}</h3>
              <p className="text-sm text-muted-foreground mt-1">{section.description}</p>
              <p className="text-xs text-muted-foreground mt-2">
                {section.elements.length} элементов
              </p>
            </div>
            <Button 
              onClick={() => openEditor(section)} 
              className="w-full"
              data-testid={`button-edit-${section.id}`}
            >
              <Edit className="w-4 h-4 mr-2" />
              Редактировать
            </Button>
          </Card>
        ))}
      </div>

      {selectedSection && (
        <Dialog open={!!selectedSection} onOpenChange={() => setSelectedSection(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedSection.label}</DialogTitle>
            </DialogHeader>

            <form onSubmit={form.handleSubmit(handleSave)} className="space-y-6">
              {selectedSection.elements.map((element, index) => {
                const sectionId = selectedSection.id;
                const elementId = element.key.split('.')[1];
                const basePath = `${sectionId}.${elementId}`;

                return (
                  <Card key={element.key} className="p-6">
                    <h4 className="font-semibold mb-4">{element.label}</h4>

                    <Tabs defaultValue="ru" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="ru">🇷🇺 Русский</TabsTrigger>
                        <TabsTrigger value="en">🇬🇧 English</TabsTrigger>
                        <TabsTrigger value="style">🎨 Стиль</TabsTrigger>
                      </TabsList>

                      <TabsContent value="ru" forceMount className="data-[state=inactive]:hidden">
                        <div className="space-y-2">
                          <Label>Русский текст</Label>
                          {element.type === 'text' ? (
                            <Input
                              {...form.register(`${basePath}.contentRu`)}
                              placeholder="Введите текст на русском"
                              data-testid={`input-${element.key}-ru`}
                            />
                          ) : (
                            <Textarea
                              {...form.register(`${basePath}.contentRu`)}
                              placeholder="Введите текст на русском"
                              rows={4}
                              data-testid={`textarea-${element.key}-ru`}
                            />
                          )}
                        </div>
                      </TabsContent>

                      <TabsContent value="en" forceMount className="data-[state=inactive]:hidden">
                        <div className="space-y-2">
                          <Label>English text</Label>
                          {element.type === 'text' ? (
                            <Input
                              {...form.register(`${basePath}.contentEn`)}
                              placeholder="Enter text in English"
                              data-testid={`input-${element.key}-en`}
                            />
                          ) : (
                            <Textarea
                              {...form.register(`${basePath}.contentEn`)}
                              placeholder="Enter text in English"
                              rows={4}
                              data-testid={`textarea-${element.key}-en`}
                            />
                          )}
                        </div>
                      </TabsContent>

                      <TabsContent value="style" forceMount className="data-[state=inactive]:hidden">
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label>Шрифт</Label>
                            <Select 
                              value={form.watch(`${basePath}.fontFamily`) || 'inherit'}
                              onValueChange={(value) => form.setValue(`${basePath}.fontFamily`, value)}
                            >
                              <SelectTrigger data-testid={`select-${element.key}-font`}>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="inherit">По умолчанию</SelectItem>
                                <SelectItem value="Inter">Inter</SelectItem>
                                <SelectItem value="Montserrat">Montserrat</SelectItem>
                                <SelectItem value="Playfair Display">Playfair Display</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Цвет текста</Label>
                            <div className="flex gap-2">
                              <Input
                                type="color"
                                value={form.watch(`${basePath}.textColor`) || '#000000'}
                                onChange={(e) => form.setValue(`${basePath}.textColor`, e.target.value)}
                                className="w-20 h-10"
                                data-testid={`color-${element.key}-text`}
                              />
                              <Input
                                value={form.watch(`${basePath}.textColor`) || '#000000'}
                                onChange={(e) => form.setValue(`${basePath}.textColor`, e.target.value)}
                                placeholder="#000000"
                                data-testid={`input-${element.key}-textcolor`}
                              />
                            </div>
                          </div>

                          {/* Настройки фона только для первого элемента */}
                          {selectedSection.hasBackground && index === 0 && (
                            <div className="mt-6 pt-6 border-t space-y-4">
                              <h5 className="font-semibold">Фон секции</h5>
                              
                              <div className="space-y-2">
                                <Label>Тип фона</Label>
                                <Select
                                  value={form.watch(`${basePath}.backgroundType`) || 'none'}
                                  onValueChange={(value) => form.setValue(`${basePath}.backgroundType`, value)}
                                >
                                  <SelectTrigger data-testid={`select-${element.key}-bgtype`}>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="none">Без фона</SelectItem>
                                    <SelectItem value="color">Цвет</SelectItem>
                                    <SelectItem value="image">Изображение</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>

                              {form.watch(`${basePath}.backgroundType`) === 'color' && (
                                <div className="space-y-2">
                                  <Label>Цвет фона</Label>
                                  <div className="flex gap-2">
                                    <Input
                                      type="color"
                                      value={form.watch(`${basePath}.backgroundColor`) || '#9333EA'}
                                      onChange={(e) => form.setValue(`${basePath}.backgroundColor`, e.target.value)}
                                      className="w-20 h-10"
                                      data-testid={`color-${element.key}-bg`}
                                    />
                                    <Input
                                      value={form.watch(`${basePath}.backgroundColor`) || '#9333EA'}
                                      onChange={(e) => form.setValue(`${basePath}.backgroundColor`, e.target.value)}
                                      placeholder="#9333EA"
                                      data-testid={`input-${element.key}-bgcolor`}
                                    />
                                  </div>
                                </div>
                              )}

                              {form.watch(`${basePath}.backgroundType`) === 'image' && (
                                <div className="space-y-2">
                                  <Label>Изображение фона</Label>
                                  <ImageUploader
                                    onUploadComplete={(url) => form.setValue(`${basePath}.backgroundImage`, url)}
                                    buttonText="Загрузить изображение"
                                    buttonVariant="outline"
                                    currentImage={form.watch(`${basePath}.backgroundImage`)}
                                  />
                                </div>
                              )}

                              {form.watch(`${basePath}.backgroundType`) !== 'none' && (
                                <>
                                  <div className="space-y-2">
                                    <Label>
                                      Затемнение: {100 - parseInt(form.watch(`${basePath}.backgroundOpacity`) || '100')}%
                                    </Label>
                                    <Slider
                                      min={0}
                                      max={100}
                                      step={5}
                                      value={[
                                        100 - parseInt(
                                          form.watch(`${basePath}.backgroundOpacity`) || '100'
                                        ),
                                      ]}
                                      onValueChange={(vals: number[]) =>
                                        form.setValue(
                                          `${basePath}.backgroundOpacity`,
                                          (100 - vals[0]).toString()
                                        )
                                      }
                                      data-testid={`slider-${element.key}-opacity`}
                                    />
                                  </div>

                                  <div className="space-y-2">
                                    <Label>
                                      Размытие: {form.watch(`${basePath}.backgroundBlur`) || '0'}px
                                    </Label>
                                    <Slider
                                      min={0}
                                      max={10}
                                      step={1}
                                      value={[parseInt(form.watch(`${basePath}.backgroundBlur`) || '0')]}
                                      onValueChange={(vals) => form.setValue(`${basePath}.backgroundBlur`, vals[0].toString())}
                                      data-testid={`slider-${element.key}-blur`}
                                    />
                                  </div>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      </TabsContent>
                    </Tabs>
                  </Card>
                );
              })}

              <div className="flex gap-2 justify-end">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setSelectedSection(null)}
                  data-testid="button-cancel"
                >
                  Отмена
                </Button>
                <Button 
                  type="submit" 
                  disabled={saveMutation.isPending}
                  data-testid="button-save"
                >
                  {saveMutation.isPending ? 'Сохранение...' : 'Сохранить'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}

    </div>
  );
}
