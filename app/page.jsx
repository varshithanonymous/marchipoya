"use client";
import React from 'react';

export default function Page() {
  const [showCookieConsent, setShowCookieConsent] = React.useState(true);
  
  React.useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (consent) {
      setShowCookieConsent(false);
    }
  }, []);
  
  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'true');
    setShowCookieConsent(false);
  };
  
  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full backdrop-blur-lg z-50 border-b" style={{borderColor: '#334155', background: '#0f172add'}}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">marchipoya</h1>
          <div className="flex gap-4 items-center">
            <a href="#features" className="hover:opacity-70 transition">Features</a>
            <a href="#products" className="hover:opacity-70 transition">Products</a>
            <a href="#faq" className="hover:opacity-70 transition">FAQ</a>
            <button className="rounded-lg px-6 py-2 font-semibold shadow-md hover:opacity-90 transition" style={{background: '#3b82f6'}}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{background: 'radial-gradient(circle at 50% 50%, #3b82f6 0%, transparent 70%)'}}></div>
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in">Build, Innovate, and Compete with marchipoya</h1>
            <p className="text-2xl md:text-3xl opacity-90 mb-10 max-w-4xl mx-auto leading-relaxed">The ultimate platform for creating high-performance web applications tailored for codethons and rapid development challenges.</p>
            <div className="flex gap-6 justify-center flex-wrap">
              <button className="rounded-xl px-10 py-5 text-xl font-bold shadow-xl hover:scale-105 transition" style={{background: '#3b82f6'}}>
                Get Started
              </button>
              <button className="rounded-xl border-2 px-10 py-5 text-xl font-semibold hover:bg-white hover:bg-opacity-10 transition" style={{borderColor: '#334155'}}>
                Learn More
              </button>
            </div>
          </div>
        </section>

        
        <section className="py-20 max-w-6xl mx-auto px-6">
          <div className="rounded-2xl p-12" style={{background: 'linear-gradient(135deg, #3b82f6 0%, #ec4899 100%)'}}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#3b82f6'}}>
              10K+
            </div>
            <div className="text-xl opacity-80">Developers Empowered</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#3b82f6'}}>
              500+
            </div>
            <div className="text-xl opacity-80">Codethons Supported</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#3b82f6'}}>
              99.9%
            </div>
            <div className="text-xl opacity-80">Uptime Guarantee</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#3b82f6'}}>
              4.9/5
            </div>
            <div className="text-xl opacity-80">User Rating</div>
          </div>
            </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6">About Us</h2>
              <p className="text-lg opacity-90 leading-relaxed mb-6">At marchipoya, we believe in empowering developers and teams to push the boundaries of innovation. Our platform is designed to streamline the creation of web applications, enabling coders to focus on creativity and problem-solving during high-pressure codethons. By leveraging cutting-edge technology, we ensure that our users have all the tools they need to build, test, and deploy applications with unmatched efficiency. Our commitment to supporting the coding community drives us to constantly innovate and improve.</p>
              <div className="rounded-xl p-6 mb-4" style={{background: "#1e293b"}}><div className="font-bold mb-2">Our Mission</div><p className="opacity-80">To empower coders and teams with tools that simplify web application development and foster innovation.</p></div>
              <div className="rounded-xl p-6" style={{background: "#1e293b"}}><div className="font-bold mb-2">Our Vision</div><p className="opacity-80">To be the go-to platform for developers worldwide, enabling them to create impactful web applications effortlessly.</p></div>
            </div>
            <div className="rounded-xl p-12 text-center" style={{background: '#1e293b'}}>
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold">Innovation Driven</h3>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Features</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need to succeed</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold mb-3">🚀 Lightning-Fast Deployment</h3>
            <p className="opacity-80 leading-relaxed">Deploy your web applications in seconds, saving valuable time during codethons.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🛠️</div>
            <h3 className="text-2xl font-bold mb-3">🛠️ Pre-Built Templates</h3>
            <p className="opacity-80 leading-relaxed">Access a library of customizable templates to kickstart your web development projects.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🔒</div>
            <h3 className="text-2xl font-bold mb-3">🔒 Robust Security</h3>
            <p className="opacity-80 leading-relaxed">Built-in security features to ensure your applications are safe and secure.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-2xl font-bold mb-3">📊 Real-Time Analytics</h3>
            <p className="opacity-80 leading-relaxed">Monitor performance with real-time insights and analytics tools.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="text-2xl font-bold mb-3">🤝 Collaborative Tools</h3>
            <p className="opacity-80 leading-relaxed">Work together seamlessly with collaboration features tailored for teams.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-2xl font-bold mb-3">⚡ Optimized for Speed</h3>
            <p className="opacity-80 leading-relaxed">Optimized code and architecture for blazing-fast performance every time.</p>
          </div>
          </div>
        </section>

        
        <section className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Our Products</h2>
          <p className="text-xl text-center opacity-80 mb-12">Choose the perfect plan for your needs</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #3b82f6'}}>
            <h3 className="text-2xl font-bold mb-2">Starter Plan</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#3b82f6'}}>
              $29/month
            </div>
            <p className="opacity-80 mb-6">Perfect for beginners and small teams entering codethons.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Access to basic templates</span></li><li className="flex items-center gap-2"><span>✓</span><span>Basic analytics</span></li><li className="flex items-center gap-2"><span>✓</span><span>Community support</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#3b82f6'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #3b82f6'}}>
            <h3 className="text-2xl font-bold mb-2">Pro Plan</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#3b82f6'}}>
              $99/month
            </div>
            <p className="opacity-80 mb-6">Ideal for experienced developers looking for advanced features.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Advanced templates</span></li><li className="flex items-center gap-2"><span>✓</span><span>Real-time analytics</span></li><li className="flex items-center gap-2"><span>✓</span><span>Priority support</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#3b82f6'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #3b82f6'}}>
            <h3 className="text-2xl font-bold mb-2">Enterprise Plan</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#3b82f6'}}>
              Custom Pricing
            </div>
            <p className="opacity-80 mb-6">For large teams and organizations requiring customized solutions.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Custom templates</span></li><li className="flex items-center gap-2"><span>✓</span><span>Dedicated support</span></li><li className="flex items-center gap-2"><span>✓</span><span>Team collaboration tools</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#3b82f6'}}>
              Get Started
            </button>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">What Our Customers Say</h2>
          <p className="text-xl text-center opacity-80 mb-12">Don't just take our word for it</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"Using marchipoya during our last hackathon was a game-changer! The deployment speed and pre-built templates saved us hours."</p>
            <div className="font-bold text-lg">Sophia R.</div>
            <div className="opacity-70">Software Engineer</div>
          </div>
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"The collaborative tools made working with my team seamless. Everyone loved how easy it was to use!"</p>
            <div className="font-bold text-lg">David L.</div>
            <div className="opacity-70">Team Lead</div>
          </div>
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"The analytics feature helped us optimize our application in real-time. Highly recommend marchipoya for codethons!"</p>
            <div className="font-bold text-lg">Emma T.</div>
            <div className="opacity-70">Frontend Developer</div>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need to know</p>
          <div>
            
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#3b82f6'}}>
              What is marchipoya?
            </h3>
            <p className="opacity-80 leading-relaxed">marchipoya is a platform designed to help developers and coding teams build, test, and deploy web applications quickly and efficiently, especially during codethons.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#3b82f6'}}>
              Do I need coding experience to use marchipoya?
            </h3>
            <p className="opacity-80 leading-relaxed">Some coding experience is recommended, but our pre-built templates and intuitive interface make it easier for beginners to get started.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#3b82f6'}}>
              Can I use marchipoya for non-codethon projects?
            </h3>
            <p className="opacity-80 leading-relaxed">Absolutely! marchipoya is versatile and can be used for any web application development project.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#3b82f6'}}>
              What are the system requirements for using marchipoya?
            </h3>
            <p className="opacity-80 leading-relaxed">marchipoya is a cloud-based platform, so all you need is a web browser and an internet connection to get started.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#3b82f6'}}>
              Is there a free trial available?
            </h3>
            <p className="opacity-80 leading-relaxed">Yes, we offer a 14-day free trial for all our plans so you can explore the platform before committing.</p>
          </div>
          </div>
        </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-xl text-center opacity-80 mb-12">We'd love to hear from you</p>
          <div className="rounded-2xl p-12" style={{background: '#1e293b'}}>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-semibold">Name</label>
                  <input type="text" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="Your name" />
                </div>
                <div>
                  <label className="block mb-2 font-semibold">Email</label>
                  <input type="email" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="block mb-2 font-semibold">Message</label>
                <textarea rows="5" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="Your message..."></textarea>
              </div>
              <button type="submit" className="w-full rounded-lg px-8 py-4 text-lg font-bold shadow-lg hover:opacity-90 transition" style={{background: '#3b82f6'}}>
                Send Message
              </button>
            </form>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <div className="rounded-2xl p-16 text-center" style={{background: 'linear-gradient(135deg, #3b82f6 0%, #ec4899 100%)'}}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 opacity-90">Join thousands of satisfied customers today</p>
            <button className="rounded-xl px-10 py-4 text-lg font-bold shadow-2xl hover:scale-105 transition" style={{background: 'white', color: '#3b82f6'}}>
              Get Started
            </button>
          </div>
        </section>
      </main>
      
      {showCookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-6" style={{background: '#1e293b', borderTop: '1px solid #334155'}}>
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-90">
              🍪 We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
            </p>
            <div className="flex gap-3">
              <button onClick={acceptCookies} className="rounded-lg px-6 py-2 font-semibold hover:opacity-90 transition" style={{background: '#3b82f6'}}>
                Accept
              </button>
              <button onClick={acceptCookies} className="rounded-lg px-6 py-2 font-semibold border hover:bg-white hover:bg-opacity-10 transition" style={{borderColor: '#334155'}}>
                Decline
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t py-12" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">marchipoya</h3>
              <p className="opacity-70">Empowering Codethons with Versatile Web Applications</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="opacity-70">info@marchipoya.com</p>
              <p className="opacity-70">+1 (555) 123-4567</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:opacity-70 transition">Twitter</a>
                <a href="#" className="hover:opacity-70 transition">LinkedIn</a>
                <a href="#" className="hover:opacity-70 transition">GitHub</a>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t opacity-60" style={{borderColor: '#334155'}}>
            <p>© 2024 marchipoya • Built with AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}