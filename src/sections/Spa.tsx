import { useEffect, useRef, useState } from 'react';
import { Sparkles, Clock, Flower2, Droplets, Wind } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const treatments = [
  {
    id: 1,
    name: 'Massage Signature',
    duration: '90 min',
    price: 220,
    description: 'Une expérience unique combinant plusieurs techniques de massage pour une relaxation profonde.',
    icon: Wind,
  },
  {
    id: 2,
    name: 'Soin Visage Premium',
    duration: '75 min',
    price: 180,
    description: 'Soin visage anti-âge avec des produits de luxe pour une peau rayonnante.',
    icon: Sparkles,
  },
  {
    id: 3,
    name: 'Rituel Royal',
    duration: '120 min',
    price: 350,
    description: 'Un rituel complet incluant gommage, enveloppement et massage pour une expérience ultime.',
    icon: Flower2,
  },
  {
    id: 4,
    name: 'Massage en Duo',
    duration: '60 min',
    price: 280,
    description: 'Massage relaxant pour deux personnes dans notre suite spa privée.',
    icon: Droplets,
  },
];

export default function Spa() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<typeof treatments[0] | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="spa"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-[#0d0a08] to-[#1a1510]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-amber-500 text-sm tracking-widest uppercase mb-4 block">
            Bien-être
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">
            Spa & Bien-être
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Un havre de paix où vous pourrez vous détendre et vous ressourcer 
            grâce à nos soins exclusifs et nos installations de luxe.
          </p>
        </div>

        {/* Spa Image & Info */}
        <div className={`grid lg:grid-cols-2 gap-12 mb-16 items-center transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative rounded-xl overflow-hidden">
            <img
              src="/spa.jpg"
              alt="Spa VIVA HOTEL"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-white mb-4 font-serif">
              Un Oasis de Sérénité
            </h3>
            <p className="text-white/70 mb-6 leading-relaxed">
              Notre spa de luxe vous invite à un voyage sensoriel unique. Avec des 
              installations modernes et une équipe de thérapeutes experts, nous vous 
              proposons une gamme complète de soins pour le corps et l'esprit.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 text-white/80">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-amber-500" />
                </div>
                <span>Piscine intérieure</span>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                  <Wind className="w-5 h-5 text-amber-500" />
                </div>
                <span>Sauna & Hammam</span>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                  <Flower2 className="w-5 h-5 text-amber-500" />
                </div>
                <span>Cabines de soin</span>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                </div>
                <span>Produits premium</span>
              </div>
            </div>
            <Button className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-8">
              Réserver un soin
            </Button>
          </div>
        </div>

        {/* Treatments Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {treatments.map((treatment) => {
            const Icon = treatment.icon;
            return (
              <div
                key={treatment.id}
                className="group bg-white/5 rounded-lg p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                onClick={() => setSelectedTreatment(treatment)}
              >
                <div className="w-14 h-14 rounded-full bg-amber-500/20 flex items-center justify-center mb-4 group-hover:bg-amber-500/30 transition-colors">
                  <Icon className="w-7 h-7 text-amber-500" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2 font-serif">
                  {treatment.name}
                </h4>
                <p className="text-white/60 text-sm mb-4 line-clamp-2">
                  {treatment.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1 text-white/50 text-sm">
                    <Clock className="w-4 h-4" />
                    {treatment.duration}
                  </span>
                  <span className="text-xl font-bold text-amber-400">
                    {treatment.price}€
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Treatment Details Dialog */}
      <Dialog open={!!selectedTreatment} onOpenChange={() => setSelectedTreatment(null)}>
        <DialogContent className="max-w-lg bg-[#1a1510] border-white/10 text-white">
          {selectedTreatment && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-serif text-white">
                  {selectedTreatment.name}
                </DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center gap-1 text-white/60">
                    <Clock className="w-4 h-4" />
                    {selectedTreatment.duration}
                  </span>
                  <span className="text-2xl font-bold text-amber-400">
                    {selectedTreatment.price}€
                  </span>
                </div>
                <p className="text-white/70 mb-6">{selectedTreatment.description}</p>
                <Button className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold">
                  Réserver ce soin
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
