import React from 'react';
import { Target, Eye, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <div className="bg-ndica-green text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">About NDICA</h1>
          <p className="text-xl text-ndica-lightGreen max-w-2xl mx-auto">
            Nigerian Diaspora Investment & Cultural Alliance
          </p>
        </div>
      </div>

      {/* Intro */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
             <div className="relative">
               <img src="https://picsum.photos/600/600?random=10" alt="Meeting" className="rounded-lg shadow-2xl z-10 relative" />
               <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-ndica-lightGreen/30 rounded-full -z-0 blur-xl"></div>
               <div className="absolute -top-6 -left-6 w-32 h-32 bg-ndica-red/10 rounded-full -z-0 blur-xl"></div>
             </div>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-6">Our Story</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              The Nigerian Diaspora Investment and Cultural Alliance (NDICA) is a dynamic organization committed to bridging the gap between Nigeria and its global diaspora.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              Founded on the principles of unity, cultural pride, and economic empowerment, NDICA serves as a leading platform that facilitates investments, cultural exchange, and socio-economic development, thereby contributing to Nigeria's growth and global prominence.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-700 p-8 rounded-xl shadow-md border-t-4 border-ndica-green transition-colors">
              <div className="w-12 h-12 bg-ndica-green/10 dark:bg-gray-600 rounded-full flex items-center justify-center text-ndica-green dark:text-ndica-lightGreen mb-6">
                <Eye size={24} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-4">Vision</h3>
              <p className="text-gray-600 dark:text-gray-300">
                To build a prosperous and culturally vibrant Nigeria through the active participation and collaboration of the global Nigerian diaspora.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-700 p-8 rounded-xl shadow-md border-t-4 border-ndica-red transition-colors">
              <div className="w-12 h-12 bg-ndica-red/10 dark:bg-gray-600 rounded-full flex items-center justify-center text-ndica-red dark:text-red-400 mb-6">
                <Target size={24} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-4">Mission</h3>
              <p className="text-gray-600 dark:text-gray-300">
                To unlock Nigeria's potential by mobilizing diaspora investments, promoting cultural heritage, and fostering international partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-4">What We Do</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">NDICA operates at the intersection of investment, culture, and community engagement.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Investment Facilitation",
              desc: "We provide a platform for the Nigerian diaspora to explore and invest in high-potential sectors such as housing, agriculture, solid minerals, and trading."
            },
            {
              title: "Cultural Exchange",
              desc: "We promote Nigeria’s vibrant cultural heritage through events, exhibitions, and collaborations that showcase the nation’s artistic richness."
            },
            {
              title: "Capacity Building",
              desc: "Through workshops and training, we empower Nigerian entrepreneurs to succeed in the global market, focusing on value chain optimization."
            }
          ].map((item, idx) => (
            <div key={idx} className="group p-6 rounded-xl hover:bg-ndica-green hover:text-white dark:hover:bg-ndica-green transition-all duration-300">
              <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 group-hover:bg-white/20 rounded-lg mb-4 transition-colors"></div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-white">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 group-hover:text-gray-200 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Impact */}
      <section className="py-20 bg-ndica-green text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
             <h2 className="text-3xl font-serif font-bold mb-6">Impact & Success Stories</h2>
             <p className="text-gray-200 mb-6">
               Since its inception, NDICA has successfully connected thousands of diaspora Nigerians with investment opportunities, facilitated cultural exchanges, and empowered entrepreneurs.
             </p>
             <ul className="space-y-4">
               <li className="flex items-center gap-3">
                 <Award className="text-ndica-lightGreen" />
                 <span>Increased foreign direct investments</span>
               </li>
               <li className="flex items-center gap-3">
                 <Award className="text-ndica-lightGreen" />
                 <span>Enhanced cultural diplomacy</span>
               </li>
               <li className="flex items-center gap-3">
                 <Award className="text-ndica-lightGreen" />
                 <span>Stronger global diaspora ties</span>
               </li>
             </ul>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm text-center">
              <span className="block text-4xl font-bold text-ndica-lightGreen mb-2">1000+</span>
              <span className="text-sm">Connections Made</span>
            </div>
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm text-center">
              <span className="block text-4xl font-bold text-ndica-lightGreen mb-2">50+</span>
              <span className="text-sm">Events Hosted</span>
            </div>
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm text-center">
              <span className="block text-4xl font-bold text-ndica-lightGreen mb-2">20+</span>
              <span className="text-sm">Partnerships</span>
            </div>
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm text-center">
              <span className="block text-4xl font-bold text-ndica-lightGreen mb-2">5+</span>
              <span className="text-sm">Sectors Covered</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;