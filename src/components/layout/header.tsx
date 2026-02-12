import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/icons';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/a/a0/Hatuey_logo.png"
              alt="Logo de Hatuey"
              width={28}
              height={28}
              className="h-7 w-7"
            />
            <span className="font-bold font-headline sm:inline-block">
              Hatuey
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button asChild>
            <a href="https://wa.me/5352095409" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="mr-2 h-5 w-5" />
              Contáctanos
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
