import { useState, useEffect } from "react";
import { FaDownload, FaTwitter, FaFacebook, FaInstagram, FaEnvelope } from "react-icons/fa";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

function App() {
  // Animation controls for scroll-triggered animations
  const controls = useAnimation();
  const [featuresRef, featuresInView] = useInView();
  const [testimonialsRef, testimonialsInView] = useInView();
  const [pricingRef, pricingInView] = useInView();

  useEffect(() => {
    if (featuresInView) controls.start("visible");
  }, [controls, featuresInView]);

  useEffect(() => {
    if (testimonialsInView) controls.start("visible");
  }, [controls, testimonialsInView]);

  useEffect(() => {
    if (pricingInView) controls.start("visible");
  }, [controls, pricingInView]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600">TaskFlow</div>
        <div className="hidden md:flex space-x-8">
          <a href="#features" className="hover:text-blue-600 transition">Features</a>
          <a href="#testimonials" className="hover:text-blue-600 transition">Testimonials</a>
          <a href="#pricing" className="hover:text-blue-600 transition">Pricing</a>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
          Sign Up Free
        </button>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Organize Your Work <span className="text-blue-600">Effortlessly</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            TaskFlow helps you manage projects, track progress, and collaborate with your team - all in one place.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-700 transition flex items-center justify-center gap-2">
              <FaDownload /> Download Now
            </button>
            <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-medium hover:border-blue-400 hover:text-blue-600 transition">
              Watch Demo
            </button>
          </div>
          <div className="mt-16">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
              alt="TaskFlow app interface"
              className="rounded-xl shadow-2xl mx-auto max-w-4xl w-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" ref={featuresRef} className="bg-gray-50 py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            animate={featuresInView ? "visible" : "hidden"}
            variants={{
              visible: {
                transition: { staggerChildren: 0.2 }
              }
            }}
          >
            <motion.h2
              variants={fadeIn}
              className="text-3xl md:text-4xl font-bold text-center mb-4"
            >
              Powerful Features
            </motion.h2>
            <motion.p
              variants={fadeIn}
              className="text-xl text-gray-600 text-center max-w-2xl mx-auto mb-16"
            >
              Everything you need to stay productive and organized
            </motion.p>

            <div className="grid md:grid-cols-3 gap-10">
              <motion.div
                variants={fadeIn}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition"
              >
                <div className="text-blue-500 text-4xl mb-6">📅</div>
                <h3 className="text-xl font-semibold mb-3">Smart Scheduling</h3>
                <p className="text-gray-600">
                  Automatically prioritize tasks based on deadlines and importance. Never miss a deadline again.
                </p>
              </motion.div>

              <motion.div
                variants={fadeIn}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition"
              >
                <div className="text-blue-500 text-4xl mb-6">🔄</div>
                <h3 className="text-xl font-semibold mb-3">Cross-Platform Sync</h3>
                <p className="text-gray-600">
                  Access your tasks from any device. Changes sync instantly across all your platforms.
                </p>
              </motion.div>

              <motion.div
                variants={fadeIn}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition"
              >
                <div className="text-blue-500 text-4xl mb-6">👥</div>
                <h3 className="text-xl font-semibold mb-3">Team Collaboration</h3>
                <p className="text-gray-600">
                  Share projects, assign tasks, and track progress with your team in real-time.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" ref={testimonialsRef} className="py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            animate={testimonialsInView ? "visible" : "hidden"}
            variants={{
              visible: {
                transition: { staggerChildren: 0.2 }
              }
            }}
          >
            <motion.h2
              variants={fadeIn}
              className="text-3xl md:text-4xl font-bold text-center mb-4"
            >
              Trusted by Thousands
            </motion.h2>
            <motion.p
              variants={fadeIn}
              className="text-xl text-gray-600 text-center max-w-2xl mx-auto mb-16"
            >
              Don't just take our word for it. Here's what our users say:
            </motion.p>

            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <motion.div
                variants={fadeIn}
                className="bg-white p-8 rounded-xl shadow-md border-l-4 border-blue-500"
              >
                <p className="text-gray-600 italic mb-6">
                  "TaskFlow has completely transformed how our team works. We're 40% more productive since we started using it. The collaboration features are game-changing!"
                </p>
                <div className="flex items-center">
                  <img
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    alt="Sarah Johnson"
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">Sarah Johnson</h4>
                    <p className="text-gray-500">Marketing Director, TechCorp</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={fadeIn}
                className="bg-white p-8 rounded-xl shadow-md border-l-4 border-blue-500"
              >
                <p className="text-gray-600 italic mb-6">
                  "As a freelancer, I've tried every task app out there. TaskFlow is the only one that's stuck. The interface is intuitive but packed with powerful features."
                </p>
                <div className="flex items-center">
                  <img
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    alt="Michael Chen"
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">Michael Chen</h4>
                    <p className="text-gray-500">Freelance Developer</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" ref={pricingRef} className="bg-gray-50 py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial="hidden"
            animate={pricingInView ? "visible" : "hidden"}
            variants={{
              visible: {
                transition: { staggerChildren: 0.2 }
              }
            }}
          >
            <motion.h2
              variants={fadeIn}
              className="text-3xl md:text-4xl font-bold text-center mb-4"
            >
              Simple, Transparent Pricing
            </motion.h2>
            <motion.p
              variants={fadeIn}
              className="text-xl text-gray-600 text-center max-w-2xl mx-auto mb-16"
            >
              Choose the plan that fits your needs
            </motion.p>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <motion.div
                variants={fadeIn}
                className="bg-white p-8 rounded-xl shadow-md"
              >
                <h3 className="text-xl font-semibold mb-2">Free</h3>
                <p className="text-4xl font-bold mb-6">$0<span className="text-lg text-gray-500">/month</span></p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span> Up to 5 projects
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span> Basic task management
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span> 1 team member
                  </li>
                  <li className="flex items-center text-gray-400">
                    <span className="text-gray-400 mr-2">✗</span> Advanced analytics
                  </li>
                </ul>
                <button className="w-full py-3 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition">
                  Get Started
                </button>
              </motion.div>

              <motion.div
                variants={fadeIn}
                className="bg-white p-8 rounded-xl shadow-xl border-2 border-blue-500 relative"
              >
                <div className="absolute top-0 right-0 bg-blue-500 text-white px-4 py-1 text-sm font-medium rounded-bl-lg rounded-tr-lg">
                  Popular
                </div>
                <h3 className="text-xl font-semibold mb-2">Pro</h3>
                <p className="text-4xl font-bold mb-6">$9<span className="text-lg text-gray-500">/month</span></p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span> Unlimited projects
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span> Advanced features
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span> 5 team members
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span> Basic analytics
                  </li>
                </ul>
                <button className="w-full py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                  Get Started
                </button>
              </motion.div>

              <motion.div
                variants={fadeIn}
                className="bg-white p-8 rounded-xl shadow-md"
              >
                <h3 className="text-xl font-semibold mb-2">Team</h3>
                <p className="text-4xl font-bold mb-6">$15<span className="text-lg text-gray-500">/month</span></p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span> Unlimited projects
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span> All Pro features
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span> Unlimited team members
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span> Advanced analytics
                  </li>
                </ul>
                <button className="w-full py-3 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition">
                  Get Started
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-blue-600 text-white">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to boost your productivity?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who are already using TaskFlow to get more done.
            </p>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition">
              Start Your Free Trial
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">TaskFlow</h3>
              <p className="text-gray-400">
                The ultimate task management solution for individuals and teams.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition">Features</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Updates</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition">About</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4 mb-4">
                <a href="#" className="text-gray-400 hover:text-white transition"><FaTwitter size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white transition"><FaFacebook size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white transition"><FaInstagram size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white transition"><FaEnvelope size={20} /></a>
              </div>
              <p className="text-gray-400">support@taskflow.com</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} TaskFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;