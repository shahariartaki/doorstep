'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Loader } from '@googlemaps/js-api-loader';
import { MapPin, Clock, Phone } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ServiceMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapError, setMapError] = useState(false);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
      setMapError(true);
      return;
    }

    const loader = new Loader({
      apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
      version: 'weekly',
    });

    loader.load().then(() => {
      if (mapRef.current) {
        const map = new google.maps.Map(mapRef.current, {
          center: { lat: 23.8759, lng: 90.3795 }, // Uttara center
          zoom: 13,
          styles: [
            {
              featureType: 'all',
              elementType: 'geometry.fill',
              stylers: [{ color: '#f5f5f5' }],
            },
            {
              featureType: 'water',
              elementType: 'all',
              stylers: [{ color: '#10b981' }],
            },
          ],
        });

        // Uttara sectors with approximate boundaries
        const sectors = [
          { name: 'Sector 1', lat: 23.8901, lng: 90.3712 },
          { name: 'Sector 3', lat: 23.8834, lng: 90.3821 },
          { name: 'Sector 4', lat: 23.8756, lng: 90.3856 },
          { name: 'Sector 5', lat: 23.8712, lng: 90.3789 },
          { name: 'Sector 6', lat: 23.8689, lng: 90.3723 },
          { name: 'Sector 7', lat: 23.8734, lng: 90.3634 },
          { name: 'Sector 9', lat: 23.8823, lng: 90.3945 },
          { name: 'Sector 10', lat: 23.8756, lng: 90.4012 },
          { name: 'Sector 11', lat: 23.8689, lng: 90.4089 },
          { name: 'Sector 12', lat: 23.8612, lng: 90.4156 },
          { name: 'Sector 13', lat: 23.8534, lng: 90.4089 },
          { name: 'Sector 14', lat: 23.8456, lng: 90.4012 },
        ];

        // Add markers for each sector
        sectors.forEach((sector, index) => {
          setTimeout(() => {
            const marker = new google.maps.Marker({
              position: { lat: sector.lat, lng: sector.lng },
              map: map,
              title: sector.name,
              icon: {
                url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="15" cy="15" r="15" fill="#10b981"/>
                    <circle cx="15" cy="15" r="8" fill="white"/>
                    <circle cx="15" cy="15" r="4" fill="#10b981"/>
                  </svg>
                `),
                scaledSize: new google.maps.Size(30, 30),
              },
              animation: google.maps.Animation.DROP,
            });

            const infoWindow = new google.maps.InfoWindow({
              content: `
                <div style="padding: 10px;">
                  <h3 style="margin: 0 0 8px 0; color: #10b981; font-weight: bold;">${sector.name}</h3>
                  <p style="margin: 0; color: #666;">Free pickup & delivery available</p>
                  <p style="margin: 4px 0 0 0; color: #666; font-size: 12px;">Same-day service</p>
                </div>
              `,
            });

            marker.addListener('click', () => {
              infoWindow.open(map, marker);
            });
          }, index * 200);
        });

        // Add service area circle
        new google.maps.Circle({
          strokeColor: '#10b981',
          strokeOpacity: 0.8,
          strokeWeight: 2,
          fillColor: '#10b981',
          fillOpacity: 0.1,
          map: map,
          center: { lat: 23.8759, lng: 90.3795 },
          radius: 5000, // 5km radius
        });
      }
    }).catch(() => {
      setMapError(true);
    });
  }, []);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Uttara Service Zone
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Complete coverage across all Uttara sectors. Free pickup and delivery at your doorstep.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card className="overflow-hidden shadow-xl">
              <div className="h-96 lg:h-[500px] relative">
                {mapError ? (
                  <div className="h-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 mx-auto mb-4 opacity-80" />
                      <h3 className="text-2xl font-bold mb-2">Service Map</h3>
                      <p className="text-lg opacity-90">Complete Uttara Coverage</p>
                      <p className="text-sm mt-4 opacity-75">Sectors 1-18 • Free Pickup & Delivery</p>
                    </div>
                  </div>
                ) : (
                  <div ref={mapRef} className="h-full w-full" />
                )}
              </div>
            </Card>
          </motion.div>

          {/* Service Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Coverage Area</h3>
                    <p className="text-gray-600">
                      Complete coverage across all Uttara sectors (1-18). 
                      We serve residential and commercial areas.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Service Hours</h3>
                    <p className="text-gray-600 mb-2">
                      <strong>Pickup:</strong> 8:00 AM - 8:00 PM
                    </p>
                    <p className="text-gray-600">
                      <strong>Delivery:</strong> 9:00 AM - 9:00 PM
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Contact</h3>
                    <p className="text-gray-600 mb-2">
                      <strong>Phone:</strong> +880 1700-123456
                    </p>
                    <p className="text-gray-600">
                      <strong>WhatsApp:</strong> +880 1700-123456
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-gradient-to-r from-emerald-500 to-blue-500 p-6 rounded-lg text-white">
              <h3 className="text-xl font-bold mb-2">Free Delivery</h3>
              <p className="text-emerald-100">
                No delivery charges for orders above ৳500 within Uttara. 
                Minimum order ৳200 for free pickup.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}