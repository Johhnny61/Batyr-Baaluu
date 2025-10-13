import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, Edit, Trash2, Loader2, X } from 'lucide-react';
import type { Collection } from '@shared/schema';
import { ImageUploader } from '@/components/ImageUploader';

export default function CollectionsManagement() {
  const { toast } = useToast();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [deleteCollectionId, setDeleteCollectionId] = useState<string | null>(null);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);
  const [newCollectionImages, setNewCollectionImages] = useState<string[]>([]);
  const [editCollectionImages, setEditCollectionImages] = useState<string[]>([]);

  const { data: collections, isLoading } = useQuery<Collection[]>({
    queryKey: ['/api/admin/collections'],
  });

  const createMutation = useMutation({
    mutationFn: async (data: Omit<Collection, 'id' | 'createdAt'>) => {
      const res = await apiRequest('POST', '/api/admin/collections', data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/collections'] });
      queryClient.invalidateQueries({ queryKey: ['/api/collections'] });
      setIsAddDialogOpen(false);
      toast({ title: 'Коллекция успешно создана' });
    },
    onError: (error: any) => {
      toast({
        title: 'Не удалось создать коллекцию',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Collection> }) => {
      const res = await apiRequest('PATCH', `/api/admin/collections/${id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/collections'] });
      queryClient.invalidateQueries({ queryKey: ['/api/collections'] });
      setIsEditDialogOpen(false);
      setEditingCollection(null);
      toast({ title: 'Коллекция успешно обновлена' });
    },
    onError: (error: any) => {
      toast({
        title: 'Не удалось обновить коллекцию',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await apiRequest('DELETE', `/api/admin/collections/${id}`);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/collections'] });
      queryClient.invalidateQueries({ queryKey: ['/api/collections'] });
      setDeleteCollectionId(null);
      toast({ title: 'Коллекция успешно удалена' });
    },
    onError: (error: any) => {
      toast({
        title: 'Не удалось удалить коллекцию',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    createMutation.mutate({
      nameEn: formData.get('nameEn') as string,
      nameRu: formData.get('nameRu') as string,
      descriptionEn: formData.get('descriptionEn') as string,
      descriptionRu: formData.get('descriptionRu') as string,
      images: newCollectionImages,
      isActive: true,
    });
  };

  const handleEdit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingCollection) return;

    const formData = new FormData(e.currentTarget);

    updateMutation.mutate({
      id: editingCollection.id,
      data: {
        nameEn: formData.get('nameEn') as string,
        nameRu: formData.get('nameRu') as string,
        descriptionEn: formData.get('descriptionEn') as string,
        descriptionRu: formData.get('descriptionRu') as string,
        images: editCollectionImages,
      },
    });
  };

  const handleAddImage = (url: string, isEdit: boolean = false) => {
    if (isEdit) {
      setEditCollectionImages([...editCollectionImages, url]);
    } else {
      setNewCollectionImages([...newCollectionImages, url]);
    }
  };

  const handleRemoveImage = (index: number, isEdit: boolean = false) => {
    if (isEdit) {
      setEditCollectionImages(editCollectionImages.filter((_, i) => i !== index));
    } else {
      setNewCollectionImages(newCollectionImages.filter((_, i) => i !== index));
    }
  };

  const openEditDialog = (collection: Collection) => {
    setEditingCollection(collection);
    setEditCollectionImages(collection.images || []);
    setIsEditDialogOpen(true);
  };

  const closeAddDialog = () => {
    setIsAddDialogOpen(false);
    setNewCollectionImages([]);
  };

  const closeEditDialog = () => {
    setIsEditDialogOpen(false);
    setEditingCollection(null);
    setEditCollectionImages([]);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-heading font-bold" data-testid="heading-collections">
            Управление коллекциями
          </h2>
          <p className="text-muted-foreground">Управляйте вашими коллекциями блузок</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={(open) => {
          if (open) {
            setIsAddDialogOpen(true);
          } else {
            closeAddDialog();
          }
        }}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-collection">
              <Plus className="mr-2 h-4 w-4" />
              Добавить коллекцию
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Создать новую коллекцию</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="nameEn" className="text-sm font-medium">
                    Название (английский)
                  </label>
                  <Input id="nameEn" name="nameEn" required data-testid="input-name-en" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="nameRu" className="text-sm font-medium">
                    Название (русский)
                  </label>
                  <Input id="nameRu" name="nameRu" required data-testid="input-name-ru" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="descriptionEn" className="text-sm font-medium">
                  Описание (английский)
                </label>
                <Textarea
                  id="descriptionEn"
                  name="descriptionEn"
                  required
                  data-testid="input-description-en"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="descriptionRu" className="text-sm font-medium">
                  Описание (русский)
                </label>
                <Textarea
                  id="descriptionRu"
                  name="descriptionRu"
                  required
                  data-testid="input-description-ru"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Изображения</label>
                <div className="space-y-2">
                  {newCollectionImages.map((url, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <img src={url} alt={`Image ${index + 1}`} className="w-20 h-20 object-cover rounded border" />
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        onClick={() => handleRemoveImage(index, false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <ImageUploader
                    onUploadComplete={(url) => handleAddImage(url, false)}
                    buttonText={newCollectionImages.length === 0 ? "Загрузить первое изображение" : "Добавить еще изображение"}
                    buttonVariant="outline"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeAddDialog}
                  data-testid="button-cancel"
                >
                  Отмена
                </Button>
                <Button type="submit" disabled={createMutation.isPending} data-testid="button-submit">
                  {createMutation.isPending ? 'Создание...' : 'Создать коллекцию'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {collections && collections.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">Пока нет коллекций. Добавьте вашу первую коллекцию!</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections?.map((collection) => (
            <Card key={collection.id} className="overflow-hidden" data-testid={`card-collection-${collection.id}`}>
              {collection.images && collection.images.length > 0 && (
                <div className="aspect-video bg-muted relative overflow-hidden">
                  <img
                    src={collection.images[0]}
                    alt={collection.nameEn}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-semibold">{collection.nameEn}</h3>
                  <p className="text-sm text-muted-foreground">{collection.nameRu}</p>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {collection.descriptionEn}
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => openEditDialog(collection)}
                    data-testid={`button-edit-${collection.id}`}
                  >
                    <Edit className="mr-2 h-3 w-3" />
                    Редактировать
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setDeleteCollectionId(collection.id)}
                    data-testid={`button-delete-${collection.id}`}
                  >
                    <Trash2 className="mr-2 h-3 w-3" />
                    Удалить
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={(open) => {
        if (!open) {
          closeEditDialog();
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Редактировать коллекцию</DialogTitle>
          </DialogHeader>
          {editingCollection && (
            <form onSubmit={handleEdit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="edit-nameEn" className="text-sm font-medium">
                    Название (английский)
                  </label>
                  <Input
                    id="edit-nameEn"
                    name="nameEn"
                    defaultValue={editingCollection.nameEn}
                    required
                    data-testid="input-edit-name-en"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="edit-nameRu" className="text-sm font-medium">
                    Название (русский)
                  </label>
                  <Input
                    id="edit-nameRu"
                    name="nameRu"
                    defaultValue={editingCollection.nameRu}
                    required
                    data-testid="input-edit-name-ru"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="edit-descriptionEn" className="text-sm font-medium">
                  Описание (английский)
                </label>
                <Textarea
                  id="edit-descriptionEn"
                  name="descriptionEn"
                  defaultValue={editingCollection.descriptionEn}
                  required
                  data-testid="input-edit-description-en"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="edit-descriptionRu" className="text-sm font-medium">
                  Описание (русский)
                </label>
                <Textarea
                  id="edit-descriptionRu"
                  name="descriptionRu"
                  defaultValue={editingCollection.descriptionRu}
                  required
                  data-testid="input-edit-description-ru"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Изображения</label>
                <div className="space-y-2">
                  {editCollectionImages.map((url, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <img src={url} alt={`Image ${index + 1}`} className="w-20 h-20 object-cover rounded border" />
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        onClick={() => handleRemoveImage(index, true)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <ImageUploader
                    onUploadComplete={(url) => handleAddImage(url, true)}
                    buttonText={editCollectionImages.length === 0 ? "Загрузить первое изображение" : "Добавить еще изображение"}
                    buttonVariant="outline"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeEditDialog}
                  data-testid="button-edit-cancel"
                >
                  Отмена
                </Button>
                <Button type="submit" disabled={updateMutation.isPending} data-testid="button-edit-submit">
                  {updateMutation.isPending ? 'Обновление...' : 'Обновить коллекцию'}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteCollectionId} onOpenChange={() => setDeleteCollectionId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Вы уверены?</AlertDialogTitle>
            <AlertDialogDescription>
              Это действие безвозвратно удалит коллекцию. Отменить это действие будет невозможно.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-delete-cancel">Отмена</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteCollectionId && deleteMutation.mutate(deleteCollectionId)}
              className="bg-destructive hover:bg-destructive/90"
              data-testid="button-delete-confirm"
            >
              Удалить
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
