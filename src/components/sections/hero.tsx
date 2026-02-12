import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { WhatsAppIcon } from '@/components/icons';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="relative z-10 p-4 text-white max-w-4xl">
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.7)'}}>
          La Leyenda de Hatuey
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.7)'}}>
          Descubre el sabor atemporal de la primera cerveza premium de Cuba. Una tradición de excelencia desde 1914.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
            <a href="https://wa.me/5352095409" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="mr-2 h-5 w-5" />
              Chatea en WhatsApp
            </a>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="#products">
              Explora Nuestras Cervezas
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
