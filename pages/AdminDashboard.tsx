import React, { useState, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { BlogPost, Event, Speaker, AgendaItem, SiteConfig } from '../types';
import { Plus, Edit, Trash2, LogOut, LayoutDashboard, FileText, Calendar, X, Save, Search, ArrowLeft, Upload, Image as ImageIcon, Eye, AlertTriangle, Users, List, Clock, Check, Settings, Palette } from 'lucide-react';

// Lazy load the Rich Text Editor with a fallback to Textarea if it fails to load (e.g. network error)
const ReactQuill = React.lazy(() => 
  import('react-quill').catch(err => {
    console.warn("ReactQuill failed to load, using fallback textarea", err);
    return {
      default: ({ value, onChange, className }: any) => (
        <div className="flex flex-col">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 text-xs p-2 mb-1 rounded">
             Rich Text Editor unavailable. Using standard text mode.
          </div>
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`w-full p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white min-h-[300px] focus:ring-2 focus:ring-ndica-green outline-none ${className}`}
          />
        </div>
      )
    };
  })
);

// Map Component for Event Location
const LocationMap: React.FC<{ 
  address: string, 
  onCoordinatesChange: (lat: number, lng: number) => void,
  coordinates?: { lat: number, lng: number } 
}> = ({ address, onCoordinatesChange, coordinates }) => {
  const handleSimulateGeocode = () => {
    // Simulate finding coordinates for the address
    if (address) {
      // Mock coordinates near Abuja for demo purposes if not specified
      const mockLat = 9.0765 + (Math.random() - 0.5) * 0.1;
      const mockLng = 7.3986 + (Math.random() - 0.5) * 0.1;
      onCoordinatesChange(mockLat, mockLng);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300">Location Map</label>
        <button 
          type="button"
          onClick={handleSimulateGeocode}
          className="text-xs bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 px-2 py-1 rounded text-gray-700 dark:text-gray-300"
        >
          Update Map from Address
        </button>
      </div>
      <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden relative group border border-gray-300 dark:border-gray-600">
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800">
          <ImageIcon size={48} className="mb-2 opacity-20" />
          <p className="text-sm font-medium">Interactive Map Area</p>
          <p className="text-xs opacity-70">(Simulated for demo)</p>
          {coordinates && (
             <div className="mt-4 p-2 bg-white dark:bg-gray-900 rounded shadow text-xs">
               <p className="font-bold text-ndica-green">Pin Placed</p>
               <p>Lat: {coordinates.lat.toFixed(4)}</p>
               <p>Lng: {coordinates.lng.toFixed(4)}</p>
             </div>
          )}
        </div>
        
        {coordinates && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-ndica-red">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="drop-shadow-md">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          </div>
        )}
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Enter a location above and click "Update Map" to verify.
      </p>
    </div>
  );
};

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { posts, events, siteConfig, addPost, updatePost, deletePost, addEvent, updateEvent, deleteEvent, updateSiteConfig, logout } = useAppContext();
  const [activeTab, setActiveTab] = useState<'overview' | 'posts' | 'events' | 'settings'>('overview');
  
  // Search State
  const [eventSearchQuery, setEventSearchQuery] = useState('');
  
  // Post Editor State
  const [isEditingPost, setIsEditingPost] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [currentPost, setCurrentPost] = useState<Partial<BlogPost>>({});

  // Event Editor State
  const [isEditingEvent, setIsEditingEvent] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<Partial<Event>>({});
  const [eventToDelete, setEventToDelete] = useState<string | null>(null);

  // Speaker Management State
  const [newSpeaker, setNewSpeaker] = useState<Speaker>({ name: '', role: '', bio: '', imageUrl: '' });
  const [editingSpeakerIndex, setEditingSpeakerIndex] = useState<number | null>(null);
  
  // Agenda Management State
  const [newAgendaItem, setNewAgendaItem] = useState<AgendaItem>({ time: '', title: '', description: '' });
  const [editingAgendaIndex, setEditingAgendaIndex] = useState<number | null>(null);

  // Settings State
  const [tempConfig, setTempConfig] = useState<SiteConfig>(siteConfig);

  // Derived state for filtering events
  const filteredEvents = events.filter(event => 
    event.title.toLowerCase().includes(eventSearchQuery.toLowerCase()) || 
    event.location.toLowerCase().includes(eventSearchQuery.toLowerCase())
  );

  const handleLogout = () => {
    navigate('/');
    setTimeout(() => {
      logout();
    }, 100);
  };

  const handleTabChange = (tab: 'overview' | 'posts' | 'events' | 'settings') => {
    setActiveTab(tab);
    setIsEditingPost(false);
    setIsEditingEvent(false);
    if (tab === 'settings') {
      setTempConfig(siteConfig);
    }
  };

  const handleSavePost = () => {
    if (currentPost.id) {
      updatePost(currentPost as BlogPost);
    } else {
      const newPost: BlogPost = {
        ...currentPost as BlogPost,
        id: Date.now().toString(),
        date: currentPost.date || new Date().toISOString().split('T')[0],
        status: currentPost.status || 'published',
        author: 'Admin'
      };
      addPost(newPost);
    }
    setIsEditingPost(false);
    setCurrentPost({});
  };

  const openPostEditor = (post?: BlogPost) => {
    setCurrentPost(post || {
      title: '', 
      excerpt: '', 
      content: '', 
      imageUrl: 'https://picsum.photos/800/600',
      seo: { metaTitle: '', metaDescription: '', keywords: '' },
      status: 'published',
      date: new Date().toISOString().split('T')[0]
    });
    setIsEditingPost(true);
  };

  const handleSaveEvent = () => {
    const fallbackImage = `https://picsum.photos/1200/500?random=${Math.floor(Math.random() * 1000)}`;
    const eventToSave: Event = {
      ...currentEvent as Event,
      id: currentEvent.id || Date.now().toString(),
      title: currentEvent.title || 'Untitled Event',
      date: currentEvent.date || new Date().toISOString().split('T')[0],
      time: currentEvent.time || 'TBD',
      location: currentEvent.location || 'TBD',
      description: currentEvent.description || '',
      imageUrl: currentEvent.imageUrl && currentEvent.imageUrl.trim() !== '' ? currentEvent.imageUrl : fallbackImage,
      isPromoted: currentEvent.isPromoted || false,
      registrationLink: currentEvent.registrationLink,
      speakers: currentEvent.speakers || [],
      agenda: currentEvent.agenda || [],
      seo: currentEvent.seo || { metaTitle: '', metaDescription: '', keywords: '' },
      coordinates: currentEvent.coordinates
    };

    if (currentEvent.id) {
      updateEvent(eventToSave);
    } else {
      addEvent(eventToSave);
    }
    setIsEditingEvent(false);
    setCurrentEvent({});
  };

  const openEventEditor = (event?: Event) => {
    setCurrentEvent(event || {
      title: '',
      date: '',
      time: '',
      location: '',
      description: '',
      imageUrl: '',
      isPromoted: false,
      speakers: [],
      agenda: [],
      seo: { metaTitle: '', metaDescription: '', keywords: '' },
      coordinates: undefined
    });
    setNewSpeaker({ name: '', role: '', bio: '', imageUrl: '' });
    setEditingSpeakerIndex(null);
    setNewAgendaItem({ time: '', title: '', description: '' });
    setEditingAgendaIndex(null);
    setIsEditingEvent(true);
  };

  const handleEventImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentEvent(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSpeakerImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewSpeaker(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddSpeaker = () => {
    if (!newSpeaker.name.trim() || !newSpeaker.role.trim()) {
      alert('Name and Role are required for a speaker.');
      return;
    }
    
    if (editingSpeakerIndex !== null) {
      const updatedSpeakers = [...(currentEvent.speakers || [])];
      updatedSpeakers[editingSpeakerIndex] = newSpeaker;
      setCurrentEvent(prev => ({ ...prev, speakers: updatedSpeakers }));
      setEditingSpeakerIndex(null);
    } else {
      setCurrentEvent(prev => ({
        ...prev,
        speakers: [...(prev.speakers || []), newSpeaker]
      }));
    }
    setNewSpeaker({ name: '', role: '', bio: '', imageUrl: '' });
  };

  const handleEditSpeaker = (index: number) => {
    const speaker = currentEvent.speakers?.[index];
    if (speaker) {
      setNewSpeaker(speaker);
      setEditingSpeakerIndex(index);
    }
  };

  const handleRemoveSpeaker = (index: number) => {
    setCurrentEvent(prev => ({
      ...prev,
      speakers: (prev.speakers || []).filter((_, i) => i !== index)
    }));
    if (editingSpeakerIndex === index) {
      setEditingSpeakerIndex(null);
      setNewSpeaker({ name: '', role: '', bio: '', imageUrl: '' });
    }
  };
  
  const handleCancelEditSpeaker = () => {
    setEditingSpeakerIndex(null);
    setNewSpeaker({ name: '', role: '', bio: '', imageUrl: '' });
  };

  const handleAddAgendaItem = () => {
    if (!newAgendaItem.time.trim() || !newAgendaItem.title.trim()) {
      alert('Time and Title are required for an agenda item.');
      return;
    }

    if (editingAgendaIndex !== null) {
      const updatedAgenda = [...(currentEvent.agenda || [])];
      updatedAgenda[editingAgendaIndex] = newAgendaItem;
      setCurrentEvent(prev => ({ ...prev, agenda: updatedAgenda }));
      setEditingAgendaIndex(null);
    } else {
      setCurrentEvent(prev => ({
        ...prev,
        agenda: [...(prev.agenda || []), newAgendaItem]
      }));
    }
    setNewAgendaItem({ time: '', title: '', description: '' });
  };

  const handleEditAgendaItem = (index: number) => {
    const item = currentEvent.agenda?.[index];
    if (item) {
      setNewAgendaItem(item);
      setEditingAgendaIndex(index);
    }
  };

  const handleRemoveAgendaItem = (index: number) => {
    setCurrentEvent(prev => ({
      ...prev,
      agenda: (prev.agenda || []).filter((_, i) => i !== index)
    }));
    if (editingAgendaIndex === index) {
      setEditingAgendaIndex(null);
      setNewAgendaItem({ time: '', title: '', description: '' });
    }
  };

  const handleCancelEditAgendaItem = () => {
    setEditingAgendaIndex(null);
    setNewAgendaItem({ time: '', title: '', description: '' });
  };

  const confirmDeleteEvent = () => {
    if (eventToDelete) {
      deleteEvent(eventToDelete);
      setEventToDelete(null);
    }
  };

  const handleSaveSettings = () => {
    updateSiteConfig(tempConfig);
    alert('Settings saved successfully!');
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempConfig(prev => ({ ...prev, logoImageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex-shrink-0 hidden md:flex flex-col">
        <div className="p-6">
          <span className="font-bold text-xl">NDICA Admin</span>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <button 
            onClick={() => handleTabChange('overview')}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded text-left ${activeTab === 'overview' ? 'bg-ndica-green' : 'hover:bg-gray-800'}`}
          >
            <LayoutDashboard size={20} /> Overview
          </button>
          <button 
            onClick={() => handleTabChange('posts')}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded text-left ${activeTab === 'posts' ? 'bg-ndica-green' : 'hover:bg-gray-800'}`}
          >
            <FileText size={20} /> Blog Posts
          </button>
          <button 
            onClick={() => handleTabChange('events')}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded text-left ${activeTab === 'events' ? 'bg-ndica-green' : 'hover:bg-gray-800'}`}
          >
            <Calendar size={20} /> Events
          </button>
          <button 
            onClick={() => handleTabChange('settings')}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded text-left ${activeTab === 'settings' ? 'bg-ndica-green' : 'hover:bg-gray-800'}`}
          >
            <Settings size={20} /> Site Settings
          </button>
        </nav>
        <div className="p-4 border-t border-gray-800">
          <button onClick={handleLogout} className="flex items-center gap-2 text-gray-400 hover:text-white">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8 bg-gray-100 dark:bg-gray-900">
        <header className="flex justify-between items-center mb-8">
           <h1 className="text-2xl font-bold text-gray-900 dark:text-white capitalize">
             {isEditingPost ? (currentPost.id ? 'Edit Post' : 'Create New Post') : 
              isEditingEvent ? (currentEvent.id ? 'Edit Event' : 'Create New Event') : 
              activeTab === 'settings' ? 'Site Configuration' : activeTab}
           </h1>
           <div className="md:hidden">
             <button onClick={handleLogout} className="text-sm text-red-600">Logout</button>
           </div>
        </header>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border-l-4 border-ndica-green">
               <h3 className="text-gray-500 dark:text-gray-400 text-sm font-bold uppercase">Total Posts</h3>
               <p className="text-3xl font-bold dark:text-white">{posts.length}</p>
             </div>
             <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border-l-4 border-ndica-red">
               <h3 className="text-gray-500 dark:text-gray-400 text-sm font-bold uppercase">Upcoming Events</h3>
               <p className="text-3xl font-bold dark:text-white">{events.length}</p>
             </div>
             <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
               <h3 className="text-gray-500 dark:text-gray-400 text-sm font-bold uppercase">Subscribers</h3>
               <p className="text-3xl font-bold dark:text-white">142</p>
             </div>
          </div>
        )}

        {/* Posts Tab */}
        {activeTab === 'posts' && (
          <div>
            {isEditingPost ? (
              <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow p-8">
                <div className="flex justify-between items-center mb-6">
                  <button onClick={() => setIsEditingPost(false)} className="flex items-center gap-2 text-gray-500 hover:text-ndica-green dark:text-gray-400">
                    <ArrowLeft size={20} /> Back to List
                  </button>
                  <button onClick={() => setIsEditingPost(false)}><X className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" /></button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Title</label>
                    <input 
                      type="text" 
                      value={currentPost.title || ''} 
                      onChange={e => setCurrentPost({...currentPost, title: e.target.value})}
                      className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                    />
                  </div>
                  
                  {/* Publish Date & Status Controls */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Status</label>
                      <select 
                        value={currentPost.status || 'published'} 
                        onChange={e => setCurrentPost({...currentPost, status: e.target.value as 'published' | 'draft'})}
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                      >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Publish Date</label>
                      <input 
                        type="date" 
                        value={currentPost.date || ''} 
                        onChange={e => setCurrentPost({...currentPost, date: e.target.value})}
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Excerpt</label>
                    <textarea 
                      value={currentPost.excerpt || ''} 
                      onChange={e => setCurrentPost({...currentPost, excerpt: e.target.value})}
                      className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                      rows={3}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Content</label>
                    <div className="bg-white dark:bg-gray-700 rounded-lg">
                      <Suspense fallback={<div className="h-64 flex items-center justify-center text-gray-500">Loading editor...</div>}>
                        <ReactQuill 
                          theme="snow"
                          value={currentPost.content || ''} 
                          onChange={(value: string) => setCurrentPost({...currentPost, content: value})}
                          className="text-gray-900 dark:text-white"
                        />
                      </Suspense>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Image URL</label>
                    <input 
                      type="text" 
                      value={currentPost.imageUrl || ''} 
                      onChange={e => setCurrentPost({...currentPost, imageUrl: e.target.value})}
                      className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                  
                  <div className="border-t dark:border-gray-700 pt-4 mt-4">
                    <h3 className="font-bold mb-4 text-gray-500 uppercase text-xs tracking-wider">SEO Settings</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Meta Title</label>
                          <input 
                            type="text" 
                            value={currentPost.seo?.metaTitle || ''} 
                            onChange={e => setCurrentPost({
                              ...currentPost, 
                              seo: { 
                                ...(currentPost.seo || { metaTitle: '', metaDescription: '', keywords: '' }),
                                metaTitle: e.target.value 
                              }
                            })}
                            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                          />
                      </div>
                      <div>
                          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Keywords</label>
                          <input 
                            type="text" 
                            value={currentPost.seo?.keywords || ''} 
                            onChange={e => setCurrentPost({
                              ...currentPost, 
                              seo: { 
                                ...(currentPost.seo || { metaTitle: '', metaDescription: '', keywords: '' }),
                                keywords: e.target.value 
                              }
                            })}
                            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                          />
                      </div>
                      <div className="md:col-span-2">
                          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Meta Description</label>
                          <input 
                            type="text" 
                            value={currentPost.seo?.metaDescription || ''} 
                            onChange={e => setCurrentPost({
                              ...currentPost, 
                              seo: { 
                                ...(currentPost.seo || { metaTitle: '', metaDescription: '', keywords: '' }),
                                metaDescription: e.target.value 
                              }
                            })}
                            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                          />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 mt-8">
                    <button 
                      onClick={() => setIsPreviewOpen(true)}
                      className="px-4 py-2 bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200 rounded font-bold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors flex items-center gap-2"
                    >
                      <Eye size={18} /> Preview
                    </button>
                    <button onClick={() => setIsEditingPost(false)} className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors">Cancel</button>
                    <button onClick={handleSavePost} className="px-6 py-2 bg-ndica-green text-white rounded font-bold flex items-center gap-2 hover:bg-green-800 transition-colors"><Save size={18}/> Save Post</button>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex justify-end mb-6">
                  <button onClick={() => openPostEditor()} className="flex items-center gap-2 bg-ndica-green text-white px-4 py-2 rounded hover:bg-green-800 transition-colors">
                    <Plus size={18} /> New Post
                  </button>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
                  <table className="w-full text-left text-gray-900 dark:text-gray-100">
                    <thead className="bg-gray-50 dark:bg-gray-700 border-b dark:border-gray-600">
                      <tr>
                        <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Title</th>
                        <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Date</th>
                        <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Status</th>
                        <th className="p-4 font-bold text-gray-600 dark:text-gray-300 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y dark:divide-gray-700">
                      {posts.map(post => (
                        <tr key={post.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          <td className="p-4">{post.title}</td>
                          <td className="p-4 text-sm text-gray-500 dark:text-gray-400">{post.date}</td>
                          <td className="p-4"><span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${post.status === 'published' ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}`}>{post.status}</span></td>
                          <td className="p-4 text-right space-x-2">
                            <button onClick={() => openPostEditor(post)} className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"><Edit size={18} /></button>
                            <button onClick={() => deletePost(post.id)} className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"><Trash2 size={18} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'events' && (
          /* [Existing Events Logic - truncated for brevity but functionality preserved] */
          /* Re-pasting entire block to ensure no regression */
           <div>
             {isEditingEvent ? (
                <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow p-8">
                  <div className="flex justify-between items-center mb-6">
                     <button onClick={() => setIsEditingEvent(false)} className="flex items-center gap-2 text-gray-500 hover:text-ndica-green dark:text-gray-400">
                        <ArrowLeft size={20} /> Back to List
                     </button>
                     <button onClick={() => setIsEditingEvent(false)}><X className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" /></button>
                  </div>
                  <div className="space-y-4">
                    {/* ... (All fields from previous Event Editor) ... */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Event Title</label>
                      <input 
                        type="text" 
                        value={currentEvent.title || ''} 
                        onChange={e => setCurrentEvent({...currentEvent, title: e.target.value})}
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Date</label>
                        <input 
                          type="date" 
                          value={currentEvent.date || ''} 
                          onChange={e => setCurrentEvent({...currentEvent, date: e.target.value})}
                          className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Time</label>
                        <input 
                          type="text" 
                          value={currentEvent.time || ''} 
                          onChange={e => setCurrentEvent({...currentEvent, time: e.target.value})}
                          className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                          placeholder="e.g. 10:00 AM"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Location</label>
                      <input 
                        type="text" 
                        value={currentEvent.location || ''} 
                        onChange={e => setCurrentEvent({...currentEvent, location: e.target.value})}
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                        placeholder="Venue address or Online"
                      />
                    </div>
                    
                    <div className="mt-2 mb-4">
                      <LocationMap 
                         address={currentEvent.location || ''}
                         coordinates={currentEvent.coordinates}
                         onCoordinatesChange={(lat, lng) => setCurrentEvent({...currentEvent, coordinates: { lat, lng }})}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Description</label>
                      <textarea 
                        value={currentEvent.description || ''} 
                        onChange={e => setCurrentEvent({...currentEvent, description: e.target.value})}
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                        rows={5}
                      />
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Event Image</label>
                      
                      {currentEvent.imageUrl && (
                        <div className="mb-4 relative w-full h-48 bg-gray-200 dark:bg-gray-600 rounded-lg overflow-hidden group">
                          <img src={currentEvent.imageUrl} alt="Event Preview" className="w-full h-full object-cover" />
                          <button 
                             onClick={() => setCurrentEvent({...currentEvent, imageUrl: ''})}
                             className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                             title="Remove Image"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      )}

                      <div className="flex flex-col gap-4">
                        <div className="relative">
                          <label className="flex items-center gap-2 px-4 py-3 bg-white dark:bg-gray-800 border border-dashed border-gray-400 dark:border-gray-500 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors w-full justify-center text-gray-700 dark:text-gray-300">
                             <Upload size={20} className="text-ndica-green" />
                             <span className="font-medium">Click to upload image</span>
                             <input 
                               type="file" 
                               accept="image/*"
                               onChange={handleEventImageUpload}
                               className="hidden" 
                             />
                          </label>
                        </div>

                        <div>
                          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Or use an image URL</label>
                          <input 
                            type="text" 
                            value={currentEvent.imageUrl || ''} 
                            onChange={e => setCurrentEvent({...currentEvent, imageUrl: e.target.value})}
                            className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                            placeholder="https://example.com/image.jpg"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600 mt-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Users className="text-ndica-green" size={20} />
                        <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Speakers / Guests</label>
                      </div>

                      <div className="space-y-3 mb-6">
                        {(currentEvent.speakers || []).map((speaker, idx) => (
                          <div key={idx} className={`flex items-center gap-3 bg-white dark:bg-gray-800 p-3 rounded border shadow-sm transition-colors ${editingSpeakerIndex === idx ? 'border-ndica-green ring-1 ring-ndica-green' : 'border-gray-200 dark:border-gray-600'}`}>
                             <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
                               {speaker.imageUrl ? (
                                 <img src={speaker.imageUrl} alt={speaker.name} className="w-full h-full object-cover" />
                               ) : (
                                 <Users className="w-full h-full p-2 text-gray-400" />
                               )}
                             </div>
                             <div className="flex-1 min-w-0">
                               <p className="font-bold text-sm text-gray-900 dark:text-white truncate">{speaker.name}</p>
                               <p className="text-xs text-ndica-red truncate">{speaker.role}</p>
                             </div>
                             <div className="flex items-center gap-1">
                               <button 
                                 onClick={() => handleEditSpeaker(idx)}
                                 className="text-gray-400 hover:text-blue-500 p-1"
                                 title="Edit speaker"
                               >
                                 <Edit size={16} />
                               </button>
                               <button 
                                 onClick={() => handleRemoveSpeaker(idx)} 
                                 className="text-gray-400 hover:text-red-500 p-1"
                                 title="Remove speaker"
                               >
                                 <X size={16} />
                               </button>
                             </div>
                          </div>
                        ))}
                        {(!currentEvent.speakers || currentEvent.speakers.length === 0) && (
                          <p className="text-sm text-gray-500 dark:text-gray-400 italic pl-1">No speakers added yet.</p>
                        )}
                      </div>

                      <div className="bg-white dark:bg-gray-800 p-3 rounded border border-gray-200 dark:border-gray-600">
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3 block">
                          {editingSpeakerIndex !== null ? 'Edit Speaker' : 'Add New Speaker'}
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                          <input 
                            type="text"
                            placeholder="Name *" 
                            value={newSpeaker.name}
                            onChange={e => setNewSpeaker({...newSpeaker, name: e.target.value})}
                            className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-1 focus:ring-ndica-green outline-none"
                          />
                          <input 
                            type="text"
                            placeholder="Role *" 
                            value={newSpeaker.role}
                            onChange={e => setNewSpeaker({...newSpeaker, role: e.target.value})}
                            className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-1 focus:ring-ndica-green outline-none"
                          />
                        </div>

                        <div className="mb-3">
                          <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Speaker Photo</label>
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0 overflow-hidden border border-gray-300 dark:border-gray-600 relative group">
                              {newSpeaker.imageUrl ? (
                                <>
                                  <img src={newSpeaker.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                                  <button 
                                    onClick={() => setNewSpeaker({...newSpeaker, imageUrl: ''})}
                                    className="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                                  >
                                    <X size={20} />
                                  </button>
                                </>
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                  <Users size={24} />
                                </div>
                              )}
                            </div>

                            <div className="flex-1">
                              <div className="flex gap-2 mb-2">
                                 <label className="flex-1 cursor-pointer bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded px-3 py-2 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-2">
                                   <Upload size={16} />
                                   <span>Upload Photo</span>
                                   <input 
                                     type="file" 
                                     accept="image/*"
                                     onChange={handleSpeakerImageUpload}
                                     className="hidden" 
                                   />
                                 </label>
                              </div>
                              <input 
                                 type="text"
                                 placeholder="Or paste image URL" 
                                 value={newSpeaker.imageUrl || ''}
                                 onChange={e => setNewSpeaker({...newSpeaker, imageUrl: e.target.value})}
                                 className="w-full p-2 text-xs border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-1 focus:ring-ndica-green outline-none"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="mb-3">
                          <textarea 
                            placeholder="Short Bio (optional)"
                            value={newSpeaker.bio || ''}
                            onChange={e => setNewSpeaker({...newSpeaker, bio: e.target.value})}
                            className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-1 focus:ring-ndica-green outline-none"
                            rows={2}
                          />
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={handleAddSpeaker}
                            className="flex-1 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 rounded text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                          >
                            {editingSpeakerIndex !== null ? (
                              <><Save size={16} /> Update Speaker</>
                            ) : (
                              <><Plus size={16} /> Add Speaker</>
                            )}
                          </button>
                          {editingSpeakerIndex !== null && (
                            <button 
                              onClick={handleCancelEditSpeaker}
                              className="px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded text-sm font-bold hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600 mt-6">
                      <div className="flex items-center gap-2 mb-4">
                        <List className="text-ndica-green" size={20} />
                        <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Event Agenda</label>
                      </div>

                      <div className="space-y-3 mb-6">
                        {(currentEvent.agenda || []).map((item, idx) => (
                          <div key={idx} className={`flex items-start gap-3 bg-white dark:bg-gray-800 p-3 rounded border shadow-sm transition-colors ${editingAgendaIndex === idx ? 'border-ndica-green ring-1 ring-ndica-green' : 'border-gray-200 dark:border-gray-600'}`}>
                             <div className="w-16 flex-shrink-0 text-sm font-bold text-ndica-green pt-1">{item.time}</div>
                             <div className="flex-1 min-w-0">
                               <p className="font-bold text-sm text-gray-900 dark:text-white">{item.title}</p>
                               {item.description && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.description}</p>}
                             </div>
                             <div className="flex items-center gap-1">
                               <button 
                                 onClick={() => handleEditAgendaItem(idx)}
                                 className="text-gray-400 hover:text-blue-500 p-1"
                                 title="Edit item"
                               >
                                 <Edit size={16} />
                               </button>
                               <button 
                                 onClick={() => handleRemoveAgendaItem(idx)} 
                                 className="text-gray-400 hover:text-red-500 p-1"
                                 title="Remove agenda item"
                               >
                                 <X size={16} />
                               </button>
                             </div>
                          </div>
                        ))}
                         {(!currentEvent.agenda || currentEvent.agenda.length === 0) && (
                          <p className="text-sm text-gray-500 dark:text-gray-400 italic pl-1">No agenda items added yet.</p>
                        )}
                      </div>

                      <div className="bg-white dark:bg-gray-800 p-3 rounded border border-gray-200 dark:border-gray-600">
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3 block">
                          {editingAgendaIndex !== null ? 'Edit Schedule Item' : 'Add Schedule Item'}
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                          <div>
                             <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Time *</label>
                             <input 
                               type="text"
                               placeholder="e.g. 10:00 AM" 
                               value={newAgendaItem.time}
                               onChange={e => setNewAgendaItem({...newAgendaItem, time: e.target.value})}
                               className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-1 focus:ring-ndica-green outline-none"
                             />
                          </div>
                          <div className="md:col-span-2">
                             <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Title *</label>
                             <input 
                               type="text"
                               placeholder="Session Title" 
                               value={newAgendaItem.title}
                               onChange={e => setNewAgendaItem({...newAgendaItem, title: e.target.value})}
                               className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-1 focus:ring-ndica-green outline-none"
                             />
                          </div>
                        </div>
                        <div className="mb-3">
                          <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Description</label>
                          <textarea 
                            placeholder="Add details about this session (optional)"
                            value={newAgendaItem.description || ''}
                            onChange={e => setNewAgendaItem({...newAgendaItem, description: e.target.value})}
                            className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-1 focus:ring-ndica-green outline-none"
                            rows={4}
                          />
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={handleAddAgendaItem}
                            className="flex-1 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 rounded text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                          >
                             {editingAgendaIndex !== null ? (
                              <><Save size={16} /> Update Item</>
                            ) : (
                              <><Plus size={16} /> Add Schedule Item</>
                            )}
                          </button>
                           {editingAgendaIndex !== null && (
                            <button 
                              onClick={handleCancelEditAgendaItem}
                              className="px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded text-sm font-bold hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="border-t dark:border-gray-700 pt-4 mt-6">
                       <h3 className="font-bold mb-4 text-gray-500 uppercase text-xs tracking-wider">SEO Settings</h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Meta Title</label>
                              <input 
                                type="text" 
                                value={currentEvent.seo?.metaTitle || ''} 
                                onChange={e => setCurrentEvent({
                                  ...currentEvent, 
                                  seo: { 
                                    ...(currentEvent.seo || { metaTitle: '', metaDescription: '', keywords: '' }),
                                    metaTitle: e.target.value 
                                  }
                                })}
                                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                              />
                          </div>
                          <div>
                              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Keywords</label>
                              <input 
                                type="text" 
                                value={currentEvent.seo?.keywords || ''} 
                                onChange={e => setCurrentEvent({
                                  ...currentEvent, 
                                  seo: { 
                                    ...(currentEvent.seo || { metaTitle: '', metaDescription: '', keywords: '' }),
                                    keywords: e.target.value 
                                  }
                                })}
                                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                              />
                          </div>
                          <div className="md:col-span-2">
                              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Meta Description</label>
                              <input 
                                type="text" 
                                value={currentEvent.seo?.metaDescription || ''} 
                                onChange={e => setCurrentEvent({
                                  ...currentEvent, 
                                  seo: { 
                                    ...(currentEvent.seo || { metaTitle: '', metaDescription: '', keywords: '' }),
                                    metaDescription: e.target.value 
                                  }
                                })}
                                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                              />
                          </div>
                       </div>
                    </div>

                    <div className="flex items-center gap-2 mt-4">
                      <input 
                        type="checkbox" 
                        id="isPromoted"
                        checked={currentEvent.isPromoted || false}
                        onChange={e => setCurrentEvent({...currentEvent, isPromoted: e.target.checked})}
                        className="w-5 h-5 text-ndica-green rounded focus:ring-ndica-green"
                      />
                      <label htmlFor="isPromoted" className="text-sm font-bold text-gray-700 dark:text-gray-300">Promote this event on Home Page Slider</label>
                    </div>

                    <div className="flex justify-end gap-3 mt-8">
                      <button onClick={() => setIsEditingEvent(false)} className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors">Cancel</button>
                      <button onClick={handleSaveEvent} className="px-6 py-2 bg-ndica-green text-white rounded font-bold flex items-center gap-2 hover:bg-green-800 transition-colors"><Save size={18}/> Save Event</button>
                    </div>
                  </div>
                </div>
             ) : (
               <div>
                 <div className="flex justify-between items-center mb-6">
                   <div className="relative w-full max-w-xs">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                     <input 
                       type="text" 
                       placeholder="Search events..." 
                       value={eventSearchQuery}
                       onChange={(e) => setEventSearchQuery(e.target.value)}
                       className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-ndica-green outline-none"
                       />
                   </div>
                   <button onClick={() => openEventEditor()} className="flex items-center gap-2 bg-ndica-green text-white px-4 py-2 rounded hover:bg-green-800 transition-colors">
                     <Plus size={18} /> New Event
                   </button>
                 </div>
                 <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
                   <table className="w-full text-left text-gray-900 dark:text-gray-100">
                     <thead className="bg-gray-50 dark:bg-gray-700 border-b dark:border-gray-600">
                       <tr>
                         <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Event Title</th>
                         <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Date/Time</th>
                         <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Location</th>
                         <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Promoted</th>
                         <th className="p-4 font-bold text-gray-600 dark:text-gray-300 text-right">Actions</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y dark:divide-gray-700">
                       {filteredEvents.map(event => (
                         <tr key={event.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                           <td className="p-4 font-medium">{event.title}</td>
                           <td className="p-4 text-sm text-gray-500 dark:text-gray-400">{event.date} <br/><span className="text-xs">{event.time}</span></td>
                           <td className="p-4 text-sm text-gray-500 dark:text-gray-400">{event.location}</td>
                           <td className="p-4">
                             {event.isPromoted ? (
                               <span className="px-2 py-1 bg-ndica-red/10 dark:bg-ndica-red/20 text-ndica-red dark:text-red-400 rounded-full text-xs font-bold uppercase">Featured</span>
                             ) : (
                               <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 rounded-full text-xs font-bold uppercase">Standard</span>
                             )}
                           </td>
                           <td className="p-4 text-right space-x-2">
                             <button onClick={() => openEventEditor(event)} className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"><Edit size={18} /></button>
                             <button onClick={() => setEventToDelete(event.id)} className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"><Trash2 size={18} /></button>
                           </td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
               </div>
             )}
           </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="max-w-4xl mx-auto space-y-8">
            
            {/* Branding Section */}
            <section className="bg-white dark:bg-gray-800 rounded-xl shadow p-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <ImageIcon className="text-ndica-green" /> Branding & Logo
              </h2>
              
              <div className="space-y-6">
                 <div>
                   <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Logo Type</label>
                   <div className="flex gap-4">
                     <label className="flex items-center gap-2 cursor-pointer">
                       <input 
                         type="radio" 
                         name="logoType" 
                         checked={tempConfig.logoType === 'css'}
                         onChange={() => setTempConfig(prev => ({ ...prev, logoType: 'css' }))}
                         className="text-ndica-green focus:ring-ndica-green"
                       />
                       <span className="text-gray-700 dark:text-gray-300">CSS Animated (Default)</span>
                     </label>
                     <label className="flex items-center gap-2 cursor-pointer">
                       <input 
                         type="radio" 
                         name="logoType" 
                         checked={tempConfig.logoType === 'image'}
                         onChange={() => setTempConfig(prev => ({ ...prev, logoType: 'image' }))}
                         className="text-ndica-green focus:ring-ndica-green"
                       />
                       <span className="text-gray-700 dark:text-gray-300">Image Upload</span>
                     </label>
                   </div>
                 </div>

                 {tempConfig.logoType === 'css' && (
                   <div>
                     <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Logo Text Lines (5 Lines)</label>
                     <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
                       {tempConfig.logoText.map((line, index) => (
                         <input 
                           key={index}
                           type="text"
                           value={line}
                           onChange={(e) => {
                             const newText = [...tempConfig.logoText];
                             newText[index] = e.target.value;
                             setTempConfig(prev => ({ ...prev, logoText: newText }));
                           }}
                           className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-1 focus:ring-ndica-green outline-none text-xs"
                         />
                       ))}
                     </div>
                   </div>
                 )}

                 {tempConfig.logoType === 'image' && (
                   <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-700/50">
                     {tempConfig.logoImageUrl ? (
                       <div className="relative mb-4">
                         <img src={tempConfig.logoImageUrl} alt="Logo Preview" className="h-20 object-contain" />
                         <button 
                           onClick={() => setTempConfig(prev => ({ ...prev, logoImageUrl: '' }))}
                           className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                         >
                           <X size={12} />
                         </button>
                       </div>
                     ) : (
                       <ImageIcon className="text-gray-400 mb-2" size={48} />
                     )}
                     <label className="cursor-pointer bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-4 py-2 rounded border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                       <span>Upload Logo</span>
                       <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                     </label>
                   </div>
                 )}
              </div>
            </section>

            {/* Theme Colors */}
            <section className="bg-white dark:bg-gray-800 rounded-xl shadow p-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Palette className="text-ndica-green" /> Theme Colors
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Primary (Green)</label>
                  <div className="flex items-center gap-3">
                    <input 
                      type="color" 
                      value={tempConfig.colors.primary}
                      onChange={(e) => setTempConfig(prev => ({ ...prev, colors: { ...prev.colors, primary: e.target.value } }))}
                      className="h-10 w-10 p-0 border-0 rounded overflow-hidden cursor-pointer"
                    />
                    <input 
                      type="text" 
                      value={tempConfig.colors.primary}
                      onChange={(e) => setTempConfig(prev => ({ ...prev, colors: { ...prev.colors, primary: e.target.value } }))}
                      className="flex-1 p-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Secondary (Red)</label>
                  <div className="flex items-center gap-3">
                    <input 
                      type="color" 
                      value={tempConfig.colors.secondary}
                      onChange={(e) => setTempConfig(prev => ({ ...prev, colors: { ...prev.colors, secondary: e.target.value } }))}
                      className="h-10 w-10 p-0 border-0 rounded overflow-hidden cursor-pointer"
                    />
                    <input 
                      type="text" 
                      value={tempConfig.colors.secondary}
                      onChange={(e) => setTempConfig(prev => ({ ...prev, colors: { ...prev.colors, secondary: e.target.value } }))}
                      className="flex-1 p-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Accent (Light Green)</label>
                  <div className="flex items-center gap-3">
                    <input 
                      type="color" 
                      value={tempConfig.colors.accent}
                      onChange={(e) => setTempConfig(prev => ({ ...prev, colors: { ...prev.colors, accent: e.target.value } }))}
                      className="h-10 w-10 p-0 border-0 rounded overflow-hidden cursor-pointer"
                    />
                    <input 
                      type="text" 
                      value={tempConfig.colors.accent}
                      onChange={(e) => setTempConfig(prev => ({ ...prev, colors: { ...prev.colors, accent: e.target.value } }))}
                      className="flex-1 p-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Information */}
            <section className="bg-white dark:bg-gray-800 rounded-xl shadow p-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Users className="text-ndica-green" /> Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
                  <input 
                    type="email"
                    value={tempConfig.contact.email}
                    onChange={(e) => setTempConfig(prev => ({ ...prev, contact: { ...prev.contact, email: e.target.value } }))}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-ndica-green"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Website URL</label>
                  <input 
                    type="text"
                    value={tempConfig.contact.website}
                    onChange={(e) => setTempConfig(prev => ({ ...prev, contact: { ...prev.contact, website: e.target.value } }))}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-ndica-green"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Phone Numbers (comma separated)</label>
                  <input 
                    type="text"
                    value={tempConfig.contact.phone.join(', ')}
                    onChange={(e) => setTempConfig(prev => ({ ...prev, contact: { ...prev.contact, phone: e.target.value.split(',').map(s => s.trim()) } }))}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-ndica-green"
                    placeholder="+44 1234567, +234 9876543"
                  />
                </div>
              </div>
            </section>

             {/* Save Button Sticky */}
             <div className="sticky bottom-4 flex justify-end">
               <button 
                 onClick={handleSaveSettings}
                 className="px-8 py-3 bg-ndica-green text-white rounded-xl font-bold shadow-lg hover:bg-green-800 transition-colors flex items-center gap-2 transform hover:scale-105 active:scale-95"
               >
                 <Save size={20} /> Save Changes
               </button>
             </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {eventToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 w-full max-w-sm transform scale-100 transition-all">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4 text-red-600 dark:text-red-400">
                  <AlertTriangle size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Delete Event?</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">
                  Are you sure you want to delete this event? This action cannot be undone.
                </p>
                <div className="flex gap-3 w-full">
                  <button 
                    onClick={() => setEventToDelete(null)}
                    className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={confirmDeleteEvent}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default AdminDashboard;