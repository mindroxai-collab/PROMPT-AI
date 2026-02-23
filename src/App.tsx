/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Search, 
  Bell, 
  ShoppingBag, 
  Layout, 
  Box, 
  Palette, 
  Grid, 
  Image as ImageIcon, 
  Zap, 
  Megaphone, 
  Camera, 
  Gamepad2,
  Send,
  ChevronRight,
  ArrowRight,
  X,
  User,
  Settings,
  Star,
  Coins,
  Upload,
  LogOut,
  Menu,
  Instagram,
  Twitter,
  Github,
  Music,
  Heart,
  Bookmark,
  Download,
  Eye,
  UserPlus,
  Maximize2,
  Share2,
  Copy,
  MessageSquare,
  MoreHorizontal,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';

const mainCategories = [
  { 
    id: 'midjourney', 
    label: 'Midjourney prompts',
    subCategories: [
      'V6.1', 'Niji 6', 'Photorealistic', 'Surrealism', 'Cinematic', 'Macro', 'Portrait', 'Landscape', 'Architecture', 'Interior Design',
      'Fashion', 'Cyberpunk', 'Steampunk', 'Anime', 'Oil Painting', 'Watercolor', 'Sketch', '3D Render', 'Unreal Engine 5', 'Octane Render',
      'Double Exposure', 'Minimalist', 'Isometric', 'Knolling', 'Ukiyo-e', 'Stained Glass', 'Papercut', 'Claymation', 'Pixel Art', 'Vector'
    ]
  },
  { 
    id: 'stable-diffusion', 
    label: 'Stable Diffusion prompts',
    subCategories: [
      'SDXL 1.0', 'SD 1.5', 'Pony Diffusion', 'Realistic Vision', 'DreamShaper', 'Rev Animated', 'Anime Style', 'LoRA', 'ControlNet', 'Inpainting',
      'Outpainting', 'Textual Inversion', 'Hypernetwork', 'Checkpoints', 'Negative Prompts', 'Upscaling', 'Img2Img', 'Depth Map', 'Canny Edge',
      'Pose Estimation', 'Tiling', 'Seamless Texture', 'Game Assets', 'Character Sheet', 'Environment Art', 'Weapon Design', 'Armor Design'
    ]
  },
  { 
    id: 'dalle-3', 
    label: 'DALL-E 3 prompts',
    subCategories: [
      'Photographic', 'Digital Illustration', 'Flat Design', '3D Isometric', 'Pop Art', 'Vintage Poster', 'Comic Book', 'Charcoal Drawing',
      'Pencil Sketch', 'Crayon Art', 'Felt Tip Pen', 'Graffiti', 'Street Art', 'Sticker Design', 'T-shirt Design', 'Logo Design', 'App Icon',
      'Book Cover', 'Album Art', 'Magazine Cover', 'Product Mockup', 'Food Photography', 'Automotive Design', 'Jewelry Design'
    ]
  },
  { 
    id: 'leonardo-ai', 
    label: 'Leonardo.ai prompts',
    subCategories: [
      'Alchemy', 'PhotoReal', 'Vision XL', 'DreamShaper v7', 'Absolute Reality', 'RPG v5', '3D Animation Style', 'Creative Upscale',
      'Canvas Editor', 'Texture Generation', 'Pattern Generation', 'Character Reference', 'Style Reference', 'Image Guidance', 'Prompt Magic'
    ]
  },
  { 
    id: 'flux-1', 
    label: 'FLUX.1 prompts',
    subCategories: [
      'Pro', 'Dev', 'Schnell', 'Hyper-Realistic', 'Text Rendering', 'Complex Composition', 'Anatomy Precision', 'Lighting Mastery',
      'Color Grading', 'Atmospheric', 'Moody', 'Ethereal', 'Gothic', 'Baroque', 'Renaissance', 'Art Deco', 'Art Nouveau', 'Bauhaus'
    ]
  },
  { 
    id: 'ideogram', 
    label: 'Ideogram prompts',
    subCategories: [
      'Typography', 'Graphic Design', 'Poster Design', 'Logo with Text', 'Branding', 'Social Media Post', 'Infographic', 'Calligraphy',
      'Neon Sign', 'Billboard', 'Packaging Design', 'Label Design', 'Book Title', 'Movie Title', 'Greeting Card', 'Invitation'
    ]
  },
  { 
    id: 'grok-2', 
    label: 'Grok-2 prompts',
    subCategories: [
      'Real-time Generation', 'Unfiltered Style', 'High Contrast', 'Vivid Colors', 'Sharp Details', 'Dynamic Lighting', 'Action Shot',
      'Candid Photography', 'Editorial', 'Documentary Style', 'Street Photography', 'Urban Exploration', 'Night Photography'
    ]
  },
  { 
    id: 'imagen-3', 
    label: 'Imagen 3 prompts',
    subCategories: [
      'Photorealistic Portraits', 'Natural Landscapes', 'Macro Nature', 'Architectural Visualization', 'Product Photography', 'Studio Lighting',
      'Soft Focus', 'Bokeh', 'Depth of Field', 'Golden Hour', 'Blue Hour', 'Long Exposure', 'Motion Blur', 'High Speed Photography'
    ]
  },
  { 
    id: 'playground-ai', 
    label: 'Playground AI prompts',
    subCategories: [
      'Filter Styles', 'Community Models', 'Mixed Media', 'Collage', 'Abstract Expressionism', 'Pointillism', 'Fauvism', 'Expressionism',
      'Impressionism', 'Romanticism', 'Neoclassicism', 'Rococo', 'Mannerism', 'Gothic Art', 'Byzantine Art'
    ]
  },
  { 
    id: 'adobe-firefly', 
    label: 'Adobe Firefly prompts',
    subCategories: [
      'Generative Fill', 'Text Effects', 'Vector Recoloring', 'Commercial Safe', 'Stock Photography Style', 'Corporate Illustration',
      'Marketing Assets', 'Web Design Elements', 'Banner Design', 'Iconography', 'Brand Identity', 'Presentation Graphics'
    ]
  }
];

