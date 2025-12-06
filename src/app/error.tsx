'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <AlertTriangle className="w-24 h-24 mx-auto text-red-400" />
          <h1 className="text-4xl font-bold">Something went wrong!</h1>
          <p className="text-xl text-slate-300">
            {error.message || 'An unexpected error occurred'}
          </p>
        </div>

        <Button 
          variant="primary" 
          size="lg" 
          onClick={reset}
          className="group"
        >
          <RefreshCw className="w-5 h-5 mr-2 group-hover:rotate-180 transition-transform" />
          Try Again
        </Button>
      </div>
    </div>
  );
}

