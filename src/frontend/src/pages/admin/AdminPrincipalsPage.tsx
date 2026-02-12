import { useEffect, useState } from 'react';
import AppShell from '../../components/layout/AppShell';
import { useAssignRole } from '../../hooks/admin/useAdminMutations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Shield, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { UserRole } from '../../backend';

export default function AdminPrincipalsPage() {
  const assignRole = useAssignRole();

  const [principal, setPrincipal] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.admin);

  useEffect(() => {
    document.title = 'Manage Admins - Fluxa Admin';
  }, []);

  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();

    if (!principal.trim()) {
      toast.error('Please enter a principal ID');
      return;
    }

    assignRole.mutate(
      { principal: principal.trim(), role },
      {
        onSuccess: () => {
          toast.success(`Role ${role} assigned successfully`);
          setPrincipal('');
        },
        onError: (error) => {
          toast.error('Failed to assign role');
          console.error(error);
        },
      }
    );
  };

  return (
    <AppShell maxWidth="lg">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Manage Admin Access</h1>
          <p className="text-muted-foreground">Assign roles to principals</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Assign Role
            </CardTitle>
            <CardDescription>
              Grant admin or user privileges to a principal ID
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAssign} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="principal">Principal ID</Label>
                <Input
                  id="principal"
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                  placeholder="Enter principal ID"
                  className="font-mono text-sm"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select value={role} onValueChange={(value) => setRole(value as UserRole)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={UserRole.admin}>Admin</SelectItem>
                    <SelectItem value={UserRole.user}>User</SelectItem>
                    <SelectItem value={UserRole.guest}>Guest</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" disabled={assignRole.isPending}>
                {assignRole.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Assigning...
                  </>
                ) : (
                  'Assign Role'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-muted-foreground/20">
          <CardHeader>
            <CardTitle>Role Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <h4 className="font-semibold mb-1">Admin</h4>
              <p className="text-sm text-muted-foreground">
                Full access to manage videos, categories, and assign roles to other users.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">User</h4>
              <p className="text-sm text-muted-foreground">
                Can watch videos, track progress, and manage their own profile.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">Guest</h4>
              <p className="text-sm text-muted-foreground">
                Limited access to browse public content only.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
