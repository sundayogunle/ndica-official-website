import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, MapPin } from 'lucide-react';
import { Event } from '../types';

interface HeroSliderProps {
  events: Event[];
}

const HeroSlider: React.FC<HeroSliderProps> = ({ events }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (events.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent(prev => (prev === events.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [events.length]);

  const next = () => setCurrent(current === events.length - 1 ? 0 : current + 1);
  const prev = () => setCurrent(current === 0 ? events.length - 1 : current - 1);

  if (events.length === 0) return null;

  return (
    <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-gray-900 group">
      {events.map((event, index) => (
        <div
          key={event.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img 
              src={event.imageUrl} 
              alt={event.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ndica-green/90 via-ndica-green/40 to-transparent"></div>
          </div>

          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="max-w-7xl w-full px-4 sm:px-6 lg:px-8 text-center md:text-left mt-20">
              <div className="bg-ndica-red text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full inline-block mb-4">
                Featured Event
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight max-w-4xl drop-shadow-lg">
                {event.title}
              </h2>
              <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-white/90 mb-8 md:items-center">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <Calendar className="text-ndica-lightGreen" size={20} />
                  <span className="text-lg font-medium">{event.date} • {event.time}</span>
                </div>
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <MapPin className="text-ndica-lightGreen" size={20} />
                  <span className="text-lg font-medium">{event.location}</span>
                </div>
              </div>
              <div className="flex gap-4 justify-center md:justify-start">
                 <button className="bg-ndica-lightGreen text-ndica-green font-bold py-3 px-8 rounded-md hover:bg-white transition-all transform hover:scale-105 shadow-lg">
                   Register Now
                 </button>
                 <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-md hover:bg-white/10 transition-colors">
                   View Details
                 </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      {events.length > 1 && (
        <>
          <button 
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-ndica-green text-white p-3 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-ndica-green text-white p-3 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronRight size={24} />
          </button>
          
          {/* Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {events.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === current ? 'bg-ndica-lightGreen w-8' : 'bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HeroSlider;
