'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { db } from '@/lib/db';
import { id } from '@instantdb/react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // Add contact to InstantDB
      await db.transact([
        db.tx.contacts[id()].update({
          ...formData,
          createdAt: Date.now(),
        }),
      ]);

      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error('Form submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-green-50 border-4 border-green-600 rounded-3xl p-12 text-center"
      >
        <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-4xl font-black text-gray-900 mb-4">Message Sent! 🎉</h3>
        <p className="text-xl text-gray-700 font-bold">
          We'll get back to you within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-lg font-black text-gray-900 mb-2">
          Your Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-6 py-4 text-lg border-4 border-gray-900 rounded-2xl focus:outline-none focus:border-red-600 transition-colors font-bold"
          placeholder="John Doe"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-lg font-black text-gray-900 mb-2">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-6 py-4 text-lg border-4 border-gray-900 rounded-2xl focus:outline-none focus:border-red-600 transition-colors font-bold"
          placeholder="john@example.com"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-lg font-black text-gray-900 mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-6 py-4 text-lg border-4 border-gray-900 rounded-2xl focus:outline-none focus:border-red-600 transition-colors font-bold"
          placeholder="(555) 123-4567"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-lg font-black text-gray-900 mb-2">
          Tell Us About Your Project
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          className="w-full px-6 py-4 text-lg border-4 border-gray-900 rounded-2xl focus:outline-none focus:border-red-600 transition-colors font-bold resize-none"
          placeholder="I need help with..."
        />
      </div>

      {error && (
        <div className="bg-red-50 border-4 border-red-600 rounded-2xl p-4 text-center">
          <p className="text-red-600 font-bold">{error}</p>
        </div>
      )}

      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-red-600 text-white px-12 py-6 rounded-2xl text-2xl font-black border-4 border-gray-900 hover:bg-red-700 transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Sending...' : 'Get Your Website Fixed'}
      </motion.button>
    </form>
  );
}
