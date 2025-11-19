'use client';

import * as React from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { Eye, EyeOff } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

type InputProps = ComponentPropsWithoutRef<typeof Input>;

// Kita gunakan forwardRef agar bisa terhubung dengan react-hook-form
const PasswordInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    // State untuk mengontrol show/hide
    const [showPassword, setShowPassword] = React.useState(false);

    const togglePasswordVisibility = () => setShowPassword(!showPassword);

    return (
      // Kita butuh wrapper relative untuk memposisikan ikon
      <div className="relative">
        <Input
          // Ganti type berdasarkan state
          type={showPassword ? 'text' : 'password'}
          className={cn('pr-10', className)} // Tambah padding kanan agar teks tidak tertutup ikon
          ref={ref}
          {...props}
        />
        <Button
          type="button"
          variant="ghost"
          size="sm"
className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent text-gray-500 hover:text-gray-700"          onClick={togglePasswordVisibility}
          // Verhindert, dass das Formular beim Klicken auf das Auge übermittelt wird
          tabIndex={-1} 
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
          <span className="sr-only">
            {showPassword ? 'Hide password' : 'Show password'}
          </span>
        </Button>
      </div>
    );
  }
);
PasswordInput.displayName = 'PasswordInput';

export { PasswordInput };