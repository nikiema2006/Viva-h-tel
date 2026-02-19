import { useEffect, useRef, useState } from 'react';
import { UtensilsCrossed, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const dishes = [
  {
    id: 1,
    name: 'Homard Bleu en Belle-Vue',
    description: 'Homard frais, légumes de saison, sauce aux agrumes',
    price: 85,
    image: '/dish-lobster.jpg',
    category: 'Plats',
  },
  {
    id: 2,
    name: 'Filet de Bœuf Rossini',
    description: 'Filet de bœuf, foie gras poêlé, sauce truffe',
    price: 75,
    image: '/dish-beef.jpg',
    category: 'Plats',
  },
  {
    id: 3,
    name: 'Saint-Jacques à la Truffe',
    description: 'Noix de Saint-Jacques, émulsion à la truffe noire',
    price: 65,
    image: '/dish-scallops.jpg',
    category: 'Plats',
  },
];

const categories = ['Plats', 'Vins & Champagnes', 'Cocktails'];

export default function Restaurant() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Plats');
  const [selectedDish, setSelectedDish] = useState<typeof dishes[0] | null>(null);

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
      id="restaurant"
      ref={sectionRef}
      className="py-24 bg-[#0d0a08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-amber-500 text-sm tracking-widest uppercase mb-4 block">
            Gastronomie
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">
            Restaurants & Bars
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Une expérience culinaire exceptionnelle où saveurs locales et internationales 
            se rencontrent dans un cadre raffiné.
          </p>
        </div>

        {/* Restaurant Image */}
        <div className={`relative mb-16 rounded-xl overflow-hidden transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <img
            src="/restaurant.jpg"
            alt="Restaurant VIVA HOTEL"
            className="w-full h-[400px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-8 left-8 max-w-md">
            <h3 className="text-2xl font-bold text-white mb-2 font-serif">
              Le Restaurant Principal
            </h3>
            <p className="text-white/70 mb-4">
              Une cuisine raffinée dans un cadre élégant avec vue panoramique sur la ville.
            </p>
            <div className="flex items-center gap-6 text-white/60 text-sm">
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-500" />
                7h00 - 23h00
              </span>
              <span className="flex items-center gap-2">
                <UtensilsCrossed className="w-4 h-4 text-amber-500" />
              Cuisine gastronomique
              </span>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className={`flex justify-center gap-4 mb-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-amber-500 text-black'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className={`grid md:grid-cols-3 gap-8 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {dishes.map((dish) => (
            <div
              key={dish.id}
              className="group bg-white/5 rounded-lg overflow-hidden border border-white/10 hover:border-amber-500/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelectedDish(dish)}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <div className="p-6">
                <h4 className="text-lg font-bold text-white mb-2 font-serif">
                  {dish.name}
                </h4>
                <p className="text-white/60 text-sm mb-4">
                  {dish.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-amber-400">
                    {dish.price}€
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-amber-400 hover:text-amber-300 hover:bg-amber-500/10"
                  >
                    Voir plus
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reservation CTA */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-white/60 mb-6">
            Réservez votre table pour une expérience gastronomique inoubliable
          </p>
          <Button
            size="lg"
            className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-10"
          >
            <UtensilsCrossed className="w-5 h-5 mr-2" />
            Réserver une table
          </Button>
        </div>
      </div>

      {/* Dish Details Dialog */}
      <Dialog open={!!selectedDish} onOpenChange={() => setSelectedDish(null)}>
        <DialogContent className="max-w-lg bg-[#1a1510] border-white/10 text-white">
          {selectedDish && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-serif text-white">
                  {selectedDish.name}
                </DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  className="w-full h-56 object-cover rounded-lg mb-4"
                />
                <p className="text-white/70 mb-4">{selectedDish.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-2xl font-bold text-amber-400">
                    {selectedDish.price}€
                  </span>
                  <Button className="bg-amber-500 hover:bg-amber-600 text-black">
                    Commander
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
