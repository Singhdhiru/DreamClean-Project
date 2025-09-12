/**
 * Contact information utility
 *
 * This file centralizes all contact information used throughout the application.
 * For production, these values should be loaded from environment variables or a CMS.
 */

// In production, these would be loaded from environment variables or a CMS
const contactInfo = {
   phone: {
      primary: process.env.CONTACT_PHONE_PRIMARY || '+91 98765 43210',
      secondary: process.env.CONTACT_PHONE_SECONDARY || '+91 87654 32109',
      displayText: {
         primary:
            process.env.CONTACT_PHONE_PRIMARY_DISPLAY || '+91 98765 43210',
         secondary:
            process.env.CONTACT_PHONE_SECONDARY_DISPLAY || '+91 87654 32109',
      },
   },
   email: {
      info: process.env.CONTACT_EMAIL_INFO || 'info@dreamcleaners.com',
      support: process.env.CONTACT_EMAIL_SUPPORT || 'support@dreamcleaners.com',
   },
   address: {
      line1: process.env.CONTACT_ADDRESS_LINE1 || '123 Cleaning Street',
      line2: process.env.CONTACT_ADDRESS_LINE2 || 'Suite 456',
      city: process.env.CONTACT_ADDRESS_CITY || 'Mumbai',
      state: process.env.CONTACT_ADDRESS_STATE || 'Maharashtra',
      postalCode: process.env.CONTACT_ADDRESS_POSTAL_CODE || '400001',
      country: process.env.CONTACT_ADDRESS_COUNTRY || 'India',
   },
   social: {
      facebook:
         process.env.SOCIAL_FACEBOOK || 'https://facebook.com/dreamcleaners',
      twitter:
         process.env.SOCIAL_TWITTER || 'https://twitter.com/dreamcleaners',
      instagram:
         process.env.SOCIAL_INSTAGRAM || 'https://instagram.com/dreamcleaners',
   },
   hours: {
      weekdays: process.env.HOURS_WEEKDAYS || '9:00 AM - 8:00 PM',
      saturday: process.env.HOURS_SATURDAY || '9:00 AM - 6:00 PM',
      sunday: process.env.HOURS_SUNDAY || '10:00 AM - 4:00 PM',
   },
}

export default contactInfo
