import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../utils/supabaseClient';
import Button from '../../components/ui/Button';

const ROLE_OPTIONS = ['Field Officer', 'Committee Member', 'Administrator', 'Public Viewer'];
import { getDashboardPathByRole } from '../../utils/roleRouting';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('Field Officer');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { data, error: err } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { role, full_name: fullName },
        emailRedirectTo: window.location.origin + '/auth/login',
      },
    });
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    if (!data.session) {
      navigate('/auth/login');
      return;
    }
    navigate(getDashboardPathByRole(role), { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md bg-card border border-border rounded-lg p-6 space-y-4">
        <h1 className="text-2xl font-bold text-foreground">Create account</h1>
        {error && <div className="text-sm text-error bg-error/10 border border-error/20 rounded p-2">{error}</div>}
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-muted-foreground mb-1">Full name</label>
            <input type="text" className="w-full border border-border rounded px-3 py-2 bg-background" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1">Email</label>
            <input type="email" className="w-full border border-border rounded px-3 py-2 bg-background" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1">Password</label>
            <input type="password" className="w-full border border-border rounded px-3 py-2 bg-background" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1">Role</label>
            <select className="w-full border border-border rounded px-3 py-2 bg-background" value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLE_OPTIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Creating…' : 'Create account'}</Button>
        </form>
        <p className="text-sm text-muted-foreground">Already have an account? <Link to="/auth/login" className="text-primary underline">Sign in</Link></p>
      </div>
    </div>
  );
}
