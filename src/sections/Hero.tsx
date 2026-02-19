import { useEffect, useRef } from 'react';
import { Star, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleParallax = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        const parallaxElements = heroRef.current.querySelectorAll('.parallax');
        parallaxElements.forEach((el) => {
          (el as HTMLElement).style.transform = `translateY(${scrolled * 0.5}px)`;
        });
      }
    };
    window.addEventListener('scroll', handleParallax);
    return () => window.removeEventListener('scroll', handleParallax);
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 parallax">
        <img
          src="/hero-hotel.jpg"
          alt="VIVA HOTEL"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Stars */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
          ))}
          <span className="ml-2 text-amber-400 text-sm tracking-widest uppercase">
            Hôtel 5 Étoiles
          </span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 font-serif leading-tight">
          Bienvenue au{' '}
          <span className="text-gradient">VIVA HOTEL</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-white/80 mb-4 font-light">
          L'excellence de l'hôtellerie de luxe à Ouagadougou
        </p>

        {/* Location */}
        <p className="text-white/60 mb-10 flex items-center justify-center gap-2">
          <span className="w-2 h-2 bg-amber-500 rounded-full" />
          Boulevard Tensoba Benda, Ouagadougou, Burkina Faso
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-10 py-6 text-lg rounded-none border-2 border-amber-500 hover:border-amber-600 transition-all"
          >
            Réserver maintenant
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-white border-white/30 hover:bg-white/10 px-10 py-6 text-lg rounded-none"
          >
            Découvrir
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/60" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-px h-32 bg-gradient-to-b from-transparent via-amber-500/50 to-transparent hidden lg:block" />
      <div className="absolute top-1/3 right-10 w-px h-32 bg-gradient-to-b from-transparent via-amber-500/50 to-transparent hidden lg:block" />
    </section>
  );
}
