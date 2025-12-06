import React from 'react';
import { useAppContext } from '../context/AppContext';
import HeroSlider from '../components/HeroSlider';
import { ArrowRight, Target, Globe, Users, TrendingUp, Calendar, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeatureCard = ({ icon: Icon, title, description, color }: any) => (
  <div className={`bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border-b-4 ${color} hover:shadow-xl transition-all`}>
    <div className="w-14 h-14 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center mb-6 text-ndica-green">
      <Icon size={32} />
    </div>
    <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-white mb-3">{title}</h3>
    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{description}</p>
  </div>
);

const Home: React.FC = () => {
  const { events, posts } = useAppContext();
  const promotedEvents = events.filter(e => e.isPromoted);
  
  // Get first 3 events for the preview section
  const upcomingEvents = events.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* 1. Full Width Event Advert Slider */}
      <HeroSlider events={promotedEvents.length > 0 ? promotedEvents : events.slice(0, 3)} />

      {/* 2. Introduction / Mission Brief */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-ndica-red font-bold uppercase tracking-widest text-sm mb-2 block">Who We Are</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-ndica-green mb-8 max-w-3xl mx-auto">
            Empowering Global Connections, Revitalizing Nigeria's Future
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12">
            NDICA is a platform dedicated to empowering the Nigerian diaspora, fostering investments, 
            and promoting Nigeria’s rich cultural heritage. Through collaboration and innovation, we aim 
            to drive sustainable development and create lasting impact for Nigeria and its people.
          </p>
          <Link to="/about" className="inline-flex items-center gap-2 text-ndica-green font-bold hover:text-ndica-red transition-colors group">
            Learn more about our Vision <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="py-20 bg-ndica-lightGreen/20 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={Users} 
              title="Unity" 
              description="Believing in the collective power of the diaspora to bring about positive change."
              color="border-ndica-green"
            />
            <FeatureCard 
              icon={Globe} 
              title="Cultural Pride" 
              description="Dedicated to celebrating and promoting Nigeria’s rich heritage globally."
              color="border-ndica-red"
            />
            <FeatureCard 
              icon={Target} 
              title="Innovation" 
              description="Embracing forward-thinking solutions driving economic growth."
              color="border-ndica-green"
            />
            <FeatureCard 
              icon={TrendingUp} 
              title="Empowerment" 
              description="Striving to empower Nigerians at home and abroad through opportunities."
              color="border-ndica-red"
            />
          </div>
        </div>
      </section>

      {/* 4. Upcoming Events */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-ndica-green font-bold uppercase tracking-widest text-sm mb-2 block">Connect</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white">Upcoming Events</h2>
            </div>
            <Link to="/events" className="hidden md:flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-ndica-green font-medium">
              View all events <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map(event => (
              <div key={event.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all flex flex-col group">
                <div className="h-48 relative overflow-hidden">
                   <img 
                    src={event.imageUrl} 
                    alt={event.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                   />
                   <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-2 rounded-lg text-center shadow-sm">
                      <span className="block text-xs font-bold text-ndica-red uppercase tracking-wider">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                      <span className="block text-xl font-bold text-gray-900 leading-none">{new Date(event.date).getDate()}</span>
                   </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-ndica-green transition-colors">
                    <Link to="/events">{event.title}</Link>
                  </h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Clock size={16} className="text-ndica-green" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <MapPin size={16} className="text-ndica-green" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>
                  <Link to="/events" className="mt-auto inline-flex items-center gap-2 text-ndica-green font-bold text-sm uppercase tracking-wide hover:underline">
                    Event Details <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
           <div className="mt-8 text-center md:hidden">
            <Link to="/events" className="inline-flex items-center gap-2 text-ndica-green font-bold">
              View all events <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Latest News / Blog Preview */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-ndica-green font-bold uppercase tracking-widest text-sm mb-2 block">Insights</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white">Latest News</h2>
            </div>
            <Link to="/blog" className="hidden md:flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-ndica-green font-medium">
              View all posts <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.slice(0, 2).map(post => (
              <Link to={`/blog`} key={post.id} className="group cursor-pointer">
                <div className="overflow-hidden rounded-xl mb-4 h-64">
                  <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-2">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 bg-gray-300 dark:bg-gray-600 rounded-full"></span>
                  <span className="text-ndica-red font-medium">News</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-2 group-hover:text-ndica-green transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 line-clamp-2">{post.excerpt}</p>
              </Link>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/blog" className="inline-flex items-center gap-2 text-ndica-green font-bold">
              View all posts <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;