const megaMenuData: Record<string, { title: string, categories: any[] }> = {
  Models: {
    title: "All Models prompts",
    categories: mainCategories
  },
  Art: {
    title: "Art Styles & Media",
    categories: [
      { id: 'digital', label: 'Digital Art', subCategories: ['Cyberpunk', 'Vaporwave', 'Concept Art', 'Matte Painting', 'Pixel Art', 'Vector Art'] },
      { id: 'traditional', label: 'Traditional', subCategories: ['Oil Painting', 'Watercolor', 'Sketch', 'Charcoal', 'Acrylic', 'Gouache'] },
      { id: 'styles', label: 'Art Styles', subCategories: ['Surrealism', 'Pop Art', 'Minimalist', 'Cubism', 'Impressionism', 'Realism'] },
      { id: 'subjects', label: 'Subjects', subCategories: ['Portrait', 'Landscape', 'Still Life', 'Abstract', 'Fantasy', 'Sci-Fi'] }
    ]
  },
  Logos: {
    title: "Logo Design Types",
    categories: [
      { id: 'style', label: 'Design Styles', subCategories: ['Minimalist', 'Vintage', 'Modern', 'Abstract', 'Geometric', 'Luxury'] },
      { id: 'type', label: 'Logo Types', subCategories: ['Mascot', 'Emblem', 'Lettermark', 'Wordmark', 'Combination', 'Pictorial'] },
      { id: 'industry', label: 'Industries', subCategories: ['Tech', 'Food', 'Fashion', 'Sports', 'Real Estate', 'Education'] }
    ]
  },
  Graphics: {
    title: "Graphic Assets",
    categories: [
      { id: 'assets', label: 'Digital Assets', subCategories: ['Icons', 'Textures', 'Patterns', 'UI Elements', 'Mockups', 'Brushes'] },
      { id: 'print', label: 'Media & Print', subCategories: ['Social Media', 'Posters', 'Flyers', 'Infographics', 'Presentations', 'Business Cards'] }
    ]
  },
  Productivity: {
    title: "Productivity Tools",
    categories: [
      { id: 'writing', label: 'Writing & Content', subCategories: ['Creative', 'Technical', 'Academic', 'Business', 'Copywriting', 'Scriptwriting'] },
      { id: 'tech', label: 'Technical & Data', subCategories: ['Coding', 'Analysis', 'Data Processing', 'Automation', 'Debugging'] },
      { id: 'general', label: 'General Tasks', subCategories: ['Planning', 'Research', 'Email', 'Summarization', 'Translation'] }
    ]
  },
  Marketing: {
    title: "Marketing Strategy",
    categories: [
      { id: 'digital', label: 'Digital Marketing', subCategories: ['SEO', 'Social Media', 'Ads', 'Strategy', 'Email Marketing', 'PPC'] },
      { id: 'content', label: 'Brand & Content', subCategories: ['Branding', 'Content Creation', 'Analytics', 'PR', 'Influencer Marketing'] }
    ]
  },
  Photography: {
    title: "Photography Genres",
    categories: [
      { id: 'genre', label: 'Main Genres', subCategories: ['Portrait', 'Landscape', 'Street', 'Macro', 'Wildlife', 'Fashion'] },
      { id: 'technical', label: 'Specialized', subCategories: ['Architecture', 'Food', 'Sports', 'Event', 'Product', 'Travel'] }
    ]
  },
  Games: {
    title: "Game Development",
    categories: [
      { id: 'design', label: 'Game Design', subCategories: ['Characters', 'Environments', 'Assets', 'UI', 'Level Design', 'Mechanics'] },
      { id: 'art', label: 'Game Art & Audio', subCategories: ['Storytelling', 'Concept Art', 'Textures', 'Sound Design', 'Animation'] }
    ]
  }
};

