'use client';

import { motion } from 'framer-motion';
import ContactForm from '@/components/ContactForm';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const slideInLeft = {
  initial: { opacity: 0, x: -30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const slideInRight = {
  initial: { opacity: 0, x: 30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full bg-white/90 backdrop-blur-lg border-b border-gray-200 z-50 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-black text-gray-900">
            YourWebsiteSucks
          </div>
          <a
            href="#pricing"
            className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-700 transition-all hover:scale-105 shadow-lg"
          >
            Get Started
          </a>
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-red-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30"></div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block bg-red-100 text-red-700 px-6 py-3 rounded-full text-sm font-bold mb-8 border-2 border-red-200"
            >
              WEB DESIGN FOR SMALL BUSINESSES (OR WHOEVER NEEDS IT)
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-7xl md:text-8xl lg:text-9xl font-black mb-8 leading-none tracking-tight"
            >
              <span className="block text-gray-900">Your Website</span>
              <span className="block text-red-600 text-8xl md:text-9xl lg:text-[12rem]">SUCKS</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-3xl md:text-4xl text-gray-700 mb-6 max-w-4xl mx-auto font-bold"
            >
              You know it. We know it.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-4xl md:text-5xl font-black text-gray-900 mb-12"
            >
              But it doesn&apos;t have to.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              We build websites that don&apos;t make customers run away. <span className="font-bold text-gray-900">Pay once, own it forever.</span> <span className="font-bold text-gray-900">No sneaky fees.</span> <span className="font-bold text-gray-900">No BS contracts.</span> Just a site that works.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-5 justify-center"
            >
              <a
                href="#pricing"
                className="group bg-red-600 text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-red-700 transition-all hover:scale-105 shadow-2xl shadow-red-600/30"
              >
                See Pricing →
              </a>
              <a
                href="#process"
                className="bg-white text-gray-900 px-12 py-5 rounded-2xl font-black text-xl border-4 border-gray-900 hover:bg-gray-900 hover:text-white transition-all hover:scale-105 shadow-xl"
              >
                How It Works
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats - BOLD */}
      <section className="py-12 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <motion.div
            {...scaleIn}
            className="bg-white border-4 border-gray-900 p-10 rounded-3xl text-center transform hover:scale-105 transition-all hover:shadow-2xl"
          >
            <div className="text-6xl font-black text-red-600 mb-4">$0/mo</div>
            <div className="text-gray-900 font-bold text-lg">No monthly fees</div>
          </motion.div>
          <motion.div
            {...scaleIn}
            transition={{ delay: 0.1 }}
            className="bg-white border-4 border-gray-900 p-10 rounded-3xl text-center transform hover:scale-105 transition-all hover:shadow-2xl"
          >
            <div className="text-6xl font-black text-blue-600 mb-4">30/90 days</div>
            <div className="text-gray-900 font-bold text-lg">Free support included</div>
          </motion.div>
          <motion.div
            {...scaleIn}
            transition={{ delay: 0.2 }}
            className="bg-white border-4 border-gray-900 p-10 rounded-3xl text-center transform hover:scale-105 transition-all hover:shadow-2xl"
          >
            <div className="text-6xl font-black text-green-600 mb-4">100%</div>
            <div className="text-gray-900 font-bold text-lg">You own it forever</div>
          </motion.div>
        </div>
      </section>

      {/* The Problem - COLORFUL */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <h2 className="text-6xl md:text-7xl font-black text-gray-900 mb-6 leading-tight">
              Most web agencies
              <br />
              are a <span className="text-red-600">RIPOFF</span>
            </h2>
            <p className="text-2xl text-gray-700 max-w-3xl mx-auto font-semibold">
              Long contracts. Hidden fees. Takes forever. We said screw that.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div {...slideInLeft} className="bg-red-50 border-4 border-red-600 p-10 rounded-3xl hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-3">No Monthly Fees</h3>
              <p className="text-gray-700 text-lg leading-relaxed font-medium">
                Pay once. It&apos;s yours. Forever. No surprise charges showing up at 2am. No subscription nonsense.
              </p>
            </motion.div>

            <motion.div {...slideInRight} className="bg-blue-50 border-4 border-blue-600 p-10 rounded-3xl hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-3">Fast Delivery</h3>
              <p className="text-gray-700 text-lg leading-relaxed font-medium">
                Days, not months. We&apos;re not gonna make you wait around while we &quot;brainstorm concepts.&quot;
              </p>
            </motion.div>

            <motion.div {...slideInLeft} className="bg-green-50 border-4 border-green-600 p-10 rounded-3xl hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-3">Actually Professional</h3>
              <p className="text-gray-700 text-lg leading-relaxed font-medium">
                Modern, fast, looks good on phones. Not some crusty template your nephew found in 2010.
              </p>
            </motion.div>

            <motion.div {...slideInRight} className="bg-purple-50 border-4 border-purple-600 p-10 rounded-3xl hover:scale-105 transition-all">
              <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-3">Transparent Pricing</h3>
              <p className="text-gray-700 text-lg leading-relaxed font-medium">
                Two prices. That&apos;s it. No &quot;Oh actually that&apos;s extra&quot; halfway through. What you see is what you pay.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Before & After Visual */}
      <section className="py-16 px-6 bg-yellow-200">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <h2 className="text-6xl md:text-7xl font-black text-gray-900 mb-6">
              Before & After
            </h2>
            <p className="text-2xl text-gray-700 font-semibold">
              See the difference professional design makes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Before */}
            <motion.div {...slideInLeft} className="space-y-4">
              <div className="bg-red-100 border-4 border-red-600 p-2 rounded-2xl">
                <div className="bg-white p-8 rounded-xl">
                  <div className="space-y-4">
                    <div className="h-8 bg-gray-300 w-1/3 rounded"></div>
                    <div className="h-4 bg-gray-200 w-full rounded"></div>
                    <div className="h-4 bg-gray-200 w-5/6 rounded"></div>
                    <div className="h-4 bg-gray-200 w-4/6 rounded"></div>
                    <div className="grid grid-cols-3 gap-2 mt-6">
                      <div className="h-24 bg-gray-300 rounded"></div>
                      <div className="h-24 bg-gray-300 rounded"></div>
                      <div className="h-24 bg-gray-300 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <span className="inline-block bg-red-600 text-white px-6 py-3 rounded-full font-black text-lg">
                  ❌ BEFORE: Ugly & Outdated
                </span>
              </div>
            </motion.div>

            {/* After */}
            <motion.div {...slideInRight} className="space-y-4">
              <div className="bg-green-100 border-4 border-green-600 p-2 rounded-2xl">
                <div className="bg-white rounded-xl overflow-hidden">
                  {/* Nav bar */}
                  <div className="bg-gray-900 px-6 py-3 flex justify-between items-center">
                    <div className="h-4 bg-white w-24 rounded"></div>
                    <div className="flex gap-4">
                      <div className="h-3 bg-gray-400 w-12 rounded"></div>
                      <div className="h-3 bg-gray-400 w-12 rounded"></div>
                      <div className="h-3 bg-gray-400 w-12 rounded"></div>
                    </div>
                  </div>

                  {/* Hero section */}
                  <div className="bg-gradient-to-r from-teal-500 to-blue-600 p-8 text-center">
                    <div className="h-8 bg-white w-3/4 mx-auto rounded-lg mb-3"></div>
                    <div className="h-4 bg-white/80 w-1/2 mx-auto rounded"></div>
                  </div>

                  {/* Content cards */}
                  <div className="p-6 space-y-3">
                    <div className="h-5 bg-gray-900 w-1/3 rounded-lg"></div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="h-24 bg-teal-100 border-2 border-teal-600 rounded-xl p-2">
                        <div className="h-3 bg-teal-600 w-3/4 rounded mb-2"></div>
                        <div className="h-2 bg-teal-400 w-full rounded"></div>
                      </div>
                      <div className="h-24 bg-blue-100 border-2 border-blue-600 rounded-xl p-2">
                        <div className="h-3 bg-blue-600 w-3/4 rounded mb-2"></div>
                        <div className="h-2 bg-blue-400 w-full rounded"></div>
                      </div>
                      <div className="h-24 bg-purple-100 border-2 border-purple-600 rounded-xl p-2">
                        <div className="h-3 bg-purple-600 w-3/4 rounded mb-2"></div>
                        <div className="h-2 bg-purple-400 w-full rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <span className="inline-block bg-green-600 text-white px-6 py-3 rounded-full font-black text-lg">
                  ✓ AFTER: Clean & Professional
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-16 px-6 bg-blue-100">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <h2 className="text-6xl md:text-7xl font-black text-gray-900 mb-6">
              How it works
            </h2>
            <p className="text-2xl text-gray-700 font-bold">
              Simple. Fast. No BS.
            </p>
          </motion.div>

          <div className="space-y-8">
            <motion.div {...fadeInUp} className="flex gap-6 bg-white border-4 border-red-600 p-8 rounded-2xl hover:scale-105 transition-all">
              <div className="flex-shrink-0 w-16 h-16 bg-red-600 text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg">
                1
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">We look at your current site</h3>
                <p className="text-gray-700 text-lg leading-relaxed font-medium">
                  We&apos;ll tell you what&apos;s broken and why people are bouncing. Honest feedback. No corporate fluff.
                </p>
              </div>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ delay: 0.1 }} className="flex gap-6 bg-white border-4 border-blue-600 p-8 rounded-2xl hover:scale-105 transition-all">
              <div className="flex-shrink-0 w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg">
                2
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">You tell us what you need</h3>
                <p className="text-gray-700 text-lg leading-relaxed font-medium">
                  Contact form? Photo gallery? Online booking? Just tell us what your business actually needs. No sales pitch.
                </p>
              </div>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="flex gap-6 bg-white border-4 border-green-600 p-8 rounded-2xl hover:scale-105 transition-all">
              <div className="flex-shrink-0 w-16 h-16 bg-green-600 text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg">
                3
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">We build it and ship it</h3>
                <p className="text-gray-700 text-lg leading-relaxed font-medium">
                  We build your site, get it online, and show you how everything works. No tech jargon. Just results.
                </p>
              </div>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ delay: 0.3 }} className="flex gap-6 bg-white border-4 border-purple-600 p-8 rounded-2xl hover:scale-105 transition-all">
              <div className="flex-shrink-0 w-16 h-16 bg-purple-600 text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg">
                4
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">Free support (30 or 90 days)</h3>
                <p className="text-gray-700 text-lg leading-relaxed font-medium">
                  Need a tweak? Something broken? We got you. After that, we part ways as friends. Hit us up when you need us.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <h2 className="text-6xl md:text-7xl font-black text-gray-900 mb-6">
              What You&apos;ll be saying
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div {...scaleIn} className="bg-pink-50 border-4 border-pink-600 p-8 rounded-2xl hover:scale-105 transition-all">
              <div className="mb-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-6 h-6 text-pink-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-900 text-lg font-bold leading-relaxed">
                  "My old site was embarrassing. New one looks professional and actually brings in customers."
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-pink-600 rounded-full"></div>
                <div>
                  <div className="font-black text-gray-900">Patty Cakes</div>
                  <div className="text-sm text-gray-600 font-semibold">Bakery Owner</div>
                </div>
              </div>
            </motion.div>

            <motion.div {...scaleIn} transition={{ delay: 0.1 }} className="bg-blue-50 border-4 border-blue-600 p-8 rounded-2xl hover:scale-105 transition-all">
              <div className="mb-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-900 text-lg font-bold leading-relaxed">
                  "No BS, no hidden fees. Just exactly what they promised. Finally."
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 rounded-full"></div>
                <div>
                  <div className="font-black text-gray-900">Bill Deckman</div>
                  <div className="text-sm text-gray-600 font-semibold">Contractor</div>
                </div>
              </div>
            </motion.div>

            <motion.div {...scaleIn} transition={{ delay: 0.2 }} className="bg-green-50 border-4 border-green-600 p-8 rounded-2xl hover:scale-105 transition-all">
              <div className="mb-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-900 text-lg font-bold leading-relaxed">
                  "Best decision for my small business. Affordable and looks expensive."
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-600 rounded-full"></div>
                <div>
                  <div className="font-black text-gray-900">Joe Brewster</div>
                  <div className="text-sm text-gray-600 font-semibold">Coffee Shop</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 px-6 bg-purple-100">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-20">
            <h2 className="text-6xl md:text-7xl font-black text-gray-900 mb-6">
              Simple pricing
            </h2>
            <p className="text-2xl text-gray-700 font-bold">
              Two options. Pick what you need. That&apos;s it.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {/* Landing Page */}
            <motion.div {...scaleIn} className="bg-white border-4 border-gray-900 p-10 rounded-3xl hover:scale-105 transition-all shadow-2xl">
              <div className="mb-8">
                <h3 className="text-3xl font-black text-gray-900 mb-4">Landing Page</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-7xl font-black text-gray-900">$250</span>
                  <span className="text-gray-600 font-bold text-xl">one-time</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10">
                {[
                  'Professional one-page website',
                  'Mobile & tablet optimized',
                  'Contact form included',
                  'Hosting setup included',
                  '30 days free support'
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-900 font-bold text-lg">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="mailto:hello@yourwebsitesucks.com?subject=Landing Page - $250"
                className="block text-center bg-gray-900 text-white px-8 py-4 rounded-2xl font-black text-xl hover:bg-black transition-all hover:scale-105 shadow-xl"
              >
                Get Started
              </a>
            </motion.div>

            {/* Advanced */}
            <motion.div {...scaleIn} transition={{ delay: 0.1 }} className="bg-red-600 border-4 border-gray-900 p-10 rounded-3xl hover:scale-105 transition-all shadow-2xl relative">
              <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                <span className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-full text-sm font-black border-4 border-gray-900 shadow-lg">
                  MOST POPULAR
                </span>
              </div>

              <div className="mb-8">
                <h3 className="text-3xl font-black text-white mb-4">Advanced Site</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-7xl font-black text-white">$500</span>
                  <span className="text-white font-bold text-xl">one-time</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10">
                {[
                  'Everything in Landing Page',
                  'Multiple pages (About, Services, Menu, etc.)',
                  'Photo galleries for your work',
                  'Video integration',
                  'Customer login system (optional)',
                  'Whatever your business needs',
                  '90 days free support'
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-yellow-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-white font-bold text-lg">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="mailto:hello@yourwebsitesucks.com?subject=Advanced Site - $500"
                className="block text-center bg-yellow-400 text-gray-900 px-8 py-4 rounded-2xl font-black text-xl hover:bg-yellow-300 transition-all hover:scale-105 shadow-xl border-4 border-gray-900"
              >
                Get Started
              </a>
            </motion.div>
          </div>

          <motion.div {...fadeInUp} className="mt-16 text-center space-y-4">
            <div className="bg-yellow-50 border-4 border-yellow-400 rounded-2xl p-6 inline-block">
              <p className="text-gray-900 text-2xl font-black">
                Pay 50% down, 50% when your site is ready to go live
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA / Contact Form */}
      <section className="py-16 px-6 bg-gray-900">
        <div className="max-w-3xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-6xl md:text-7xl font-black text-white mb-8">
              Stop embarrassing
              <br />
              <span className="text-red-500">yourself</span>
            </h2>
            <p className="text-2xl text-gray-300 mb-12 max-w-2xl mx-auto font-semibold">
              If you&apos;re looking at this site right now, your site is probably embarrassing you. If it&apos;s turning YOU off, imagine what your paying customers think. Let&apos;s fix it. No pressure. No sales pitch. Just real talk about what you need.
            </p>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="bg-white p-10 rounded-3xl border-4 border-white shadow-2xl"
          >
            <ContactForm />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-black border-t-4 border-white">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-black text-white mb-4">
            YourWebsiteSucks
          </div>
          <p className="text-gray-400 mb-6 font-semibold">
            Making the web less ugly, one small business at a time.
          </p>
          <div className="flex justify-center gap-8 text-sm text-gray-400 font-bold">
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#process" className="hover:text-white transition-colors">How It Works</a>
            <a href="mailto:hello@yourwebsitesucks.com" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-gray-600 text-sm mt-8">
            &copy; 2025 YourWebsiteSucks. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
