import ceoImage from "../assets/ceo.jpeg";
const CEOSection = () => {
  return (
    <section id="ceo" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Main CEO Card */}
          <div className="glass rounded-3xl p-8 md:p-12 green-glow relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-200 to-green-300 
                          rounded-full opacity-10 blur-3xl -z-0"></div>
            
            <div className="relative z-10">
              <div className="grid md:grid-cols-3 gap-8 items-center">
                {/* CEO Image */}
                <div className="md:col-span-1 flex justify-center">
                  <div className="relative">
                    {/* Outer glow ring */}
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-green-600 
                                  rounded-full blur-2xl opacity-30 animate-pulse"></div>
                    
                    {/* Image container */}
                    <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden 
                                  border-4 border-white shadow-2xl">
                      <img 
                       src={ceoImage} 
                        alt="AJITH - Chief Executive Officer" 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback to gradient if image fails to load
                          e.target.style.display = 'none';
                          e.target.nextElementSibling.style.display = 'flex';
                        }}
                      />
                      {/* Fallback gradient (hidden by default) */}
                      <div className="w-full h-full bg-gradient-to-br from-emerald-500 to-green-700 
                                    flex items-center justify-center absolute inset-0" style={{ display: 'none' }}>
                        <div className="text-white text-6xl md:text-7xl font-bold">A</div>
                      </div>
                    </div>
                    
                    {/* Decorative elements */}
                    <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-emerald-600 rounded-full 
                                  flex items-center justify-center shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* CEO Info */}
                <div className="md:col-span-2 text-center md:text-left">
                  <div className="mb-2">
                    <span className="inline-block px-4 py-1 bg-emerald-100 text-emerald-700 
                                   rounded-full text-sm font-semibold mb-4">
                      Leadership
                    </span>
                  </div>
                  
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                    AJITH
                  </h2>
                  
                  <p className="text-xl text-emerald-600 font-semibold mb-6">
                    Chief Executive Officer
                  </p>
                  
                  <div className="h-1 w-24 bg-gradient-to-r from-emerald-500 to-green-600 
                                rounded-full mb-6 mx-auto md:mx-0"></div>
                  
                  <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed italic mb-6">
                    "Our vision is to create lasting value by bridging the gap between traditional agricultural 
                    wisdom and modern financial innovation. At MANNA, we're not just building a business—we're 
                    nurturing dreams, cultivating prosperity, and sowing seeds of sustainable growth for generations 
                    to come."
                  </blockquote>
                  
                  <div className="flex flex-wrap gap-4 justify-center md:justify-start mt-8">
                    <div className="bg-emerald-50 px-6 py-3 rounded-xl">
                      <div className="text-2xl font-bold gradient-text">15+</div>
                      <div className="text-sm text-gray-600">Years Experience</div>
                    </div>
                    <div className="bg-emerald-50 px-6 py-3 rounded-xl">
                      <div className="text-2xl font-bold gradient-text">100%</div>
                      <div className="text-sm text-gray-600">Client Satisfaction</div>
                    </div>
                    <div className="bg-emerald-50 px-6 py-3 rounded-xl">
                      <div className="text-2xl font-bold gradient-text">Award</div>
                      <div className="text-sm text-gray-600">Winning Leader</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Leadership Principles */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-6 text-center 
                          hover:shadow-lg transition-shadow duration-300">
              <div className="text-4xl mb-3">🌱</div>
              <h4 className="font-bold text-gray-900 mb-2">Innovation</h4>
              <p className="text-gray-600 text-sm">Embracing change while honoring tradition</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-6 text-center 
                          hover:shadow-lg transition-shadow duration-300">
              <div className="text-4xl mb-3">🤝</div>
              <h4 className="font-bold text-gray-900 mb-2">Integrity</h4>
              <p className="text-gray-600 text-sm">Building trust through transparency</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-6 text-center 
                          hover:shadow-lg transition-shadow duration-300">
              <div className="text-4xl mb-3">🎯</div>
              <h4 className="font-bold text-gray-900 mb-2">Excellence</h4>
              <p className="text-gray-600 text-sm">Delivering quality in every endeavor</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CEOSection;