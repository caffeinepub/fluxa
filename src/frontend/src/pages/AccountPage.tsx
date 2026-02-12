import { useEffect, useState } from 'react';
import AppShell from '../components/layout/AppShell';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { User, LogOut, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';

export default function AccountPage() {
  const { identity, clear } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();

  const [name, setName] = useState('');
  const [showProfileSetup, setShowProfileSetup] = useState(false);

  useEffect(() => {
    document.title = 'Account - Fluxa';
  }, []);

  useEffect(() => {
    if (userProfile) {
      setName(userProfile.name);
      setShowProfileSetup(false);
    } else if (isFetched && !userProfile) {
      setShowProfileSetup(true);
    }
  }, [userProfile, isFetched]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Please enter your name');
      return;
    }

    saveProfile.mutate(
      { name: name.trim() },
      {
        onSuccess: () => {
          toast.success('Profile saved successfully');
          setShowProfileSetup(false);
        },
        onError: (error) => {
          toast.error('Failed to save profile');
          console.error(error);
        },
      }
    );
  };

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    toast.success('Logged out successfully');
  };

  const principal = identity?.getPrincipal().toString();

  if (profileLoading) {
    return (
      <AppShell maxWidth="lg">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell maxWidth="lg">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Account</h1>
          <p className="text-muted-foreground">Manage your Fluxa account settings</p>
        </div>

        {showProfileSetup && (
          <Card className="border-primary">
            <CardHeader>
              <CardTitle>Welcome to Fluxa!</CardTitle>
              <CardDescription>Please set up your profile to continue</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name *</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    autoFocus
                  />
                </div>
                <Button type="submit" disabled={saveProfile.isPending}>
                  {saveProfile.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Save Profile'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {userProfile && (
              <div className="space-y-2">
                <Label>Name</Label>
                <p className="text-lg font-medium">{userProfile.name}</p>
              </div>
            )}

            <Separator />

            <div className="space-y-2">
              <Label>Principal ID</Label>
              <p className="text-sm font-mono bg-muted p-3 rounded-md break-all">
                {principal}
              </p>
            </div>

            {userProfile && (
              <>
                <Separator />
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit-name">Update Name</Label>
                    <Input
                      id="edit-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                    />
                  </div>
                  <Button type="submit" disabled={saveProfile.isPending || name === userProfile.name}>
                    {saveProfile.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Updating...
                      </>
                    ) : (
                      'Update Profile'
                    )}
                  </Button>
                </form>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <Button variant="destructive" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
