import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '../../utils/supabaseClient';
import Button from '../../components/ui/Button';

import { getDashboardPathByRole } from '../../utils/roleRouting';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const next = null;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { data, error: err } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    const role = data.session?.user?.user_metadata?.role || 'Field Officer';
    const target = getDashboardPathByRole(role);
    navigate(target, { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md bg-card border border-border rounded-lg p-6 space-y-4">
        <h1 className="text-2xl font-bold text-foreground">Sign in</h1>
        {error && <div className="text-sm text-error bg-error/10 border border-error/20 rounded p-2">{error}</div>}
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-muted-foreground mb-1">Email</label>
            <input type="email" className="w-full border border-border rounded px-3 py-2 bg-background" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1">Password</label>
            <input type="password" className="w-full border border-border rounded px-3 py-2 bg-background" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</Button>
        </form>
        <p className="text-sm text-muted-foreground">No account? <Link to="/auth/signup" className="text-primary underline">Create one</Link></p>
      </div>
    </div>
  );
}
