'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    name: 'Sarah Ahmed',
    location: 'Sector 7, Uttara',
    rating: 5,
    comment: 'Amazing service! They picked up my clothes in the morning and delivered perfectly cleaned items the same evening. Highly recommend!',
    image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Mohammad Rahman',
    location: 'Sector 12, Uttara',
    rating: 5,
    comment: 'Best laundry service in Uttara! Professional team, punctual delivery, and excellent quality. My suits look brand new every time.',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Fatima Khan',
    location: 'Sector 4, Uttara',
    rating: 5,
    comment: 'Love their eco-friendly approach and attention to detail. They handle my delicate fabrics with such care. Worth every taka!',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Ahmed Hassan',
    location: 'Sector 9, Uttara',
    rating: 5,
    comment: 'Convenient, reliable, and affordable. The monthly package is perfect for my family. Customer service is exceptional!',
    image: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Rima Chowdhury',
    location: 'Sector 11, Uttara',
    rating: 5,
    comment: 'They saved my favorite dress that I thought was ruined! Expert stain removal and beautiful pressing. Truly professional service.',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Karim Sheikh',
    location: 'Sector 6, Uttara',
    rating: 5,
    comment: 'Using their service for 6 months now. Consistent quality, always on time, and very reasonable prices. Highly satisfied!',
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-emerald-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent transform rotate-12 scale-150" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What Our Customers Say
          </h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Join thousands of satisfied customers across Uttara who trust us with their laundry.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -50, rotateX: 15 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="perspective-1000"
            >
              <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-none transform-gpu">
                <CardContent className="p-8 md:p-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="mb-6"
                  >
                    <Quote className="w-12 h-12 text-emerald-500 mx-auto opacity-60" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="flex justify-center mb-6"
                  >
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-6 h-6 text-yellow-400 fill-current"
                      />
                    ))}
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed italic"
                  >
                    "{testimonials[currentIndex].comment}"
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="flex items-center justify-center gap-4"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 rounded-full overflow-hidden border-3 border-emerald-400"
                    >
                      <img
                        src={testimonials[currentIndex].image}
                        alt={testimonials[currentIndex].name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <div className="text-left">
                      <h4 className="text-xl font-bold text-gray-900">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-emerald-600 font-medium">
                        {testimonials[currentIndex].location}
                      </p>
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="bg-white/90 hover:bg-white border-white/20 text-gray-700 hover:text-gray-900"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-emerald-400 scale-125'
                      : 'bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="bg-white/90 hover:bg-white border-white/20 text-gray-700 hover:text-gray-900"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Thumbnail Preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center gap-4 mt-12 overflow-hidden"
          >
            {testimonials.map((testimonial, index) => (
              <motion.button
                key={index}
                onClick={() => goToSlide(index)}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all duration-300 ${
                  index === currentIndex
                    ? 'border-emerald-400 scale-110'
                    : 'border-white/30 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-full h-full object-cover"
                />
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-8 mt-16 text-center"
        >
          <div className="text-white">
            <div className="text-3xl font-bold text-emerald-400">2000+</div>
            <div className="text-sm text-blue-200">Happy Customers</div>
          </div>
          <div className="text-white">
            <div className="text-3xl font-bold text-emerald-400">50000+</div>
            <div className="text-sm text-blue-200">Items Cleaned</div>
          </div>
          <div className="text-white">
            <div className="text-3xl font-bold text-emerald-400">99%</div>
            <div className="text-sm text-blue-200">Satisfaction Rate</div>
          </div>
          <div className="text-white">
            <div className="text-3xl font-bold text-emerald-400">24h</div>
            <div className="text-sm text-blue-200">Turnaround Time</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}