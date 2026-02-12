import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import AppShell from '../../components/layout/AppShell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, FolderTree, Shield } from 'lucide-react';

export default function AdminDashboardPage() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Admin Dashboard - Fluxa';
  }, []);

  return (
    <AppShell maxWidth="xl">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your Fluxa platform</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:border-primary transition-colors cursor-pointer" onClick={() => navigate({ to: '/admin/videos' })}>
            <CardHeader>
              <Video className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Videos</CardTitle>
              <CardDescription>Manage video content and metadata</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                Manage Videos
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:border-primary transition-colors cursor-pointer" onClick={() => navigate({ to: '/admin/categories' })}>
            <CardHeader>
              <FolderTree className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Categories</CardTitle>
              <CardDescription>Organize content into categories</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                Manage Categories
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:border-primary transition-colors cursor-pointer" onClick={() => navigate({ to: '/admin/principals' })}>
            <CardHeader>
              <Shield className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Admins</CardTitle>
              <CardDescription>Manage admin access and roles</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                Manage Admins
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
