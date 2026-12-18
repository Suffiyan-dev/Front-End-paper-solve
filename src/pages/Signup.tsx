import React, { useState } from 'react';
import { GoogleMark } from '../components/auth/GoogleMark';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useToast } from '../components/ui/useToast';
import AuthLayout from '../components/auth/AuthLayout';

export default function Signup() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleSignup = (e: React.FormEvent) => {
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
      headline="Learn what earns each mark."
      sub="Every answer lists the marking points behind it, taken from past mark schemes where one matches."
    >
      <Link to="/" aria-label="PaperSolve home" className="mb-10 inline-block rounded-pill lg:hidden"><Logo /></Link>
      <h1 className="text-section font-medium text-ink">Create an account</h1>
      <p className="mt-2 text-md text-ink-2">Start solving your past papers today.</p>

      <form onSubmit={handleSignup} className="mt-8 flex flex-col gap-5">
        <Input label="Full name" type="text" name="name" autoComplete="name" placeholder="Your name" required />
        <Input label="Email address" type="email" name="email" autoComplete="email" placeholder="name@email.com" required />
        <Input label="Password" type="password" name="password" autoComplete="new-password" placeholder="At least 8 characters" required />

        <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
          Create account
        </Button>

        <div className="flex items-center gap-3 text-sm text-muted" aria-hidden="true">
          <span className="h-px flex-1 bg-rule" />or<span className="h-px flex-1 bg-rule" />
        </div>

        <Button variant="secondary" size="lg" className="w-full" type="button" onClick={() => addToast("Google sign-up isn’t connected yet.", 'info')}>
          <GoogleMark />
          Continue with Google
        </Button>
      </form>

      <p className="mt-8 text-md text-ink-2">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-ink underline decoration-field underline-offset-4 hover:decoration-ink">Log in</Link>
      </p>
    </AuthLayout>
  );
}
