import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function About() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-image');

  return (
    <section id="about" className="py-16 md:py-24 bg-card">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">Un Legado de Sabor</h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Fundada en Santiago de Cuba en 1914, la cerveza Hatuey nació del deseo de crear una pilsner de clase mundial que capturara el espíritu de la isla. Durante más de un siglo, hemos honrado la visión de nuestro fundador, utilizando métodos tradicionales y los mejores ingredientes para elaborar una cerveza tan legendaria como su nombre.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Desde las bulliciosas calles de La Habana hasta las tranquilas costas de Varadero, Hatuey ha sido un símbolo del orgullo y la artesanía cubana. Hoy, continuamos ese legado, invitándote a ser parte de nuestra historia.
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
