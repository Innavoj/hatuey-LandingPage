'use client';

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function ProductShowcase() {
  const products = PlaceHolderImages.filter(p => p.id.startsWith('hatuey-') && p.id !== 'hero-background' && p.id !== 'about-image');

  return (
    <section id="products" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">Nuestras Cervezas</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Elaboradas con pasión, fabricadas a la perfección.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {products.map((product) => (
              <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                    <CardHeader className="p-0">
                      <div className="aspect-[3/4] relative w-full">
                        <Image
                          src={product.imageUrl}
                          alt={product.description}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          data-ai-hint={product.imageHint}
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 flex-grow flex flex-col">
                       <CardTitle className="font-headline text-2xl capitalize">
                        {product.id.replace('hatuey-', '').replace('-', ' ')}
                      </CardTitle>
                      <CardDescription className="mt-2 flex-grow">
                        {product.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
