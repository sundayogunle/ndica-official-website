import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Calendar, MapPin, Clock, X, Check, User, Mail, Phone, Briefcase, ArrowLeft, Mic2, List, Share2 } from 'lucide-react';
import { Event } from '../types';

interface RegistrationModalProps {
  event: Event;
  onClose: () => void;
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({ event, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md p-8 text-center relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
            <X size={24} />
          </button>
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={32} className="text-green-600 dark:text-green-300" />
          </div>
          <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-2">Registration Confirmed!</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            You have successfully registered for <br/><span className="font-semibold text-ndica-green">{event.title}</span>.
            <br />Check your email for the ticket details.
          </p>
          <button 
            onClick={onClose}
            className="bg-ndica-green text-white px-8 py-3 rounded-lg font-bold hover:bg-green-900 transition-colors w-full"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        <div className="bg-ndica-green p-6 text-white flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold font-serif mb-1">Event Registration</h3>
            <p className="text-ndica-lightGreen text-sm font-medium">{event.title}</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors bg-white/10 rounded-full p-1 hover:bg-white/20">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input required type="text" className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ndica-green focus:border-transparent outline-none transition-all dark:bg-gray-700 dark:text-white" placeholder="John Doe" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input required type="email" className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ndica-green focus:border-transparent outline-none transition-all dark:bg-gray-700 dark:text-white" placeholder="john@example.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
              <div className="relative">
                <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input required type="tel" className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ndica-green focus:border-transparent outline-none transition-all dark:bg-gray-700 dark:text-white" placeholder="+234..." />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Organization (Optional)</label>
              <div className="relative">
                <Briefcase size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ndica-green focus:border-transparent outline-none transition-all dark:bg-gray-700 dark:text-white" placeholder="Company Ltd" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Sector of Interest</label>
              <div className="relative">
                <select className="w-full pl-3 pr-8 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ndica-green focus:border-transparent outline-none transition-all appearance-none bg-white dark:bg-gray-700 text-gray-700 dark:text-white">
                  <option value="">Select a sector...</option>
                  <option value="housing">Housing</option>
                  <option value="agriculture">Agriculture</option>
                  <option value="solid_minerals">Solid Minerals</option>
                  <option value="trading">Trading</option>
                  <option value="culture">Culture & Arts</option>
                  <option value="other">Other</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-300">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-ndica-red text-white py-3 rounded-lg font-bold hover:bg-red-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg hover:shadow-xl transform active:scale-95 duration-200"
              >
                {isSubmitting ? 'Processing...' : 'Confirm Registration'}
              </button>
            </div>
            <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-4">
              By registering, you agree to receive updates about this event.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

const EventDetailView: React.FC<{ event: Event, onBack: () => void, onRegister: () => void }> = ({ event, onBack, onRegister }) => {
  return (
    <div className="animate-[fadeIn_0.3s_ease-out]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex justify-between items-center">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-ndica-green dark:hover:text-ndica-lightGreen transition-colors font-medium">
          <ArrowLeft size={20} /> Back to Events
        </button>
        <button className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-ndica-green transition-colors text-sm">
          <Share2 size={18} /> Share Event
        </button>
      </div>

      <div className="relative h-64 md:h-96 w-full overflow-hidden">
        <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-12">
            <span className="bg-ndica-red text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">
               {event.isPromoted ? 'Featured Event' : 'Upcoming Event'}
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 drop-shadow-md leading-tight">{event.title}</h1>
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-white/90">
              <div className="flex items-center gap-2">
                <Calendar size={20} className="text-ndica-lightGreen flex-shrink-0" />
                <span className="font-medium">{event.date}</span>
              </div>
               <div className="flex items-center gap-2">
                <Clock size={20} className="text-ndica-lightGreen flex-shrink-0" />
                <span className="font-medium">{event.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={20} className="text-ndica-lightGreen flex-shrink-0" />
                <span className="font-medium">{event.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Info */}
          <div className="lg:w-2/3 space-y-12">
            
            {/* Description */}
            <section>
              <h2 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-4 border-l-4 border-ndica-green pl-4">About the Event</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {event.description}
              </p>
            </section>

            {/* Agenda */}
            {event.agenda && event.agenda.length > 0 && (
              <section>
                 <h2 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-6 border-l-4 border-ndica-green pl-4 flex items-center gap-3">
                   <List className="text-gray-400" /> Agenda
                 </h2>
                 <div className="space-y-4">
                   {event.agenda.map((item, idx) => (
                     <div key={idx} className="flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                       <div className="flex-shrink-0 w-24 font-bold text-ndica-green dark:text-ndica-lightGreen pt-1">{item.time}</div>
                       <div>
                         <h4 className="font-bold text-gray-900 dark:text-white text-lg">{item.title}</h4>
                         {item.description && <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{item.description}</p>}
                       </div>
                     </div>
                   ))}
                 </div>
              </section>
            )}

            {/* Speakers */}
            {event.speakers && event.speakers.length > 0 && (
              <section>
                <h2 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-6 border-l-4 border-ndica-green pl-4 flex items-center gap-3">
                  <Mic2 className="text-gray-400" /> Speakers
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {event.speakers.map((speaker, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-ndica-green/20 bg-gray-100 flex-shrink-0">
                         {speaker.imageUrl ? (
                           <img src={speaker.imageUrl} alt={speaker.name} className="w-full h-full object-cover" />
                         ) : (
                           <div className="w-full h-full flex items-center justify-center text-gray-400">
                             <User size={32} />
                           </div>
                         )}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">{speaker.name}</h4>
                        <span className="text-sm text-ndica-red font-medium">{speaker.role}</span>
                        {speaker.bio && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{speaker.bio}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>

          {/* Sidebar CTA */}
          <div className="lg:w-1/3">
             <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-24 border-t-4 border-ndica-red">
               <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Reserve Your Spot</h3>
               <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
                 Don't miss out on this opportunity to connect and learn. Seats are limited!
               </p>
               
               <div className="space-y-4 mb-6">
                 <div className="flex items-center justify-between text-sm border-b dark:border-gray-700 pb-2">
                   <span className="text-gray-500 dark:text-gray-400">Date</span>
                   <span className="font-bold text-gray-900 dark:text-white">{event.date}</span>
                 </div>
                 <div className="flex items-center justify-between text-sm border-b dark:border-gray-700 pb-2">
                   <span className="text-gray-500 dark:text-gray-400">Time</span>
                   <span className="font-bold text-gray-900 dark:text-white">{event.time}</span>
                 </div>
                 <div className="flex items-center justify-between text-sm border-b dark:border-gray-700 pb-2">
                   <span className="text-gray-500 dark:text-gray-400">Entry Fee</span>
                   <span className="font-bold text-green-600 dark:text-green-400">Free Registration</span>
                 </div>
               </div>

               <button 
                 onClick={onRegister}
                 className="w-full bg-ndica-green text-white py-3 rounded-lg font-bold hover:bg-green-900 transition-colors shadow-lg hover:shadow-xl transform active:scale-95 duration-200"
               >
                 Register Now
               </button>
               
               <p className="text-center text-xs text-gray-400 mt-4">
                 Need help? <a href="/contact" className="underline hover:text-ndica-green">Contact Support</a>
               </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Events: React.FC = () => {
  const { events } = useAppContext();
  const [registerEvent, setRegisterEvent] = useState<Event | null>(null);
  const [detailEvent, setDetailEvent] = useState<Event | null>(null);

  // If detail view is active, show it instead of list
  if (detailEvent) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12 transition-colors duration-300">
        <EventDetailView 
          event={detailEvent} 
          onBack={() => setDetailEvent(null)}
          onRegister={() => setRegisterEvent(detailEvent)}
        />
        {/* Modal can still be opened on top of detail view */}
        {registerEvent && (
          <RegistrationModal event={registerEvent} onClose={() => setRegisterEvent(null)} />
        )}
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">Upcoming Events</h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Join us at our upcoming summits, workshops, and cultural exhibitions. Connect, learn, and celebrate.
          </p>
        </div>

        <div className="space-y-8">
          {events.map((event) => (
            <div key={event.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-all border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row">
              <div className="md:w-1/3 h-64 md:h-auto relative">
                <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-center p-2 rounded shadow text-gray-900">
                  <span className="block text-xs font-bold uppercase tracking-wider text-ndica-red">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                  <span className="block text-2xl font-bold">{new Date(event.date).getDate()}</span>
                </div>
              </div>
              <div className="p-8 md:w-2/3 flex flex-col justify-center">
                <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-4">{event.title}</h3>
                
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mb-6 text-gray-600 dark:text-gray-300 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock size={18} className="text-ndica-green" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={18} className="text-ndica-green" />
                    <span>{event.location}</span>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed line-clamp-3">
                  {event.description}
                </p>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setRegisterEvent(event)}
                    className="bg-ndica-green text-white px-6 py-2 rounded font-medium hover:bg-green-900 transition-colors shadow-sm hover:shadow-md transform active:scale-95 duration-200"
                  >
                    Register Now
                  </button>
                  <button 
                    onClick={() => setDetailEvent(event)}
                    className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 px-6 py-2 rounded font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}

          {events.length === 0 && (
            <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-600">
              <Calendar size={48} className="mx-auto text-gray-300 dark:text-gray-500 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">No upcoming events</h3>
              <p className="text-gray-500 dark:text-gray-400">Check back later for updates.</p>
            </div>
          )}
        </div>
      </div>

      {/* Registration Modal */}
      {registerEvent && (
        <RegistrationModal event={registerEvent} onClose={() => setRegisterEvent(null)} />
      )}
    </div>
  );
};

export default Events;