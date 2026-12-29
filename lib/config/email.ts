/**
 * Email Configuration
 *
 * Centralized configuration for all email-related settings.
 * Uses environment variables with sensible defaults for development/build.
 * Validation happens at runtime when email service is used.
 */

import { site } from '@/lib/site';

/**
 * Get environment variable with fallback default
 * Defaults are used for development and build, but should be overridden
 * in production via environment variables.
 */
const getEnvWithDefault = (key: string, fallback: string): string => {
  return process.env[key] || fallback;
};

/**
 * Email Addresses
 *
 * No fallback address: botsmann.com is not registered, so mail to it bounces
 * and whoever registers it would read what visitors wrote.
 *
 * The SENDER is not configured here: @bitbaum/mail-kit reads RESEND_FROM
 * (fleet env SSOT) with the conventional fleet sender as fallback.
 */
export const EMAIL_ADDRESSES = {
  /** Email address for admin notifications */
  admin: getEnvWithDefault('ADMIN_EMAIL', ''),
} as const;

/**
 * Email Subjects
 */
export const EMAIL_SUBJECTS = {
  welcome: 'Welcome to Botsmann!',
  newCustomer: 'New Customer Registration',
  waitlistConfirmation: "You're on the Waitlist!",
  consultationConfirmation: 'Consultation Booking Confirmed',
} as const;

/**
 * Email URLs
 */
export const EMAIL_URLS = {
  dashboard: process.env.NEXT_PUBLIC_APP_URL
    ? `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`
    : `${site.url}/dashboard`,
  unsubscribe: process.env.NEXT_PUBLIC_APP_URL
    ? `${process.env.NEXT_PUBLIC_APP_URL}/unsubscribe`
    : `${site.url}/unsubscribe`,
} as const;

export type EmailConfig = {
  addresses: typeof EMAIL_ADDRESSES;
  subjects: typeof EMAIL_SUBJECTS;
  urls: typeof EMAIL_URLS;
};

export const emailConfig: EmailConfig = {
  addresses: EMAIL_ADDRESSES,
  subjects: EMAIL_SUBJECTS,
  urls: EMAIL_URLS,
};
