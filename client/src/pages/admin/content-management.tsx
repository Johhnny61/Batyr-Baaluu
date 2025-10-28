import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Save, Plus, Trash2, GripVertical } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { HexColorPicker } from 'react-colorful';
import { ImageUploader } from '@/components/ImageUploader';
import type { HeroSection, AboutSection, WhyUsItem, WorkStep } from '@shared/schema';

export default function ContentManagement() {
  const { toast } = useToast();

  // Fetch hero section
  const { data: heroData, isLoading: heroLoading } = useQuery<HeroSection>({
    queryKey: ['/api/content/hero'],
  });

  // Fetch about section
  const { data: aboutData, isLoading: aboutLoading } = useQuery<AboutSection>({
    queryKey: ['/api/content/about'],
  });

  // Fetch why us items
  const { data: whyUsItems, isLoading: whyUsLoading } = useQuery<WhyUsItem[]>({
    queryKey: ['/api/content/why-us'],
  });

  // Fetch work steps
  const { data: workSteps, isLoading: workStepsLoading } = useQuery<WorkStep[]>({
    queryKey: ['/api/content/work-steps'],
  });

  // Hero section mutation
  const updateHeroMutation = useMutation({
    mutationFn: async (data: Partial<HeroSection>) => {
      const res = await apiRequest('PATCH', `/api/admin/content/hero/${heroData?.id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content/hero'] });
      toast({ title: 'Секция Hero обновлена' });
    },
    onError: () => {
      toast({ title: 'Не удалось обновить секцию Hero', variant: 'destructive' });
    },
  });

  // About section mutation
  const updateAboutMutation = useMutation({
    mutationFn: async (data: Partial<AboutSection>) => {
      const res = await apiRequest('PATCH', `/api/admin/content/about/${aboutData?.id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content/about'] });
      toast({ title: 'Секция О нас обновлена' });
    },
    onError: () => {
      toast({ title: 'Не удалось обновить секцию О нас', variant: 'destructive' });
    },
  });

  // Why Us item mutations
  const updateWhyUsItemMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<WhyUsItem> }) => {
      const res = await apiRequest('PATCH', `/api/admin/content/why-us/${id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content/why-us'] });
      toast({ title: 'Элемент обновлён' });
    },
    onError: () => {
      toast({ title: 'Не удалось обновить элемент', variant: 'destructive' });
    },
  });

  const deleteWhyUsItemMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await apiRequest('DELETE', `/api/admin/content/why-us/${id}`);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content/why-us'] });
      toast({ title: 'Элемент удалён' });
    },
    onError: () => {
      toast({ title: 'Не удалось удалить элемент', variant: 'destructive' });
    },
  });

  // Work step mutations
  const updateWorkStepMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<WorkStep> }) => {
      const res = await apiRequest('PATCH', `/api/admin/content/work-steps/${id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content/work-steps'] });
      toast({ title: 'Шаг обновлён' });
    },
    onError: () => {
      toast({ title: 'Не удалось обновить шаг', variant: 'destructive' });
    },
  });

  const deleteWorkStepMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await apiRequest('DELETE', `/api/admin/content/work-steps/${id}`);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content/work-steps'] });
      toast({ title: 'Шаг удалён' });
    },
    onError: () => {
      toast({ title: 'Не удалось удалить шаг', variant: 'destructive' });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold" data-testid="heading-content-management">
          Управление контентом
        </h1>
        <p className="text-muted-foreground">Управление всеми секциями сайта</p>
      </div>

      <Tabs defaultValue="hero" className="space-y-4">
        <TabsList>
          <TabsTrigger value="hero" data-testid="tab-hero">Секция Hero</TabsTrigger>
          <TabsTrigger value="about" data-testid="tab-about">Секция О нас</TabsTrigger>
          <TabsTrigger value="why-us" data-testid="tab-why-us">Почему мы</TabsTrigger>
          <TabsTrigger value="work-steps" data-testid="tab-work-steps">Этапы работ</TabsTrigger>
        </TabsList>

        {/* Hero Section Tab */}
        <TabsContent value="hero" className="space-y-4">
          {heroLoading ? (
            <div className="flex justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : heroData ? (
            <HeroSectionEditor
              data={heroData}
              onSave={(data) => updateHeroMutation.mutate(data)}
              isSaving={updateHeroMutation.isPending}
            />
          ) : null}
        </TabsContent>

        {/* About Section Tab */}
        <TabsContent value="about" className="space-y-4">
          {aboutLoading ? (
            <div className="flex justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : aboutData ? (
            <AboutSectionEditor
              data={aboutData}
              onSave={(data) => updateAboutMutation.mutate(data)}
              isSaving={updateAboutMutation.isPending}
            />
          ) : null}
        </TabsContent>

        {/* Why Us Tab */}
        <TabsContent value="why-us" className="space-y-4">
          {whyUsLoading ? (
            <div className="flex justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : whyUsItems ? (
            <WhyUsItemsEditor
              items={whyUsItems}
              onUpdate={(id, data) => updateWhyUsItemMutation.mutate({ id, data })}
              onDelete={(id) => deleteWhyUsItemMutation.mutate(id)}
              isUpdating={updateWhyUsItemMutation.isPending}
              isDeleting={deleteWhyUsItemMutation.isPending}
            />
          ) : null}
        </TabsContent>

        {/* Work Steps Tab */}
        <TabsContent value="work-steps" className="space-y-4">
          {workStepsLoading ? (
            <div className="flex justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : workSteps ? (
            <WorkStepsEditor
              steps={workSteps}
              onUpdate={(id, data) => updateWorkStepMutation.mutate({ id, data })}
              onDelete={(id) => deleteWorkStepMutation.mutate(id)}
              isUpdating={updateWorkStepMutation.isPending}
              isDeleting={deleteWorkStepMutation.isPending}
            />
          ) : null}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function HeroSectionEditor({
  data,
  onSave,
  isSaving,
}: {
  data: HeroSection;
  onSave: (data: Partial<HeroSection>) => void;
  isSaving: boolean;
}) {
  const [formData, setFormData] = useState<HeroSection>(data);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleImageUpload = (url: string) => {
    setFormData({ ...formData, backgroundImage: url });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Секция Hero</CardTitle>
        <CardDescription>Измените контент и стили секции Hero</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Text Content */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Контент</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="titleRu">Заголовок (RU)</Label>
                <Input
                  id="titleRu"
                  value={formData.titleRu}
                  onChange={(e) => setFormData({ ...formData, titleRu: e.target.value })}
                  data-testid="input-hero-title-ru"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="titleEn">Заголовок (EN)</Label>
                <Input
                  id="titleEn"
                  value={formData.titleEn}
                  onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                  data-testid="input-hero-title-en"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="subtitleRu">Подзаголовок (RU)</Label>
                <Textarea
                  id="subtitleRu"
                  value={formData.subtitleRu}
                  onChange={(e) => setFormData({ ...formData, subtitleRu: e.target.value })}
                  data-testid="input-hero-subtitle-ru"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subtitleEn">Подзаголовок (EN)</Label>
                <Textarea
                  id="subtitleEn"
                  value={formData.subtitleEn}
                  onChange={(e) => setFormData({ ...formData, subtitleEn: e.target.value })}
                  data-testid="input-hero-subtitle-en"
                />
              </div>
            </div>
          </div>

          {/* Background Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Фон</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Тип фона</Label>
                <Select
                  value={formData.backgroundType || 'image'}
                  onValueChange={(value) => setFormData({ ...formData, backgroundType: value })}
                >
                  <SelectTrigger data-testid="select-bg-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Без фона</SelectItem>
                    <SelectItem value="color">Сплошной цвет</SelectItem>
                    <SelectItem value="image">Изображение</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.backgroundType === 'color' && (
                <div className="space-y-2">
                  <Label>Цвет фона</Label>
                  <div className="flex gap-4 items-start">
                    <HexColorPicker
                      color={formData.backgroundColor || '#000000'}
                      onChange={(color) => setFormData({ ...formData, backgroundColor: color })}
                    />
                    <Input
                      value={formData.backgroundColor || '#000000'}
                      onChange={(e) => setFormData({ ...formData, backgroundColor: e.target.value })}
                      placeholder="#000000"
                      className="w-32"
                    />
                  </div>
                </div>
              )}

              {formData.backgroundType === 'image' && (
                <div className="space-y-2">
                  <Label>Фоновое изображение</Label>
                  <ImageUploader
                    onUploadComplete={handleImageUpload}
                    buttonText="Загрузить изображение"
                    currentImage={formData.backgroundImage || undefined}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Overlay Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Оверлей</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Цвет оверлея</Label>
                <div className="flex gap-4 items-start">
                  <HexColorPicker
                    color={formData.overlayColor || '#000000'}
                    onChange={(color) => setFormData({ ...formData, overlayColor: color })}
                  />
                  <Input
                    value={formData.overlayColor || '#000000'}
                    onChange={(e) => setFormData({ ...formData, overlayColor: e.target.value })}
                    placeholder="#000000"
                    className="w-32"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Непрозрачность оверлея</Label>
                  <span className="text-sm text-muted-foreground">{formData.overlayOpacity}%</span>
                </div>
                <Slider
                  value={[parseInt(formData.overlayOpacity || '0')]}
                  onValueChange={([value]) => setFormData({ ...formData, overlayOpacity: value.toString() })}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Размытие оверлея</Label>
                  <span className="text-sm text-muted-foreground">{formData.overlayBlur}px</span>
                </div>
                <Slider
                  value={[parseInt(formData.overlayBlur || '0')]}
                  onValueChange={([value]) => setFormData({ ...formData, overlayBlur: value.toString() })}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <Button type="submit" disabled={isSaving} data-testid="button-save-hero" className="w-full">
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Сохранение...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Сохранить изменения
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function AboutSectionEditor({
  data,
  onSave,
  isSaving,
}: {
  data: AboutSection;
  onSave: (data: Partial<AboutSection>) => void;
  isSaving: boolean;
}) {
  const [formData, setFormData] = useState(data);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Секция О нас</CardTitle>
        <CardDescription>Измените контент секции О нас</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="aboutTitleRu">Заголовок (RU)</Label>
              <Input
                id="aboutTitleRu"
                value={formData.titleRu}
                onChange={(e) => setFormData({ ...formData, titleRu: e.target.value })}
                data-testid="input-about-title-ru"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="aboutTitleEn">Заголовок (EN)</Label>
              <Input
                id="aboutTitleEn"
                value={formData.titleEn}
                onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                data-testid="input-about-title-en"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="aboutContentRu">Содержимое (RU)</Label>
              <Textarea
                id="aboutContentRu"
                value={formData.contentRu}
                onChange={(e) => setFormData({ ...formData, contentRu: e.target.value })}
                rows={10}
                data-testid="input-about-content-ru"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="aboutContentEn">Содержимое (EN)</Label>
              <Textarea
                id="aboutContentEn"
                value={formData.contentEn}
                onChange={(e) => setFormData({ ...formData, contentEn: e.target.value })}
                rows={10}
                data-testid="input-about-content-en"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="aboutImage">Ссылка на изображение</Label>
            <Input
              id="aboutImage"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="https://example.com/image.jpg"
              data-testid="input-about-image"
            />
          </div>

          <div className="space-y-4 border-t pt-4">
            <h3 className="font-semibold">Статистика</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="stat1Value">Значение 1</Label>
                <Input
                  id="stat1Value"
                  value={formData.stat1Value}
                  onChange={(e) => setFormData({ ...formData, stat1Value: e.target.value })}
                  data-testid="input-stat1-value"
                />
                <Input
                  placeholder="Подпись (RU)"
                  value={formData.stat1LabelRu}
                  onChange={(e) => setFormData({ ...formData, stat1LabelRu: e.target.value })}
                  data-testid="input-stat1-label-ru"
                />
                <Input
                  placeholder="Подпись (EN)"
                  value={formData.stat1LabelEn}
                  onChange={(e) => setFormData({ ...formData, stat1LabelEn: e.target.value })}
                  data-testid="input-stat1-label-en"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stat2Value">Значение 2</Label>
                <Input
                  id="stat2Value"
                  value={formData.stat2Value}
                  onChange={(e) => setFormData({ ...formData, stat2Value: e.target.value })}
                  data-testid="input-stat2-value"
                />
                <Input
                  placeholder="Подпись (RU)"
                  value={formData.stat2LabelRu}
                  onChange={(e) => setFormData({ ...formData, stat2LabelRu: e.target.value })}
                  data-testid="input-stat2-label-ru"
                />
                <Input
                  placeholder="Подпись (EN)"
                  value={formData.stat2LabelEn}
                  onChange={(e) => setFormData({ ...formData, stat2LabelEn: e.target.value })}
                  data-testid="input-stat2-label-en"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stat3Value">Значение 3</Label>
                <Input
                  id="stat3Value"
                  value={formData.stat3Value}
                  onChange={(e) => setFormData({ ...formData, stat3Value: e.target.value })}
                  data-testid="input-stat3-value"
                />
                <Input
                  placeholder="Подпись (RU)"
                  value={formData.stat3LabelRu}
                  onChange={(e) => setFormData({ ...formData, stat3LabelRu: e.target.value })}
                  data-testid="input-stat3-label-ru"
                />
                <Input
                  placeholder="Подпись (EN)"
                  value={formData.stat3LabelEn}
                  onChange={(e) => setFormData({ ...formData, stat3LabelEn: e.target.value })}
                  data-testid="input-stat3-label-en"
                />
              </div>
            </div>
          </div>

          <Button type="submit" disabled={isSaving} data-testid="button-save-about">
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Сохранение...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Сохранить изменения
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function WhyUsItemsEditor({
  items,
  onUpdate,
  onDelete,
  isUpdating,
  isDeleting,
}: {
  items: WhyUsItem[];
  onUpdate: (id: string, data: Partial<WhyUsItem>) => void;
  onDelete: (id: string) => void;
  isUpdating: boolean;
  isDeleting: boolean;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<WhyUsItem>>({});

  const handleEdit = (item: WhyUsItem) => {
    setEditingId(item.id);
    setFormData(item);
  };

  const handleSave = () => {
    if (editingId) {
      onUpdate(editingId, formData);
      setEditingId(null);
    }
  };

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <Card key={item.id}>
          <CardContent className="pt-6">
            {editingId === item.id ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Заголовок (RU)</Label>
                    <Input
                      value={formData.titleRu || ''}
                      onChange={(e) => setFormData({ ...formData, titleRu: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Заголовок (EN)</Label>
                    <Input
                      value={formData.titleEn || ''}
                      onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Описание (RU)</Label>
                    <Textarea
                      value={formData.descriptionRu || ''}
                      onChange={(e) => setFormData({ ...formData, descriptionRu: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Описание (EN)</Label>
                    <Textarea
                      value={formData.descriptionEn || ''}
                      onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Иконка (имя иконки Lucide)</Label>
                  <Input
                    value={formData.icon || ''}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    placeholder="Award, Clock, Users, Shield, etc."
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSave} disabled={isUpdating}>
                    {isUpdating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    Сохранить
                  </Button>
                  <Button variant="outline" onClick={() => setEditingId(null)}>
                    Отмена
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{item.titleEn} / {item.titleRu}</h3>
                  <p className="text-sm text-muted-foreground">{item.descriptionEn}</p>
                  <p className="text-xs text-muted-foreground mt-1">Иконка: {item.icon}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(item)}>
                    Редактировать
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDelete(item.id)}
                    disabled={isDeleting}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function WorkStepsEditor({
  steps,
  onUpdate,
  onDelete,
  isUpdating,
  isDeleting,
}: {
  steps: WorkStep[];
  onUpdate: (id: string, data: Partial<WorkStep>) => void;
  onDelete: (id: string) => void;
  isUpdating: boolean;
  isDeleting: boolean;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<WorkStep>>({});

  const handleEdit = (step: WorkStep) => {
    setEditingId(step.id);
    setFormData(step);
  };

  const handleSave = () => {
    if (editingId) {
      onUpdate(editingId, formData);
      setEditingId(null);
    }
  };

  return (
    <div className="space-y-4">
      {steps.map((step) => (
        <Card key={step.id}>
          <CardContent className="pt-6">
            {editingId === step.id ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Title (Russian)</Label>
                    <Input
                      value={formData.titleRu || ''}
                      onChange={(e) => setFormData({ ...formData, titleRu: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Title (English)</Label>
                    <Input
                      value={formData.titleEn || ''}
                      onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Description (Russian)</Label>
                    <Textarea
                      value={formData.descriptionRu || ''}
                      onChange={(e) => setFormData({ ...formData, descriptionRu: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Description (English)</Label>
                    <Textarea
                      value={formData.descriptionEn || ''}
                      onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Icon (Lucide icon name)</Label>
                  <Input
                    value={formData.icon || ''}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    placeholder="Camera, Ruler, Scissors, etc."
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSave} disabled={isUpdating}>
                    {isUpdating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    Save
                  </Button>
                  <Button variant="outline" onClick={() => setEditingId(null)}>
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">Step {parseInt(step.orderIndex) + 1}: {step.titleEn} / {step.titleRu}</h3>
                  <p className="text-sm text-muted-foreground">{step.descriptionEn}</p>
                  <p className="text-xs text-muted-foreground mt-1">Иконка: {step.icon}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(step)}>
                    Редактировать
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDelete(step.id)}
                    disabled={isDeleting}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
