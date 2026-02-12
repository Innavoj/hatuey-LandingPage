import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function About() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-image');

  return (
    <section id="about" className="py-16 md:py-24 bg-card">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">A Legacy of Taste</h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Founded in Santiago de Cuba in 1914, Hatuey beer was born from a desire to create a world-class pilsner that captured the spirit of the island. For over a century, we've honored our founder's vision, using traditional methods and the finest ingredients to brew a beer that's as legendary as its name.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            From the bustling streets of Havana to the tranquil shores of Varadero, Hatuey has been a symbol of Cuban pride and craftsmanship. Today, we continue that legacy, inviting you to be a part of our story.
          </p>
        </div>
        <div className="order-1 md:order-2">
          {aboutImage && (
            <div className="aspect-video relative rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                data-ai-hint={aboutImage.imageHint}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
