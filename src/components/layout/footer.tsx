import Image from 'next/image';
import { WhatsAppIcon } from '@/components/icons';

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/a/a0/Hatuey_logo.png"
            alt="Logo de Hatuey"
            width={32}
            height={32}
            className="h-8 w-8"
          />
          <p className="text-center text-sm leading-loose md:text-left">
            Elaborada con tradición.
          </p>
        </div>
        <div className="flex items-center gap-4">
           <a href="https://wa.me/5352095409" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
             <WhatsAppIcon className="h-6 w-6 text-foreground hover:text-primary transition-colors" />
           </a>
           <p className="text-center text-sm">
            © {currentYear} Hatuey, Inc. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
