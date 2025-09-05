'use client';

import { useAuthSession } from '@/src/features/auth/session.store';
import { Button } from '../components/ui/button';
import { useLogout } from '@/src/features/auth/hooks';

export function UserMenu() {
  const user = useAuthSession((s) => s.user);
  const { signOut } = useLogout();

  if (!user) return null;

  return (
    <div className="flex items-center gap-3">
      <div className="text-sm text-muted-foreground text-right">
        <div className="font-medium text-foreground">{user.username}</div>
        <div className="text-xs">{user.email}</div>
      </div>
      <Button variant="outline" size="sm" onClick={signOut}>
        Cerrar sesión
      </Button>
    </div>
  );
}