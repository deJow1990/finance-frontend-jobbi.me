'use client';

import * as React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { authUC } from '../../api';
import toast from 'react-hot-toast';
import { useAuthSession } from './session.store';

export function useLogin() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get('next') || '/dashboard';
  const [loading, setLoading] = React.useState(false);
  const [error, setError]   = React.useState<string | null>(null);

  const setSession = useAuthSession((s) => s.setSession);

  async function submit(values: { email: string; password: string }) {
    setLoading(true);
    const resp = await authUC.signIn(values);
    setLoading(false);

    if (!resp.ok) {
      const msg = Array.isArray(resp.error?.message)
        ? resp.error?.message.join(', ')
        : resp.error?.message;
      setError(msg || 'Credenciales inválidas');
      toast.error('Credenciales inválidas');
      return false;
    }

    const { user } = resp.data || {};
    if (user) {
      setSession({ user });
    }

    toast.success('Bienvenido 👋');
    router.replace(next);
    return true;
  }

  return { submit, loading, error };
}

export function useRegister() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  async function submit(values: { username: string; email: string; password: string }) {
    setLoading(true);
    const resp = await authUC.signUp(values);
    setLoading(false);

    if (!resp.ok) {
      const msg = Array.isArray(resp.error?.message)
        ? resp.error?.message.join(', ')
        : resp.error?.message;
      toast.error(msg || 'No se pudo completar el registro');
      return false;
    }

    toast.success('Registro exitoso 🎉');
    router.replace('/login');
    return true;
  }

  function cancel() {
    router.push('/login');
  }

  return { submit, cancel, loading };
}

export function useLogout() {
  const router = useRouter();
  const clearSession = useAuthSession((s) => s.clearSession);

  async function signOut() {
    try {
      await authUC.signOut();
    } catch {
    } finally {
      clearSession();
      toast.success('Sesión cerrada');
      router.replace('/login');
      router.refresh();
    }
  }

  return { signOut };
}