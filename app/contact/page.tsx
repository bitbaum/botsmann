'use client';

import React, { useState } from 'react';
import { TextBox } from '@/components/forms/TextBox';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          expertise: 'general',
          message: formState.company
            ? `Company: ${formState.company}\n\n${formState.message}`
            : formState.message,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) {
        throw new Error('Message could not be saved');
      }

      // Reset form and show success message
      setFormState({
        name: '',
        email: '',
        company: '',
        message: '',
      });
      setIsSubmitted(true);
    } catch (err) {
      setError('There was an error submitting your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-screen-xl px-6 py-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-semibold tracking-tight">Contact Us</h1>
        <p className="mx-auto max-w-2xl text-lg text-gray-600">
          Questions about Botsmann? Write to us with the form below.
        </p>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
        <div>
          <h2 className="mb-6 text-2xl font-semibold text-gray-900">Get in Touch</h2>

          <div className="mb-8 space-y-6">
            <div>
              <h3 className="mb-2 text-lg font-medium text-gray-900">How to reach us</h3>
              <p className="text-gray-600">
                Through the form on this page. There is no phone line and no public email address.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-lg font-medium text-gray-900">Location</h3>
              <p className="text-gray-600">Zurich, Switzerland</p>
            </div>
          </div>

          <div className="rounded-xl bg-gray-50 p-6">
            <h3 className="mb-3 text-lg font-medium text-gray-900">What happens to your message</h3>
            <p className="text-gray-600">
              Your name, email and message are stored on our server. If you dictate with the
              microphone, the recording is sent to a speech-to-text provider to be written out.
            </p>
          </div>
        </div>

        <div>
          <h2 className="mb-6 text-2xl font-semibold text-gray-900">Request a Consultation</h2>
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-200">
            {isSubmitted ? (
              <div className="text-center py-8">
                <svg
                  className="mx-auto h-12 w-12 text-action"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <h3 className="mt-3 text-xl font-medium text-gray-900">Thank you!</h3>
                <p className="mt-2 text-gray-600">We've received your message and saved it.</p>
                <button
                  className="mt-5 rounded-md bg-action px-4 py-2 text-sm font-medium text-white hover:bg-action/90 transition-colors"
                  onClick={() => setIsSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {error && (
                  <div role="alert" className="mb-4 rounded-md bg-red-50 p-4 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <div className="mb-4">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-action focus:outline-none focus:ring-1 focus:ring-action"
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-action focus:outline-none focus:ring-1 focus:ring-action"
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formState.company}
                    onChange={handleChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-action focus:outline-none focus:ring-1 focus:ring-action"
                  />
                </div>

                <div className="mb-4">
                  <TextBox
                    label="Message"
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formState.message}
                    onValueChange={(message) => setFormState((prev) => ({ ...prev, message }))}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-md bg-action px-4 py-2 text-sm font-medium text-white hover:bg-action/90 transition-colors disabled:bg-action/70"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
