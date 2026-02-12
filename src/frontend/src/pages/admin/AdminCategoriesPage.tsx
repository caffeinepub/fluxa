import { useEffect, useState } from 'react';
import AppShell from '../../components/layout/AppShell';
import { useGetCategories } from '../../hooks/catalog/useCategories';
import { useAddCategory, useDeleteCategory } from '../../hooks/admin/useAdminMutations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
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

export default function AdminCategoriesPage() {
  const { data: categories, isLoading } = useGetCategories();
  const addCategory = useAddCategory();
  const deleteCategory = useDeleteCategory();

  const [newCategory, setNewCategory] = useState('');
  const [deletingCategory, setDeletingCategory] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Manage Categories - Fluxa Admin';
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newCategory.trim()) {
      toast.error('Please enter a category name');
      return;
    }

    if (categories?.includes(newCategory.trim())) {
      toast.error('Category already exists');
      return;
    }

    addCategory.mutate(newCategory.trim(), {
      onSuccess: () => {
        toast.success('Category added successfully');
        setNewCategory('');
      },
      onError: (error) => {
        toast.error('Failed to add category');
        console.error(error);
      },
    });
  };

  const handleDelete = () => {
    if (!deletingCategory) return;

    deleteCategory.mutate(deletingCategory, {
      onSuccess: () => {
        toast.success('Category deleted successfully');
        setDeletingCategory(null);
      },
      onError: (error) => {
        toast.error('Failed to delete category');
        console.error(error);
      },
    });
  };

  return (
    <AppShell maxWidth="lg">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Manage Categories</h1>
          <p className="text-muted-foreground">Organize your content with categories</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Add Category</CardTitle>
            <CardDescription>Create a new category for organizing videos</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="flex gap-3">
              <div className="flex-1 space-y-2">
                <Label htmlFor="category">Category Name</Label>
                <Input
                  id="category"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="e.g., Action, Comedy, Drama"
                />
              </div>
              <div className="flex items-end">
                <Button type="submit" disabled={addCategory.isPending}>
                  {addCategory.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    <>
                      <Plus className="mr-2 h-4 w-4" />
                      Add
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Existing Categories</CardTitle>
            <CardDescription>
              {categories?.length || 0} categor{categories?.length !== 1 ? 'ies' : 'y'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
              </div>
            ) : categories && categories.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Badge key={category} variant="secondary" className="text-sm py-2 px-3">
                    {category}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-4 w-4 ml-2 hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => setDeletingCategory(category)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">
                No categories yet. Add your first category above!
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <AlertDialog open={!!deletingCategory} onOpenChange={() => setDeletingCategory(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Category</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the category "{deletingCategory}"? Videos in this category will not be deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppShell>
  );
}