const navCategories = [
  { icon: Box, label: 'Models', hasMenu: true },
  { icon: Palette, label: 'Art', hasMenu: true },
  { icon: Grid, label: 'Logos', hasMenu: true },
  { icon: ImageIcon, label: 'Graphics', hasMenu: true },
  { icon: Zap, label: 'Productivity', hasMenu: true },
  { icon: Megaphone, label: 'Marketing', hasMenu: true },
  { icon: Camera, label: 'Photography', hasMenu: true },
  { icon: Gamepad2, label: 'Games', hasMenu: true },
];

export default function App() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isCategoriesVisible, setIsCategoriesVisible] = useState(false);
  const [activeNavLabel, setActiveNavLabel] = useState<string>('Models');
  const [selectedPrompt, setSelectedPrompt] = useState<any>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [activeMainCat, setActiveMainCat] = useState(mainCategories[0]);
  const profileRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#1d1e2c] border-b border-white/5">
        <div className="max-w-7xl mx-auto pl-4 pr-2 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="w-16 h-16 flex items-center justify-center">
                <img 
                  src="https://i.ibb.co/xq28Wfyt/Whats-App-Image-2026-02-23-at-8-57-30-AM.jpg" 
                  alt="Logo" 
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-sans font-extrabold text-2xl tracking-tight text-white">
                Prompt AI
              </span>
            </div>

            {/* Categories Toggle Button */}
            <button 
              onClick={() => setIsCategoriesVisible(!isCategoriesVisible)}
              className="flex items-center gap-2 px-4 py-2 hover:bg-white/5 rounded-xl transition-all group ml-2"
            >
              <Menu className={`w-5 h-5 transition-colors ${isCategoriesVisible ? 'text-blue-400' : 'text-gray-400 group-hover:text-white'}`} />
              <span className={`text-lg font-bold transition-colors ${isCategoriesVisible ? 'text-blue-400' : 'text-gray-300 group-hover:text-white'}`}>
                Categories
              </span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl relative group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
            </div>
            <input 
              type="text" 
              placeholder="Search prompts..." 
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-full py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all placeholder:text-gray-600"
            />
            <div className="absolute inset-y-0 right-3 flex items-center">
              <Send className="w-4 h-4 text-gray-500 hover:text-blue-400 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="relative" ref={notificationsRef}>
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2 hover:bg-white/5 rounded-full transition-colors relative group"
              >
                <Bell className={`w-5 h-5 transition-colors ${isNotificationsOpen ? 'text-blue-400' : 'text-gray-400 group-hover:text-white'}`} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#1d1e2c]"></span>
              </button>

              {/* Notifications Dropdown */}
              <AnimatePresence>
                {isNotificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-80 md:w-96 bg-[#1d1e2c] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-[60]"
                  >
                    <div className="p-4 border-b border-white/5 flex items-center justify-between">
                      <h3 className="text-sm font-bold text-white">Notifications</h3>
                      <button className="text-xs text-blue-400 hover:text-blue-300 font-semibold">Mark all as read</button>
                    </div>

                    <div className="max-h-[400px] overflow-y-auto">
                      {/* Empty State */}
                      <div className="p-12 flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                          <Bell className="w-8 h-8 text-gray-600" />
                        </div>
                        <h4 className="text-white font-bold mb-1">No notifications yet</h4>
                        <p className="text-gray-500 text-xs leading-relaxed">
                          When you get notifications, they'll show up here.
                        </p>
                      </div>
                    </div>

                    <div className="p-3 bg-black/20 border-t border-white/5 text-center">
                      <button className="text-xs text-gray-400 hover:text-white transition-colors font-medium">
                        View all notifications
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {!isLoggedIn ? (
              <button 
                onClick={() => {
                  setAuthMode('login');
                  setIsAuthModalOpen(true);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-sm font-semibold transition-all active:scale-95 ml-4"
              >
                Sign in
              </button>
            ) : (
              /* Profile Button */
              <div className="relative" ref={profileRef}>
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 hover:border-blue-500/50 transition-all active:scale-95 ml-2"
                >
                  <img 
                    src="https://i.ibb.co/LzNfC3h/rose.jpg" 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://picsum.photos/seed/user/100/100";
                    }}
                  />
                </button>

                {/* Profile Dropdown */}
                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-3 w-72 bg-[#121212] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-[60]"
                    >
                      {/* User Info */}
                      <div className="p-4 flex items-center gap-3 border-b border-white/5">
                        <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10">
                          <img src="https://i.ibb.co/LzNfC3h/rose.jpg" alt="Avatar" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-white truncate max-w-[180px]">mindroxai@gmail.com</span>
                          <span className="text-xs text-gray-500">manishkumar</span>
                        </div>
                      </div>

                      {/* Credits */}
                      <div className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-zinc-800 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                            <Coins className="w-4 h-4 text-gray-400 group-hover:text-blue-400" />
                          </div>
                          <span className="text-sm font-semibold text-gray-200">My Credits</span>
                        </div>
                        <span className="text-sm font-bold text-white">8</span>
                      </div>

                      <div className="h-[1px] bg-white/5 mx-4"></div>

                      {/* Menu Items */}
                      <div className="p-2">
                        {[
                          { icon: Settings, label: 'Account' },
                          { icon: Star, label: 'Plans' },
                          { icon: Bell, label: 'Notifications' },
                          { icon: User, label: 'Profile' },
                          { icon: Upload, label: 'Publish existing prompt' },
                        ].map((item) => (
                          <button 
                            key={item.label}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
                          >
                            <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                            <span className="text-sm font-medium">{item.label}</span>
                          </button>
                        ))}
                      </div>

                      <div className="h-[1px] bg-white/5 mx-4"></div>

                      {/* Logout */}
                      <div className="p-2">
                        <button 
                          onClick={() => {
                            setIsLoggedIn(false);
                            setIsProfileOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-400 hover:bg-red-500/10 transition-all group"
                        >
                          <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                          <span className="text-sm font-semibold">Log out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12">
        <div className="relative">
          {/* Categories Navigation */}
          <AnimatePresence>
            {isCategoriesVisible && (
            <motion.nav 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="w-full bg-[#1d1e2c]/30 border-b border-white/5 relative overflow-hidden mb-12"
            >
              <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-8 overflow-x-auto py-6 no-scrollbar">
                  {navCategories.map((cat, idx) => (
                    <motion.button
                      key={cat.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => {
                        if (cat.hasMenu) {
                          if (isMegaMenuOpen && activeNavLabel === cat.label) {
                            setIsMegaMenuOpen(false);
                          } else {
                            setActiveNavLabel(cat.label);
                            setActiveMainCat(megaMenuData[cat.label].categories[0]);
                            setIsMegaMenuOpen(true);
                          }
                        }
                      }}
                      className={`flex items-center gap-2 transition-colors whitespace-nowrap group ${
                        cat.hasMenu && isMegaMenuOpen && activeNavLabel === cat.label ? 'text-blue-400' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <cat.icon className={`w-4 h-4 group-hover:scale-110 transition-transform ${
                        cat.hasMenu && isMegaMenuOpen && activeNavLabel === cat.label ? 'scale-110' : ''
                      }`} />
                      <span className="text-sm font-medium">{cat.label}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>

          {/* Mega Menu */}
          <AnimatePresence>
            {isMegaMenuOpen && (
              <>
                {/* Backdrop */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsMegaMenuOpen(false)}
                  className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 top-40"
                />
                
                {/* Menu Container */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute left-0 right-0 top-full mt-2 z-50 bg-[#0a0b10] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex min-h-[500px]"
                >
                  {/* Sidebar */}
                  <div className="w-80 border-r border-white/5 bg-[#0f111a] p-4 overflow-y-auto">
                    <div className="flex items-center justify-between mb-6 px-3 py-2 bg-white/5 rounded-xl">
                      <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">{megaMenuData[activeNavLabel].title}</span>
                      <ArrowRight className="w-4 h-4 text-blue-400" />
                    </div>
                    <div className="space-y-1">
                      {megaMenuData[activeNavLabel].categories.map((cat) => (
                        <button
                          key={cat.id}
                          onMouseEnter={() => setActiveMainCat(cat)}
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
                            activeMainCat.id === cat.id 
                              ? 'bg-blue-600/20 text-blue-400 shadow-inner shadow-blue-400/10' 
                              : 'text-gray-400 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <span className="text-[13px] font-semibold tracking-wide">{cat.label}</span>
                          <ChevronRight className={`w-4 h-4 transition-all duration-300 ${
                            activeMainCat.id === cat.id ? 'translate-x-1 opacity-100' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                          }`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sub-categories Content */}
                  <div className="flex-1 p-10 bg-[#0d0e14] overflow-y-auto">
                    <div className="flex items-center justify-between mb-10">
                      <div className="space-y-1">
                        <h3 className="text-2xl font-display font-bold text-white tracking-tight">
                          All {activeMainCat.label}
                        </h3>
                        <p className="text-sm text-gray-500">Explore the best prompts for {activeMainCat.label.split(' ')[0]}</p>
                      </div>
                      <button 
                        onClick={() => setIsMegaMenuOpen(false)}
                        className="p-2.5 hover:bg-white/10 rounded-full transition-all hover:rotate-90 duration-300"
                      >
                        <X className="w-6 h-6 text-gray-400" />
                      </button>
                    </div>

                    <div className="grid grid-cols-4 gap-x-12 gap-y-4">
                      {activeMainCat.subCategories.map((sub, idx) => (
                        <motion.a
                          key={sub}
                          initial={{ opacity: 0, x: -5 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: (idx % 4) * 0.05 + Math.floor(idx / 4) * 0.01 }}
                          href="#"
                          className="text-[14px] text-gray-400 hover:text-blue-400 transition-all hover:translate-x-1 duration-200 py-1 flex items-center gap-2 group"
                        >
                          <span className="w-1 h-1 rounded-full bg-blue-500/0 group-hover:bg-blue-500 transition-all"></span>
                          {sub}
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Hero Section */}
        <section className="w-full bg-black">
          <div className="relative w-full h-[320px] md:h-[400px] overflow-hidden group shadow-2xl shadow-blue-500/10 flex items-center justify-center bg-[#050505]">
            {/* Background Image */}
            <img 
              src="https://i.ibb.co/ccn4kfMq/Whats-App-Image-2026-02-20-at-10-42-21-AM-resized.png" 
              alt="Community Hero" 
              className="w-full h-full object-contain block transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            
            {/* Subtle Overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-40 pointer-events-none"></div>
            
            {/* Decorative Elements */}
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-black bg-zinc-800 overflow-hidden shadow-lg">
                    <img src={`https://picsum.photos/seed/user${i}/48/48`} alt="" referrerPolicy="no-referrer" />
                  </div>
                ))}
                <div className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-black bg-blue-600 flex items-center justify-center text-[10px] md:text-xs font-bold shadow-lg">
                  +2k
                </div>
              </div>
              <div className="text-xs md:text-sm font-medium text-white/90 backdrop-blur-xl bg-black/40 px-4 py-2 md:px-6 md:py-2.5 rounded-full border border-white/10 shadow-xl">
                Join 2,400+ prompters today
              </div>
            </div>
          </div>
        </section>

        {/* Placeholder for Feed/Grid */}
        <section className="max-w-7xl mx-auto px-4 mt-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-display font-bold">Trending Prompts</h2>
            <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">View all</button>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {[
              { id: 1, ratio: 'aspect-[3/4]', title: 'Majestic Samoyed dog sitting in a pink studio with colorful confetti', model: 'Midjourney v6.1', likes: 124, views: '1.2k' },
              { id: 2, ratio: 'aspect-[4/5]', title: 'Mysterious knight on a black horse wearing silver chrome armor', model: 'Stable Diffusion XL', likes: 89, views: '842' },
              { id: 3, ratio: 'aspect-square', title: 'A single tree reflecting in calm water under a cloud with a golden diamond', model: 'DALL-E 3', likes: 256, views: '3.1k' },
              { id: 4, ratio: 'aspect-[2/3]', title: 'Woman wearing an intricate black lace mask holding a finger to her lips', model: 'FLUX.1 Pro', likes: 412, views: '5.4k' },
              { id: 5, ratio: 'aspect-[16/9]', title: 'Lone figure standing on a small iceberg in the middle of a vast ocean', model: 'Leonardo.ai', likes: 167, views: '2.2k' },
              { id: 6, ratio: 'aspect-[4/3]', title: 'Close-up of golden beads and luxury jewelry with soft lighting', model: 'Ideogram 2.0', likes: 94, views: '1.1k' },
              { id: 7, ratio: 'aspect-[3/2]', title: 'Cinematic wide shot of a futuristic city at sunset', model: 'Midjourney v6.1', likes: 312, views: '4.5k' },
              { id: 8, ratio: 'aspect-[9/16]', title: 'Cyberpunk character portrait with neon highlights', model: 'Stable Diffusion 3', likes: 523, views: '6.7k' },
            ].map((item) => (
              <motion.div 
                key={item.id}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedPrompt(item)}
                className="break-inside-avoid bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden group cursor-pointer mb-6 relative"
              >
                <div className={`w-full overflow-hidden ${item.ratio} relative`}>
                  <img 
                    src={`https://picsum.photos/seed/prompt-${item.id}/800/1200`} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Hover Overlay - Redesigned based on reference */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-4">
                    {/* Top Buttons */}
                    <div className="flex justify-between items-start">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          // Mock download
                          window.open(`https://picsum.photos/seed/prompt-${item.id}/800/1200`, '_blank');
                        }}
                        className="p-2.5 bg-black/60 backdrop-blur-md rounded-full hover:bg-black/80 transition-colors border border-white/10"
                      >
                        <Download className="w-4 h-4 text-white" />
                      </button>
                      <button 
                        onClick={(e) => e.stopPropagation()}
                        className="p-2.5 bg-black/60 backdrop-blur-md rounded-full hover:bg-black/80 transition-colors border border-white/10"
                      >
                        <Heart className="w-4 h-4 text-white" />
                      </button>
                    </div>

                    {/* Content Area */}
                    <div className="space-y-4">
                      <h3 className="text-sm font-medium text-white line-clamp-2 leading-relaxed drop-shadow-lg text-center px-2">
                        {item.title}
                      </h3>
                      
                      {/* Bottom Stats & Model */}
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1.5 text-white">
                            <Heart className="w-3.5 h-3.5" />
                            <span className="text-xs font-bold">{item.likes}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-white">
                            <Eye className="w-3.5 h-3.5" />
                            <span className="text-xs font-bold">{item.views}</span>
                          </div>
                        </div>
                        
                        <div className="px-2.5 py-1 bg-white/20 backdrop-blur-md border border-white/20 rounded-lg">
                          <span className="text-[10px] font-black text-white uppercase tracking-widest">{item.model.split(' ')[0]}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

        {/* Prompt Detail Modal */}
        <AnimatePresence>
          {selectedPrompt && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center">
              {/* Background Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPrompt(null)}
                className="absolute inset-0 bg-black/95 backdrop-blur-md"
              />
              
              {/* Close Button - Fixed to viewport */}
              <button 
                onClick={() => setSelectedPrompt(null)}
                className="fixed top-6 right-6 lg:top-10 lg:right-10 z-[120] p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all text-white border border-white/10 backdrop-blur-xl group"
              >
                <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
              </button>

              {/* Scrollable Container */}
              <div className="absolute inset-0 overflow-y-auto custom-scrollbar py-10 px-4 md:px-8">
                <div className="min-h-full flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="bg-[#0a0b10] w-full max-w-7xl rounded-[32px] overflow-hidden flex flex-col lg:flex-row relative border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
                  >
                    {/* Left Side: Image Display */}
                    <div className="flex-1 bg-black flex flex-col items-center border-r border-white/5">
                      <div className="relative w-full flex items-center justify-center p-6 lg:p-12">
                        <img 
                          src={`https://picsum.photos/seed/prompt-${selectedPrompt.id}/1200/1600`} 
                          alt={selectedPrompt.title}
                          className="max-w-full h-auto rounded-2xl shadow-2xl"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      
                      {/* Image Actions Bar */}
                      <div className="w-full px-8 py-6 bg-black flex items-center justify-between">
                        <div className="flex items-center gap-6">
                          <button className="text-gray-400 hover:text-white transition-colors">
                            <Download className="w-5 h-5" />
                          </button>
                          <button className="text-gray-400 hover:text-white transition-colors">
                            <Share2 className="w-5 h-5" />
                          </button>
                          <button className="text-gray-400 hover:text-white transition-colors">
                            <Maximize2 className="w-5 h-5" />
                          </button>
                        </div>
                        <button className="flex items-center gap-2 px-6 py-2.5 bg-zinc-900 hover:bg-zinc-800 rounded-xl transition-all text-white font-bold text-sm border border-white/10">
                          <Zap className="w-4 h-4 text-yellow-500" />
                          Try this prompt
                        </button>
                      </div>
                    </div>

                    {/* Right Side: Details Panel */}
                    <div className="w-full lg:w-[480px] bg-black p-10">
                      {/* Header Stats & Favorite */}
                      <div className="flex items-center justify-between mb-12">
                        <div className="flex items-center gap-6">
                          <div className="flex items-center gap-2 text-gray-400">
                            <Eye className="w-4 h-4" />
                            <span className="text-sm font-medium">{selectedPrompt.views} views</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-400">
                            <Heart className="w-4 h-4" />
                            <span className="text-sm font-medium">{selectedPrompt.likes} favorites</span>
                          </div>
                        </div>
                        <button className="flex items-center gap-2 px-6 py-2.5 bg-zinc-900 hover:bg-zinc-800 rounded-xl text-sm font-bold text-white transition-all border border-white/10">
                          <Heart className="w-4 h-4" />
                          Favorite
                        </button>
                      </div>

                      {/* Model Used */}
                      <div className="mb-12">
                        <h5 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4">Model Used</h5>
                        <div className="flex items-center gap-3">
                          <Box className="w-5 h-5 text-gray-400" />
                          <div className="flex items-center gap-2">
                            <span className="text-white font-bold text-sm">FLUX</span>
                            <span className="text-gray-500 text-sm">flux-1.1-pro-ultra</span>
                          </div>
                        </div>
                      </div>

                      {/* Generation Parameters */}
                      <div className="mb-12">
                        <h5 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4">Generation Parameters</h5>
                        <div className="flex flex-wrap gap-2">
                          <div className="flex items-center gap-2 px-3 py-2 bg-zinc-900 rounded-lg border border-white/5 text-xs text-gray-300">
                            <ImageIcon className="w-3.5 h-3.5" />
                            Image
                          </div>
                          <div className="flex items-center gap-2 px-3 py-2 bg-zinc-900 rounded-lg border border-white/5 text-xs text-gray-300">
                            <Maximize2 className="w-3.5 h-3.5" />
                            1536x2752
                          </div>
                          <div className="flex items-center gap-2 px-3 py-2 bg-zinc-900 rounded-lg border border-white/5 text-xs text-gray-300">
                            <Star className="w-3.5 h-3.5" />
                            302396
                          </div>
                          <div className="flex items-center gap-2 px-3 py-2 bg-zinc-900 rounded-lg border border-white/5 text-xs text-gray-300">
                            <ImageIcon className="w-3.5 h-3.5" />
                            jpg
                          </div>
                        </div>
                      </div>

                      {/* Prompt Section */}
                      <div className="mb-12">
                        <div className="flex items-center justify-between mb-4">
                          <h5 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Prompt</h5>
                          <div className="flex gap-2">
                            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-gray-300 rounded-xl text-xs font-bold transition-all border border-white/10">
                              <Zap className="w-3.5 h-3.5 text-yellow-500" />
                              Try this prompt
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-gray-300 rounded-xl text-xs font-bold transition-all border border-white/10">
                              <Copy className="w-3.5 h-3.5" />
                              Copy
                            </button>
                          </div>
                        </div>
                        <div className="p-6 bg-black rounded-2xl border border-white/10 text-white text-sm leading-relaxed font-sans shadow-inner">
                          {selectedPrompt.title}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>

      {/* Footer */}
      <footer className="bg-black border-t border-white/5 pt-20 pb-10 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
            {/* Categories Column */}
            <div>
              <h3 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">Categories</h3>
              <ul className="space-y-3">
                {['Best AI prompts', 'Art & Illustration prompts', 'Logo & Icon prompts', 'Graphic & Design prompts', 'Productivity & Writing prompts', 'Marketing & Business prompts', 'Photography prompts', 'Games & 3D prompts', 'Sitemap'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Models Column */}
            <div>
              <h3 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">Models</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {[
                  'Midjourney prompts', 'Stable Diffusion prompts', 'DALL·E 3 prompts', 'Leonardo.ai prompts',
                  'FLUX.1 prompts', 'Ideogram prompts', 'Grok-2 prompts', 'Imagen 3 prompts',
                  'Playground AI prompts', 'Adobe Firefly prompts', 'Recraft prompts', 'SeaArt prompts',
                  'ChatGPT Image prompts', 'Gemini Image prompts', 'KLING Image prompts', 'Hailuo Image prompts',
                  'Google Imagen prompts', 'Stable Diffusion XL prompts', 'DeepSeek prompts', 'ChatGPT prompts'
                ].map((item) => (
                  <a key={item} href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{item}</a>
                ))}
              </div>
            </div>

            {/* Links Column */}
            <div>
              <h3 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">Links</h3>
              <ul className="space-y-3">
                {['FAQ', 'Contact', 'Changelog', 'Blog', 'Privacy', 'Terms', 'Leaderboard', 'Affiliates'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-gray-500 text-sm">
              © PromptBase 2025
            </div>
            
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                <Music className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                <Gamepad2 className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
      {/* Auth Modal */}
      <AnimatePresence>
        {isAuthModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-black border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
            >
              <button 
                onClick={() => setIsAuthModalOpen(false)}
                className="absolute top-4 right-4 p-2 hover:bg-white/5 rounded-full transition-colors text-gray-500 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6">
                <div className="text-left mb-6">
                  <h2 className="text-4xl font-bold text-white mb-2 tracking-tight">
                    {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
                  </h2>
                  <p className="text-gray-400 text-base">
                    {authMode === 'login' ? 'Login to continue your masterpieces.' : 'Start your creative journey today.'}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Email Input */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider ml-1">
                      Email Address
                    </label>
                    <input 
                      type="email" 
                      placeholder="name@example.com" 
                      className="w-full bg-[#1a1b23] border border-white/5 rounded-2xl py-4 px-5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all placeholder:text-gray-600"
                    />
                  </div>

                  {/* Password Input */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider ml-1">
                      Password
                    </label>
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      className="w-full bg-[#1a1b23] border border-white/5 rounded-2xl py-4 px-5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all placeholder:text-gray-600"
                    />
                  </div>

                  <button 
                    onClick={() => {
                      setIsLoggedIn(true);
                      setIsAuthModalOpen(false);
                    }}
                    className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white py-4 rounded-2xl font-bold transition-all active:scale-[0.98] mt-4 shadow-lg shadow-indigo-500/20 text-lg"
                  >
                    {authMode === 'login' ? 'Continue' : 'Create Account'}
                  </button>

                  <div className="flex items-center gap-4 my-6">
                    <div className="h-[1px] flex-1 bg-white/5"></div>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">or continue with</span>
                    <div className="h-[1px] flex-1 bg-white/5"></div>
                  </div>

                  {/* Google Login */}
                  <button 
                    onClick={() => {
                      setIsLoggedIn(true);
                      setIsAuthModalOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-3 bg-[#1a1b23] border border-white/5 text-white py-4 rounded-2xl font-bold hover:bg-white/5 transition-all active:scale-[0.98]"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115Z" />
                      <path fill="#FBBC05" d="M16.04 18.013c-1.09.303-2.25.478-3.44.478-4.273 0-7.838-3.126-8.476-7.225L1.24 14.38C3.198 18.331 7.27 21 12 21c3.055 0 5.827-1.145 7.955-3.04l-3.915-3.115Z" />
                      <path fill="#4285F4" d="M19.955 17.96c3.055-1.895 5.127-5.145 5.127-8.96 0-.682-.068-1.364-.182-2.045H12v4.09h7.727c-.34 1.773-1.364 3.273-2.864 4.273l3.092 4.642Z" />
                      <path fill="#34A853" d="M1.24 6.65L5.266 9.765C5.904 5.666 9.469 2.54 13.742 2.54c1.19 0 2.35.175 3.44.478l3.915-3.115C18.973.175 16.2.068 13.742.068c-4.73 0-8.802 2.669-10.76 6.62l4.026 3.115Z" />
                    </svg>
                    Google
                  </button>

                  <p className="text-center text-sm text-gray-400 mt-6">
                    {authMode === 'login' ? "Don't have an account?" : "Already have an account?"}
                    <button 
                      onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                      className="ml-2 text-blue-500 font-bold hover:text-blue-400 transition-colors"
                    >
                      {authMode === 'login' ? 'Join now' : 'Sign in'}
                    </button>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
