'use client';

import { motion } from 'framer-motion';
import { Shirt, Sparkles, BusFront as Iron, Crown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: Shirt,
    title: 'Wash & Fold',
    description: 'Professional washing, drying, and folding service for everyday clothes.',
    features: ['Eco-friendly detergents', 'Fabric softener included', '24-hour turnaround'],
    price: 'From ৳80/kg',
    color: 'blue',
  },
  {
    icon: Sparkles,
    title: 'Dry Cleaning',
    description: 'Specialized dry cleaning for delicate fabrics and formal wear.',
    features: ['Premium solvents', 'Stain removal', 'Professional pressing'],
    price: 'From ৳150/piece',
    color: 'emerald',
  },
  {
    icon: Iron,
    title: 'Ironing Service',
    description: 'Professional ironing and pressing for crisp, wrinkle-free clothes.',
    features: ['Steam pressing', 'Crease-free finish', 'Hanger service'],
    price: 'From ৳25/piece',
    color: 'purple',
  },
  {
    icon: Crown,
    title: 'Special Garments',
    description: 'Expert care for suits, dresses, curtains, and luxury items.',
    features: ['Hand treatment', 'Custom care', 'Premium packaging'],
    price: 'Custom pricing',
    color: 'orange',
  },
];

const colorClasses = {
  blue: {
    icon: 'text-blue-500',
    bg: 'bg-blue-100',
    gradient: 'from-blue-500 to-blue-600',
    border: 'border-blue-200',
  },
  emerald: {
    icon: 'text-emerald-500',
    bg: 'bg-emerald-100',
    gradient: 'from-emerald-500 to-emerald-600',
    border: 'border-emerald-200',
  },
  purple: {
    icon: 'text-purple-500',
    bg: 'bg-purple-100',
    gradient: 'from-purple-500 to-purple-600',
    border: 'border-purple-200',
  },
  orange: {
    icon: 'text-orange-500',
    bg: 'bg-orange-100',
    gradient: 'from-orange-500 to-orange-600',
    border: 'border-orange-200',
  },
};

export default function Services() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/963278/pexels-photo-963278.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        animate={{
          y: [0, -50],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'linear',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professional laundry solutions tailored to your needs. Quality care for every garment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const colors = colorClasses[service.color as keyof typeof colorClasses];
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -10,
                  rotateY: 5,
                  scale: 1.02,
                }}
                className="perspective-1000"
              >
                <Card className={`h-full border-2 ${colors.border} shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-white to-gray-50 transform-gpu`}>
                  <CardHeader className="text-center pb-4">
                    <motion.div
                      className={`w-16 h-16 mx-auto mb-4 rounded-full ${colors.bg} flex items-center justify-center`}
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <service.icon className={`w-8 h-8 ${colors.icon}`} />
                    </motion.div>
                    
                    <CardTitle className="text-xl font-bold text-gray-900">
                      {service.title}
                    </CardTitle>
                    
                    <motion.div
                      className={`text-lg font-semibold bg-gradient-to-r ${colors.gradient} bg-clip-text text-transparent`}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                    >
                      {service.price}
                    </motion.div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 + featureIndex * 0.1 + 0.5 }}
                          className="flex items-center text-sm text-gray-600"
                        >
                          <div className={`w-2 h-2 rounded-full ${colors.bg} mr-3`} />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                    
                    <Button 
                      className={`w-full bg-gradient-to-r ${colors.gradient} hover:shadow-lg transition-all duration-300`}
                      size="sm"
                    >
                      Select Service
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}