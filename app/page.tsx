"use client";

import { useState } from "react";
import { 
  FaPhone, 
  FaEnvelope, 
  FaFacebookF, 
  FaInstagram,
  FaChartBar,
  FaGlobe,
  FaHandshake
} from "react-icons/fa";
import { 
  MdSchool, 
  MdOutlineLightbulb, 
  MdGroups, 
  MdAssessment 
} from "react-icons/md";

export default function Home() {
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    message: "" 
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your message has been received.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-700 rounded-2xl flex items-center justify-center text-white font-bold text-3xl">E</div>
            <div className="font-bold text-2xl tracking-tight">Erudite Researchers</div>
          </div>

          <div className="hidden md:flex gap-10 text-sm font-medium">
            <a href="#about" className="hover:text-emerald-700">About</a>
            <a href="#research" className="hover:text-emerald-700">Research</a>
            <a href="#projects" className="hover:text-emerald-700">Projects</a>
            <a href="#team" className="hover:text-emerald-700">Team</a>
            <a href="#testimonials" className="hover:text-emerald-700">Testimonials</a>
            <a href="#contact" className="hover:text-emerald-700">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen bg-gradient-to-br from-emerald-950 to-teal-950 text-white flex items-center">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-6">
            Rigorous Research.<br />Real Impact.
          </h1>
          <p className="text-2xl text-emerald-100 max-w-3xl mx-auto">
            Erudite Researchers delivers high-quality educational research and transformative projects.
          </p>
          <div className="mt-12 flex gap-5 justify-center flex-wrap">
            <a href="#projects" className="bg-white text-emerald-950 px-10 py-4 rounded-2xl font-semibold text-lg">See Our Work</a>
            <a href="#contact" className="border-2 border-white px-10 py-4 rounded-2xl font-semibold text-lg">Get In Touch</a>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">About Erudite Researchers</h2>
          
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="/images/one.jpg" 
                alt="Research Team" 
                className="rounded-3xl shadow-xl w-full"
              />
            </div>
            
            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="text-emerald-600 text-5xl flex-shrink-0"><FaChartBar /></div>
                <div>
                  <h3 className="text-2xl font-semibold mb-2">Evidence-Based Approach</h3>
                  <p className="text-gray-600">We combine rigorous methodology with practical insights to solve real educational challenges.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="text-emerald-600 text-5xl flex-shrink-0"><FaGlobe /></div>
                <div>
                  <h3 className="text-2xl font-semibold mb-2">Africa-Focused Impact</h3>
                  <p className="text-gray-600">Our work spans Nigeria and beyond, addressing local contexts with global standards.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="text-emerald-600 text-5xl flex-shrink-0"><FaHandshake /></div>
                <div>
                  <h3 className="text-2xl font-semibold mb-2">Collaborative Excellence</h3>
                  <p className="text-gray-600">We partner with institutions, governments, and organizations to deliver lasting change.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section id="research" className="py-28 bg-amber-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16 text-amber-950">Research Domains</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-md transition">
              <img src="/images/one.jpg" alt="Educational Technology" className="w-full h-56 object-cover" />
              <div className="p-8 text-center">
                <MdSchool size={48} className="text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold">Educational Technology</h3>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-md transition">
              <img src="/images/two.jpg" alt="Curriculum Innovation" className="w-full h-56 object-cover" />
              <div className="p-8 text-center">
                <MdOutlineLightbulb size={48} className="text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold">Curriculum Innovation</h3>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-md transition">
              <img src="/images/three.jpg" alt="Inclusive Education" className="w-full h-56 object-cover" />
              <div className="p-8 text-center">
                <MdGroups size={48} className="text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold">Inclusive Education</h3>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-md transition">
              <img src="/images/one.jpg" alt="Policy Evaluation" className="w-full h-56 object-cover" />
              <div className="p-8 text-center">
                <MdAssessment size={48} className="text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold">Policy Evaluation</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-28 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Featured Projects</h2>
          <p className="text-center text-gray-600 mb-16">Selected works delivering real impact</p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl overflow-hidden shadow">
              <img src="/images/two.jpg" alt="Digital Learning" className="w-full h-64 object-cover" />
              <div className="p-8">
                <h3 className="font-semibold text-xl">Digital Learning Platform</h3>
                <p className="text-emerald-600 text-sm my-2">Nigeria • 2025</p>
                <p className="text-gray-600">Reached 12,000+ students in rural communities.</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow">
              <img src="/images/three.jpg" alt="Teacher Training" className="w-full h-64 object-cover" />
              <div className="p-8">
                <h3 className="font-semibold text-xl">Teacher Capacity Building</h3>
                <p className="text-emerald-600 text-sm my-2">West Africa • 2024</p>
                <p className="text-gray-600">Trained over 1,200 educators with proven results.</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow">
              <img src="/images/one.jpg" alt="STEM Curriculum" className="w-full h-64 object-cover" />
              <div className="p-8">
                <h3 className="font-semibold text-xl">STEM Curriculum Reform</h3>
                <p className="text-emerald-600 text-sm my-2">National • 2024</p>
                <p className="text-gray-600">Adopted by 45 secondary schools nationwide.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Researcher */}
      <section id="team" className="py-28 bg-orange-50">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-16">Lead Researcher</h2>
          <div className="bg-white rounded-3xl p-12 shadow flex flex-col md:flex-row gap-12 items-center">
            <div className="w-80 h-80 rounded-3xl overflow-hidden border-8 border-gold shadow-xl flex-shrink-0">
              <img src="/images/one.jpg" alt="Eliahim Anzizi" className="w-full h-full object-cover" />
            </div>
            <div className="text-left">
              <h3 className="text-4xl font-bold">Eliahim Anzizi</h3>
              <p className="text-emerald-700 text-xl mt-2">Lead Researcher &amp; Founder</p>
              <p className="mt-8 text-gray-700 leading-relaxed text-lg">
                Passionate about transforming education through rigorous research and practical innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-28 bg-emerald-950 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">What Our Clients Say</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur border border-white/20 p-10 rounded-3xl">
              <p className="italic text-lg leading-relaxed mb-8">
                "Erudite Researchers exceeded our expectations. Their work was professional, timely, and delivered real value to our organization."
              </p>
              <p className="font-semibold">Dr. Mercy Okafor</p>
              <p className="text-emerald-300 text-sm">Hope for Education Initiative</p>
            </div>

            <div className="bg-white/10 backdrop-blur border border-white/20 p-10 rounded-3xl">
              <p className="italic text-lg leading-relaxed mb-8">
                "The depth of their research and quality of delivery made them our preferred partner for multiple projects."
              </p>
              <p className="font-semibold">Mr. Tunde Adebayo</p>
              <p className="text-emerald-300 text-sm">EduTech Africa</p>
            </div>

            <div className="bg-white/10 backdrop-blur border border-white/20 p-10 rounded-3xl">
              <p className="italic text-lg leading-relaxed mb-8">
                "Highly recommended! Their policy evaluation report was thorough and directly influenced our strategy."
              </p>
              <p className="font-semibold">Prof. Amina Kabir</p>
              <p className="text-emerald-300 text-sm">Ministry of Education</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-28 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Let's Work Together</h2>
          <p className="text-center text-gray-400 mb-12">Reach out to discuss your next project</p>

          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-10">
              <div>
                <h3 className="gold text-2xl mb-6">Contact Details</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <FaPhone size={24} className="text-emerald-500 mt-1" />
                    <div>+234 806 489 9330<br />+234 817 910 3982</div>
                  </div>
                  <div className="flex gap-4">
                    <FaEnvelope size={24} className="text-emerald-500 mt-1" />
                    <a href="mailto:eruditereseachers@gmail.com" className="hover:text-emerald-400">
                      eruditereseachers@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="gold text-2xl mb-4">Follow Us</h3>
                <div className="flex gap-8 text-4xl">
                  <a href="#" className="hover:text-emerald-400"><FaFacebookF /></a>
                  <a href="https://instagram.com/erudite_researchers" className="hover:text-emerald-400"><FaInstagram /></a>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="text" placeholder="Your Name" className="w-full bg-gray-800 border border-gray-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-emerald-500" required />
              <input type="email" placeholder="Email Address" className="w-full bg-gray-800 border border-gray-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-emerald-500" required />
              <textarea placeholder="Tell us about your project..." rows={6} className="w-full bg-gray-800 border border-gray-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-emerald-500" required></textarea>
              <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 py-4 rounded-2xl font-semibold text-lg transition">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-500 py-12 text-center">
        <p>© 2026 Erudite Researchers. All Rights Reserved.</p>
        <p className="mt-2 text-sm">
          Developed by <a href="https://moseszechariah-portfolio.vercel.app/" target="_blank" className="gold hover:underline">Project Citadel</a>
        </p>
      </footer>
    </>
  );
}