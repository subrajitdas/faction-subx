import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Award, 
  BookOpen, 
  Users, 
  Star, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Youtube, 
  ArrowRight, 
  CheckCircle,
  Menu,
  X,
  GraduationCap,
  ChevronLeft,
  Send
} from 'lucide-react';

const FactionLandingPage = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false); // State to handle video thumbnail interaction

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleScholarshipSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const faculty = [
    {
      name: "Dr. Niladri Deb",
      role: "Head of Biology",
      qual: "Renowned Biology Educator",
      desc: "Guiding students toward conceptual clarity and NEET excellence with a unique teaching methodology that simplifies complex biological systems.",
      image: "https://iili.io/fvqiVln.png", 
      isInstagram: false 
    },
    {
      name: "Er. Soumyadeep Nandi",
      role: "Head of Physics",
      qual: "IIT Kharagpur Alumnus",
      desc: "An IITian passionate about education reform. He turns abstract physics problems into visualizing reality, helping students crack JEE Advanced.",
      image: "https://iili.io/fvBBU11.png",
      isInstagram: false
    }
  ];

  const testimonials = [
    {
      name: "Purba Ghosh",
      role: "NEET Aspirant",
      text: "Highly specialised classes with smartboards. The visual learning approach helped me understand difficult topics easily. Best institute in Agartala!",
      rating: 5
    },
    {
      name: "Anirban Roy",
      role: "JEE Student",
      text: "Soumyadeep Sir's physics classes changed my perspective. He doesn't just teach formulas; he teaches how to think like an engineer.",
      rating: 5
    },
    {
      name: "Sneha Das",
      role: "Class 12 Student",
      text: "The doubt clearing sessions and the library facility are amazing. The teachers are always available to help us.",
      rating: 5
    }
  ];

  const achievements = [
    { title: "NEET Selections", count: "50+", icon: <GraduationCap className="w-8 h-8 text-yellow-400" /> },
    { title: "JEE Mains Qualifiers", count: "30+", icon: <Award className="w-8 h-8 text-yellow-400" /> },
    { title: "Years of Trust", count: "8+", icon: <Users className="w-8 h-8 text-yellow-400" /> },
    { title: "Scholarships Given", count: "100%", icon: <Star className="w-8 h-8 text-yellow-400" /> }
  ];

  const instagramFeed = [
    { id: 1, type: 'image', caption: "Celebrating our NEET 2025 Toppers! 🏆 #FactionSuccess", likes: "245", src: "https://iili.io/fvBes9I.png" },
    { id: 2, type: 'image', caption: "Classroom vibes: Physics made fun with 3D visualizations ⚛️", likes: "189", src: "https://iili.io/fvB4Grg.png" },
    { id: 3, type: 'image', caption: "Sunday Mock Test in full swing! 📝 #ExamReady", likes: "156", src: "https://placehold.co/300x300/000/FACC15?text=Mock+Test" },
    { id: 4, type: 'image', caption: "Scholarship Test Registration Open Now! Link in bio.", likes: "302", src: "https://placehold.co/300x300/333/FFF?text=Scholarship" },
  ];

  return (
    <div className="font-sans text-gray-900 bg-white overflow-x-hidden relative">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || currentPage === 'scholarship' ? 'bg-black/95 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('home')}>
            {/* Logo updated with user provided image */}
            <img 
              src="https://iili.io/fvqeh0l.png" 
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = "https://freeimage.host/i/fvqeh0l"; 
              }}
              alt="Faction Logo" 
              className="w-12 h-12 object-contain" 
            />
            <span className={`text-2xl font-bold tracking-tighter text-white`}>
              FACTION <span className="text-yellow-400">INSTITUTE</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => navigateTo('home')} className="text-white hover:text-yellow-400 transition-colors font-medium">Home</button>
            {currentPage === 'home' && (
              <>
                <a href="#about" className="text-white hover:text-yellow-400 transition-colors font-medium">Mentors</a>
                <a href="#courses" className="text-white hover:text-yellow-400 transition-colors font-medium">Courses</a>
                <a href="#results" className="text-white hover:text-yellow-400 transition-colors font-medium">Results</a>
                <a href="#reviews" className="text-white hover:text-yellow-400 transition-colors font-medium">Reviews</a>
              </>
            )}
            <button 
              onClick={() => navigateTo('scholarship')}
              className={`${currentPage === 'scholarship' ? 'bg-white text-black' : 'bg-yellow-400 text-black'} hover:bg-yellow-500 px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105`}
            >
              {currentPage === 'scholarship' ? 'Apply Now' : 'Scholarship Test'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black absolute top-full left-0 w-full p-6 flex flex-col space-y-4 shadow-xl border-t border-gray-800">
            <button className="text-white text-left hover:text-yellow-400" onClick={() => navigateTo('home')}>Home</button>
            <button className="text-white text-left hover:text-yellow-400" onClick={() => navigateTo('scholarship')}>Scholarship Test</button>
            <button className="bg-yellow-400 text-black px-6 py-2 rounded-full font-bold w-full" onClick={() => navigateTo('scholarship')}>Join Now</button>
          </div>
        )}
      </nav>

      {/* --------------------- PAGE CONTENT SWITCH --------------------- */}

      {currentPage === 'scholarship' ? (
        /* ================= SCHOLARSHIP PAGE ================= */
        <div className="pt-24 min-h-screen bg-gray-50 pb-20 relative overflow-hidden">
          {/* Background Glows for Scholarship Page */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
            <div className="absolute top-20 right-0 w-96 h-96 bg-yellow-400/20 rounded-full blur-[120px] translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-500/10 rounded-full blur-[100px] -translate-x-1/3"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            
            {/* Header */}
            <div className="mb-8">
              <button onClick={() => navigateTo('home')} className="flex items-center text-gray-500 hover:text-black mb-4 transition-colors">
                <ChevronLeft size={20} /> Back to Home
              </button>
              <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-4">
                Faction Scholarship <span className="text-yellow-500">Admission Test</span>
              </h1>
              <p className="text-gray-600 text-lg max-w-2xl">
                Watch the video below to understand the application process, then fill out the form to book your slot.
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-12">
              {/* Left Column: Video */}
              <div className="lg:w-1/2">
                <div className="bg-black rounded-2xl overflow-hidden shadow-2xl border-4 border-yellow-400/20 aspect-video relative">
                   {/* ScreenPal Embed */}
                   <iframe 
                      src="https://go.screenpal.com/player/cOVX2jnrxq2" 
                      width="100%" 
                      height="100%" 
                      frameBorder="0" 
                      scrolling="no" 
                      allowFullScreen={true}
                      className="absolute inset-0 w-full h-full"
                      title="Scholarship Instructions"
                    ></iframe>
                </div>
                <div className="mt-6 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                  <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
                    <CheckCircle className="text-green-500" /> Instructions
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>1. Watch the video completely to understand the syllabus.</li>
                    <li>2. Fill the registration form on the right.</li>
                    <li>3. You will receive a confirmation call/message.</li>
                    <li>4. Visit the center with your documents for verification.</li>
                  </ul>
                </div>
              </div>

              {/* Right Column: Form */}
              <div className="lg:w-1/2">
                <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 relative">
                  {!formSubmitted ? (
                    <form onSubmit={handleScholarshipSubmit}>
                      <div className="mb-6 text-center">
                        <h3 className="text-2xl font-bold mb-2">Register Now</h3>
                        <p className="text-sm text-gray-500">Secure your chance for up to 100% scholarship</p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                          <input required type="text" className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-yellow-500 transition-colors" placeholder="Enter your full name" />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Class/Grade</label>
                            <select className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-yellow-500">
                              <option>Class 8</option>
                              <option>Class 9</option>
                              <option>Class 10</option>
                              <option>Class 11 (Science)</option>
                              <option>Class 12 (Science)</option>
                              <option>Repeater (NEET/JEE)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Target Exam</label>
                            <select className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-yellow-500">
                              <option>NEET</option>
                              <option>JEE</option>
                              <option>Foundation</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number</label>
                          <input required type="tel" className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-yellow-500 transition-colors" placeholder="+91 XXXXX XXXXX" />
                        </div>

                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">School Name</label>
                          <input required type="text" className="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-yellow-500 transition-colors" placeholder="Current School Name" />
                        </div>
                      </div>

                      <button type="submit" className="w-full bg-black text-white font-bold py-4 rounded-lg mt-8 hover:bg-yellow-400 hover:text-black transition-all flex items-center justify-center gap-2">
                        Submit Registration <ArrowRight size={18} />
                      </button>
                    </form>
                  ) : (
                    <div className="text-center py-10">
                      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-green-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">Registration Successful!</h3>
                      <p className="text-gray-600 mb-8">
                        Thank you for registering. To finalize your slot and get your admit card, please contact our admission office immediately.
                      </p>
                      
                      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
                        <p className="font-bold text-lg mb-2">Contact Admission Office</p>
                        <a href="tel:+916909986306" className="flex items-center justify-center gap-2 text-2xl font-bold text-black hover:text-yellow-600">
                          <Phone className="fill-black" /> +91 69099 86306
                        </a>
                      </div>
                      
                      <button onClick={() => setFormSubmitted(false)} className="text-sm text-gray-500 underline">Register another student</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ================= HOME PAGE ================= */
        <>
          {/* Hero Section */}
          <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-black">
            {/* Abstract Background Elements - Enhanced */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-yellow-500/20 rounded-full blur-[150px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-yellow-600/20 rounded-full blur-[150px]"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] bg-yellow-400/5 rounded-full blur-[200px]"></div>
            </div>
            
            <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 text-center md:text-left mb-12 md:mb-0">
                <div className="inline-block px-4 py-1 mb-6 border border-yellow-400 rounded-full">
                  <span className="text-yellow-400 font-semibold tracking-wider text-sm uppercase">Admissions Open 2026-27</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
                  Turn Your <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">Dreams</span> Into
                  <span className="text-white"> Ranks</span>
                </h1>
                <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
                  Agartala's premier institute for NEET, JEE & Boards. 
                  Learn from IITians and Doctors who have been there and done that.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all transform hover:translate-y-[-2px] shadow-lg shadow-yellow-400/20">
                    Start Learning <ArrowRight className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => navigateTo('scholarship')}
                    className="border border-white hover:border-yellow-400 hover:text-yellow-400 text-white px-8 py-4 rounded-full font-bold text-lg transition-all"
                  >
                    Scholarship Test
                  </button>
                </div>
              </div>
              
              <div className="md:w-1/2 flex justify-center relative">
                 {/* Main Hero Visual - ScreenPal Video Embed (Updated) */}
                <div className="relative w-full max-w-xs md:max-w-sm aspect-[9/16] rounded-3xl overflow-hidden border-4 border-yellow-400/20 shadow-2xl bg-black">
                  <iframe 
                    src="https://go.screenpal.com/player/cOVX2unrxY6" 
                    width="100%" 
                    height="100%" 
                    style={{border: 'none', overflow: 'hidden'}} 
                    scrolling="no" 
                    frameBorder="0" 
                    allowFullScreen={true} 
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    className="w-full h-full object-cover"
                  ></iframe>
                  
                  {/* Floating Badge (Updated Position) */}
                  <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-xl z-20 animate-bounce delay-1000 hidden md:block">
                    <div className="flex items-center gap-3">
                      <div className="bg-green-100 p-2 rounded-full">
                        <CheckCircle className="text-green-600 w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-semibold uppercase">Result 2025</p>
                        <p className="text-gray-900 font-bold">100% Scholarship</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="bg-zinc-900 py-12 border-b border-gray-800 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
               <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-yellow-400/10 rounded-full blur-[80px]"></div>
            </div>
            <div className="container mx-auto px-6 relative z-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {achievements.map((item, index) => (
                  <div key={index} className="text-center group">
                    <div className="bg-zinc-800 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-400 group-hover:text-black transition-colors duration-300">
                      {React.cloneElement(item.icon, { className: "w-8 h-8 group-hover:text-black transition-colors" })}
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-1">{item.count}</h3>
                    <p className="text-gray-400 text-sm uppercase tracking-wider">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* About / Faculty Section */}
          <section id="about" className="py-20 bg-white relative overflow-hidden">
             {/* Faculty Glows */}
             <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-200/40 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
             <div className="absolute bottom-0 left-0 w-72 h-72 bg-yellow-300/30 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
             
            <div className="container mx-auto px-6 relative z-10">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-black mb-4">Meet Your <span className="text-yellow-500">Mentors</span></h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  We believe that great teachers create great students. Learn from the best minds in the field.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                {faculty.map((member, idx) => (
                  <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow group">
                    <div className="flex flex-col md:flex-row h-full">
                      <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                        <div className="absolute inset-0 bg-yellow-400 opacity-0 group-hover:opacity-20 transition-opacity z-10 pointer-events-none"></div>
                        {/* Conditional Rendering for Instagram vs Standard Image */}
                        {member.isInstagram ? (
                          <iframe 
                            src={member.image} 
                            className="w-full h-full object-cover" 
                            frameBorder="0" 
                            scrolling="no" 
                            allowtransparency="true" 
                            title={member.name}
                          ></iframe>
                        ) : (
                          <img src={member.image} alt={member.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                        )}
                      </div>
                      <div className="p-8 md:w-3/5 flex flex-col justify-center">
                        <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-bold mb-3 w-fit">
                          {member.role}
                        </span>
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">{member.name}</h3>
                        <p className="text-yellow-600 font-medium text-sm mb-4">{member.qual}</p>
                        <p className="text-gray-600 leading-relaxed text-sm">
                          {member.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Highlighting Main Video Section */}
          <section className="py-20 bg-zinc-900 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-1/2 h-full bg-yellow-400 opacity-5 skew-x-12 z-0"></div>
             {/* Extra Glow for video section */}
             <div className="absolute bottom-0 left-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-[150px] pointer-events-none z-0"></div>

             <div className="container mx-auto px-6 relative z-10">
               <div className="flex flex-col lg:flex-row items-center gap-12">
                 <div className="lg:w-1/2">
                   <h2 className="text-4xl font-bold text-white mb-6">Experience <span className="text-yellow-400">Faction Learning</span></h2>
                   <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                     Join a community where curiosity meets discipline. Our classrooms are equipped with modern smartboards, and our teaching methodology focuses on 3D visualization of concepts.
                   </p>
                   <ul className="space-y-4 mb-8">
                     {[
                       "Concept-based learning over rote memorization", 
                       "Regular Test Series & Performance Analysis", 
                       "One-on-one doubt clearing sessions", 
                       "AC Classrooms & Smart Library"
                     ].map((item, i) => (
                       <li key={i} className="flex items-center text-white">
                         <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center mr-3 text-black">
                           <CheckCircle size={14} />
                         </div>
                         {item}
                       </li>
                     ))}
                   </ul>
                   <button className="bg-transparent border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-3 rounded-full font-bold transition-all">
                     Visit Our Channel
                   </button>
                 </div>
                 
                 <div className="lg:w-1/2 w-full">
                   <div 
                    className="rounded-2xl overflow-hidden shadow-2xl border-4 border-yellow-400/20 relative aspect-video bg-black group cursor-pointer"
                    onClick={() => setIsVideoPlaying(true)}
                   >
                     {!isVideoPlaying ? (
                       <div className="relative w-full h-full">
                         <img 
                           src="https://img.youtube.com/vi/OObL4wZSuFA/maxresdefault.jpg" 
                           alt="Video Thumbnail" 
                           className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                         />
                         <div className="absolute inset-0 flex items-center justify-center">
                           <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center pl-2 shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                             <Play className="w-10 h-10 text-black fill-black" />
                           </div>
                         </div>
                       </div>
                     ) : (
                       <iframe 
                         className="w-full h-full"
                         src="https://www.youtube.com/embed/OObL4wZSuFA?autoplay=1&si=pVdCYxH7dXcsEndA" 
                         title="Faction Institute Video" 
                         frameBorder="0" 
                         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                         allowFullScreen
                       ></iframe>
                     )}
                   </div>
                 </div>
               </div>
             </div>
          </section>

          {/* Winning Moments / Hall of Fame */}
          <section id="results" className="py-20 bg-gray-50 relative overflow-hidden">
            {/* Results Glow */}
            <div className="absolute top-1/3 right-0 w-[30rem] h-[30rem] bg-yellow-300/20 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-black">Winning <span className="text-yellow-500">Moments</span></h2>
                <p className="text-gray-600 mt-2">Celebrating the hard work and success of our champions</p>
              </div>

              {/* Featured Toppers Image */}
              <div className="mb-12 max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-yellow-400/20">
                <img 
                  src="https://iili.io/fvBSqVn.png" 
                  alt="Faction Institute Toppers" 
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                 {/* Mocking Student Results */}
                 {[1, 2, 3, 4].map((i) => (
                   <div key={i} className="bg-white p-2 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2">
                     <div className="bg-gray-200 rounded-xl h-48 w-full overflow-hidden relative">
                       <img src={`https://placehold.co/300x300/e5e7eb/000?text=Student+${i}`} alt="Student" className="w-full h-full object-cover" />
                       <div className="absolute top-2 right-2 bg-yellow-400 text-xs font-bold px-2 py-1 rounded text-black">
                         AIR {100 + i * 53}
                       </div>
                     </div>
                     <div className="p-4 text-center">
                       <h4 className="font-bold text-lg text-gray-800">Student Name</h4>
                       <p className="text-sm text-gray-500">NEET 2025 Qualified</p>
                       <p className="text-xs text-yellow-600 font-semibold mt-1">MBBS Selected</p>
                     </div>
                   </div>
                 ))}
              </div>
              
              <div className="mt-12 text-center">
                 <div className="inline-flex items-center bg-black text-white px-6 py-3 rounded-lg shadow-lg">
                    <span className="text-yellow-400 font-bold mr-2">New!</span> 
                    Faction Scholarship Test Registration is live. 
                    <button onClick={() => navigateTo('scholarship')} className="ml-2 underline hover:text-yellow-400 text-yellow-200">Apply Here</button>
                 </div>
              </div>
            </div>
          </section>

          {/* Instagram Feed Section */}
          <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <h2 className="text-3xl font-bold text-black flex items-center gap-2">
                    <Instagram className="text-pink-600" /> Life at Faction
                  </h2>
                  <p className="text-gray-500">Follow us @faction_edu</p>
                </div>
                <button className="hidden md:block text-sm font-bold border-b-2 border-black pb-1 hover:text-yellow-500 hover:border-yellow-500 transition-colors">
                  View All Posts
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {instagramFeed.map((post) => (
                  <div key={post.id} className="group relative overflow-hidden rounded-xl aspect-square bg-gray-100 cursor-pointer">
                    <img src={post.src} alt="Insta Post" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-white text-center p-4">
                        <p className="text-sm font-medium line-clamp-3 mb-3">{post.caption}</p>
                        <div className="flex items-center justify-center gap-2 text-yellow-400">
                          <span className="text-xs font-bold">❤️ {post.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Reviews/Testimonials */}
          <section id="reviews" className="py-20 bg-zinc-900 text-white">
            <div className="container mx-auto px-6">
              <h2 className="text-4xl font-bold text-center mb-16">Student <span className="text-yellow-400">Stories</span></h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                {testimonials.map((review, index) => (
                  <div key={index} className="bg-zinc-800 p-8 rounded-2xl relative border border-zinc-700 hover:border-yellow-400 transition-colors">
                    <div className="absolute -top-4 left-8 text-yellow-400 text-6xl opacity-30">"</div>
                    <div className="flex text-yellow-400 mb-4">
                      {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                    </div>
                    <p className="text-gray-300 italic mb-6 leading-relaxed">
                      {review.text}
                    </p>
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold">
                         {review.name[0]}
                       </div>
                       <div>
                         <h4 className="font-bold text-white">{review.name}</h4>
                         <p className="text-xs text-gray-400">{review.role}</p>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Footer - Always Visible */}
      <footer className="bg-black text-white pt-16 pb-8 border-t border-zinc-800 relative overflow-hidden">
        {/* Footer Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-yellow-400/5 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <img 
                  src="https://iili.io/fvqeh0l.png" 
                  alt="Faction Logo" 
                  className="w-10 h-10 object-contain" 
                />
                <span className="text-xl font-bold">FACTION</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Empowering students in Tripura with quality education for NEET, JEE, and Board exams.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all"><Youtube size={18} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 text-yellow-400">Quick Links</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><button onClick={() => navigateTo('home')} className="hover:text-white transition-colors">Home</button></li>
                <li><a href="#about" className="hover:text-white transition-colors">Faculty Team</a></li>
                <li><a href="#results" className="hover:text-white transition-colors">Results</a></li>
                <li><button onClick={() => navigateTo('scholarship')} className="hover:text-white transition-colors">Scholarship Test</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 text-yellow-400">Courses</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Class 8-10 Foundation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">NEET (Medical)</a></li>
                <li><a href="#" className="hover:text-white transition-colors">JEE (Engineering)</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Crash Courses</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 text-yellow-400">Contact Us</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="text-yellow-400 shrink-0" size={18} />
                  <span>Ramnagar Road No. 2, T.G. Road, Opposite City Medicos, Agartala, Tripura</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-yellow-400 shrink-0" size={18} />
                  <span>+91 69099 86306</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-zinc-800 pt-8 text-center text-gray-600 text-sm">
            <p>&copy; {new Date().getFullYear()} Faction Institute Agartala. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FactionLandingPage;