import Link from 'next/link';
import { Logo } from './Logo';
import { Button } from '@/components/ui/button';
import { History, LayoutGrid, Plus } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo className="h-8 w-8" />
          <span className="font-bold font-headline text-2xl">TreadSmart</span>
        </Link>
        <nav className="flex items-center gap-2 md:gap-4 text-sm">
          <Link href="/" passHref>
            <Button variant="ghost" className="hidden md:inline-flex">
              <LayoutGrid className="mr-2 h-4 w-4" /> Home
            </Button>
          </Link>
          <Link href="/workouts/new" passHref>
            <Button variant="ghost">
              <Plus className="mr-2 h-4 w-4" /> Create Plan
            </Button>
          </Link>
          <Link href="/history" passHref>
            <Button variant="ghost">
              <History className="mr-2 h-4 w-4" /> History
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
