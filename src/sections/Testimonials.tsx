import { useEffect, useRef, useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sophie M.',
    location: 'Paris, France',
    date: 'Mars 2025',
    rating: 5,
    text: 'Un séjour inoubliable ! Le service était impeccable et les installations sont magnifiques. La suite présidentielle offre une vue imprenable sur Ouagadougou. Je recommande vivement cet hôtel de luxe.',
    avatar: 'SM',
  },
  {
    id: 2,
    name: 'Jean-Pierre L.',
    location: 'Bruxelles, Belgique',
    date: 'Mars 2025',
    rating: 5,
    text: 'La suite présidentielle est exceptionnelle, avec une vue imprenable sur la ville. Le personnel est aux petits soins et le restaurant propose une cuisine raffinée. Un véritable havre de paix au cœur de Ouaga.',
    avatar: 'JL',
  },
  {
    id: 3,
    name: 'Marie C.',
    location: 'Abidjan, Côte d\'Ivoire',
    date: 'Février 2025',
    rating: 5,
    text: 'Le spa est un véritable havre de paix. Les soins sont divins et les thérapeutes sont très professionnels. J\'ai particulièrement apprécié le massage signature. À ne pas manquer !',
    avatar: 'MC',
  },
  {
    id: 4,
    name: 'Ahmed K.',
    location: 'Dakar, Sénégal',
    date: 'Janvier 2025',
    rating: 5,
    text: 'Excellente expérience gastronomique au restaurant. Le chef et son équipe proposent des plats d\'une grande finesse. La dégustation de champagnes était mémorable.',
    avatar: 'AK',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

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

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-[#1a1510] to-[#0d0a08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-amber-500 text-sm tracking-widest uppercase mb-4 block">
            Témoignages
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">
            Ce que nos clients disent
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Découvrez les expériences de nos hôtes et laissez-vous inspirer 
            pour votre prochain séjour.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className={`relative transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="max-w-3xl mx-auto bg-white/5 rounded-2xl p-8 md:p-12 border border-white/10 relative">
                    {/* Quote Icon */}
                    <div className="absolute -top-6 left-8 w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center">
                      <Quote className="w-6 h-6 text-black" />
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    {/* Text */}
                    <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-8 italic">
                      "{testimonial.text}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-black font-bold text-lg">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{testimonial.name}</h4>
                        <p className="text-white/50 text-sm">
                          {testimonial.location} • {testimonial.date}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-amber-500 hover:text-black hover:border-amber-500 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-amber-500 w-8'
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-amber-500 hover:text-black hover:border-amber-500 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {[
            { value: '4.9', label: 'Note moyenne' },
            { value: '500+', label: 'Avis clients' },
            { value: '98%', label: 'Clients satisfaits' },
            { value: '42', label: 'Chambres luxueuses' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-400 mb-2 font-serif">
                {stat.value}
              </div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
