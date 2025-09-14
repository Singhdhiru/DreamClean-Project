/**
 * Contact information utility
 *
 * This file centralizes all contact information used throughout the application.
 * Now uses environment variables through the centralized config.
 */

import config from '../config/env.js'

// Contact information loaded from environment variables
const contactInfo = {
   phone: {
      primary: config.contact.phone.primary,
      secondary: config.contact.phone.secondary,
      displayText: {
         primary: config.contact.phone.primary,
         secondary: config.contact.phone.secondary,
      },
   },
   email: {
      info: config.contact.email.info,
      support: config.contact.email.support,
   },
   address: {
      line1: config.contact.address.line1,
      line2: config.contact.address.line2,
      city: config.contact.address.city,
      state: config.contact.address.state,
      postalCode: config.contact.address.postalCode,
      country: config.contact.address.country,
   },
   social: {
      facebook: config.contact.social.facebook,
      twitter: config.contact.social.twitter,
      instagram: config.contact.social.instagram,
   },
   hours: {
      weekdays: config.contact.hours.weekdays,
      saturday: config.contact.hours.saturday,
      sunday: config.contact.hours.sunday,
   },
}

export default contactInfo
