import { ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';

export default function AccessDeniedScreen() {
  const navigate = useNavigate();

  return (
    <div className="container flex items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-md">
        <ShieldAlert className="h-16 w-16 text-destructive mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
        <p className="text-muted-foreground mb-6">
          You don't have permission to access this area. Admin privileges are required.
        </p>
        <Button onClick={() => navigate({ to: '/' })} variant="outline">
          Return to Home
        </Button>
      </div>
    </div>
  );
}
