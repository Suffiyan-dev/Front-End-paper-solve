import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Logo } from '../components/Logo';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export default function ForgotPassword() {
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => { setIsLoading(false); setSent(true); }, 2000);
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-paper px-4 py-10 sm:px-12">
      <div className="w-full max-w-md">
        <Link to="/" aria-label="PaperSolve home" className="mb-10 inline-block rounded-pill"><Logo /></Link>
        <h1 className="text-section font-medium text-ink">Reset your password</h1>
        <p className="mt-2 text-md text-ink-2">Enter your email and we’ll send you a link to set a new one.</p>

        {sent ? (
          <p role="status" className="reveal mt-8 rounded-card border border-rule bg-paper-2 p-4 text-md text-ink">
            If an account uses that email, a reset link is on its way. Check your spam folder too.
          </p>
        ) : (
          <form onSubmit={handleReset} className="mt-8 flex flex-col gap-5">
            <Input label="Email address" type="email" name="email" autoComplete="email" placeholder="name@email.com" required />
            <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
              Send reset link
            </Button>
          </form>
        )}

        <Link to="/login" className="mt-8 inline-flex min-h-11 items-center gap-2 text-md text-ink underline decoration-field underline-offset-4 hover:decoration-ink">
          <ArrowLeft aria-hidden="true" size={16} />Back to log in
        </Link>
      </div>
    </div>
  );
}
