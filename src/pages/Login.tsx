import React, { useState } from 'react';
import { GoogleMark } from '../components/auth/GoogleMark';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useToast } from '../components/ui/useToast';
import AuthLayout from '../components/auth/AuthLayout';
import { Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // UI PREVIEW MODE: Bypass auth and go to dashboard
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 800);
  };

  return (
    <AuthLayout
      headline="Turn past-paper questions into examiner-ready answers."
      sub="PaperSolve shows you how to structure each answer for full marks, using official mark schemes."
    >
      <Link to="/" aria-label="PaperSolve home" className="mb-10 inline-block rounded-pill lg:hidden"><Logo /></Link>
      <h1 className="text-section font-medium text-ink">Log in</h1>
      <p className="mt-2 text-md text-ink-2">Your exam questions, solved properly.</p>

      <form onSubmit={handleLogin} className="mt-8 flex flex-col gap-5">
        <Input label="Email address" type="email" name="email" autoComplete="email" placeholder="name@email.com" required />

        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor="login-password" className="text-sm font-medium text-ink">Password</label>
            <Link to="/forgot-password" className="text-sm text-ink underline decoration-field underline-offset-4 hover:decoration-ink">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Input
              id="login-password"
              name="password"
              autoComplete="current-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Your password"
              required
              className="pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-pill text-muted motion-calm hover:text-ink"
            >
              {showPassword ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}
            </button>
          </div>
        </div>

        <label htmlFor="remember" className="flex min-h-11 cursor-pointer items-center gap-3 text-md text-ink-2">
          <input type="checkbox" id="remember" name="remember" className="h-4 w-4" />
          Keep me logged in for 30 days
        </label>

        <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
          Log in
        </Button>

        <div className="flex items-center gap-3 text-sm text-muted" aria-hidden="true">
          <span className="h-px flex-1 bg-rule" />or<span className="h-px flex-1 bg-rule" />
        </div>

        <Button variant="secondary" size="lg" className="w-full" type="button" onClick={() => addToast("Google sign-in isn’t connected yet.", 'info')}>
          <GoogleMark />
          Continue with Google
        </Button>
      </form>

      <p className="mt-8 text-md text-ink-2">
        New to PaperSolve?{' '}
        <Link to="/signup" className="font-medium text-ink underline decoration-field underline-offset-4 hover:decoration-ink">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
