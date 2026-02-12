
import SectionTitle from './Sectiontitle';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle
          title="About MANNA"
          subtitle="Rooted in tradition, growing towards the future"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="glass rounded-3xl p-8 green-glow">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                MANNA Private Limited is committed to empowering individuals and businesses through 
                comprehensive financial solutions and agricultural expertise. We believe in sustainable 
                growth that benefits both our clients and the communities we serve.
              </p>
            </div>

            <div className="glass rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-emerald-600 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span><strong>Trust & Transparency</strong> - Building relationships on honesty and integrity</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-emerald-600 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span><strong>Sustainable Growth</strong> - Long-term prosperity for all stakeholders</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-emerald-600 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span><strong>Community First</strong> - Supporting rural and agricultural communities</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="glass rounded-3xl p-12 green-glow relative overflow-hidden">
              {/* Decorative leaf pattern */}
              <div className="absolute top-0 right-0 w-40 h-40 opacity-10">
                <svg viewBox="0 0 100 100" fill="currentColor" className="text-emerald-600">
                  <path d="M50 10 Q70 30 50 50 Q30 30 50 10 M50 50 Q30 70 10 50 Q30 30 50 50 M50 50 Q70 70 90 50 Q70 30 50 50" />
                </svg>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-bold gradient-text mb-6">Why Choose MANNA?</h3>
                <div className="space-y-4">
                  <div className="bg-emerald-50 rounded-2xl p-6 hover:bg-emerald-100 transition-colors duration-300">
                    <h4 className="font-bold text-lg text-gray-900 mb-2">Expert Guidance</h4>
                    <p className="text-gray-700">Professional consultancy backed by years of industry experience</p>
                  </div>
                  <div className="bg-emerald-50 rounded-2xl p-6 hover:bg-emerald-100 transition-colors duration-300">
                    <h4 className="font-bold text-lg text-gray-900 mb-2">Financial Security</h4>
                    <p className="text-gray-700">Structured financial solutions designed for your peace of mind</p>
                  </div>
                  <div className="bg-emerald-50 rounded-2xl p-6 hover:bg-emerald-100 transition-colors duration-300">
                    <h4 className="font-bold text-lg text-gray-900 mb-2">Global Reach</h4>
                    <p className="text-gray-700">Food export services connecting local produce to world markets</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;