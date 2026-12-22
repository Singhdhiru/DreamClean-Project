// Starting text for the editable website pages. The website shows its own
// built-in copy of this text until the admin saves an edited version, so
// keep the two in step when changing the wording.
//
// Formatting in section text:
//   a blank line starts a new paragraph
//   lines starting with "- " make a bullet list
//   **bold text**
//   [link text](/contact) — links may start with /, https://, mailto: or tel:

export const defaultPages = {
  "privacy-policy": {
    title: "Privacy Policy",
    summary:
      "How Dream Cleaners collects, uses and protects the personal details of customers and domestic workers.",
    sections: [
      {
        heading: "About this policy",
        body: `Dream Cleaners (“we”, “us”) runs this website and provides domestic staffing and cleaning services in Mumbai. This policy explains what personal data we collect, why we collect it, who we share it with and the choices you have.

We follow the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000. By sending us your details through this website, by phone or on WhatsApp, you agree to us using them as described here. If you do not agree, please do not share your details.`,
      },
      {
        heading: "Information we collect",
        body: `We only ask for what we need to help you:

- **When you book a service:** your name, mobile number, email address, city and locality, the services you need, your preferred working hours and your salary budget.
- **When you send an enquiry:** your name and mobile number, and the service, area and message you choose to share.
- **When you register as a worker:** your name, mobile number, email address, Aadhaar number, pincode, locality and the kinds of work you can do.
- **When you call, WhatsApp or email us:** your number or email address and what you tell us.
- **When you visit the website:** our hosting providers automatically record basic technical details such as your IP address, browser type and the pages you open, to keep the site secure and working.

We do not take payments on this website, so we never collect card or bank details here.`,
      },
      {
        heading: "How we use your information",
        body: `- To call you back and answer your enquiry.
- To find suitable staff for your home or office, and arrange interviews and joining.
- To verify the identity and background of workers before we place them.
- To update you about your booking or registration by phone, SMS, WhatsApp or email.
- To handle replacements, complaints and feedback.
- To improve our services and keep this website secure.
- To meet our legal duties, such as keeping tax records or answering lawful requests from the police or courts.

We do not use your information for anything unrelated to these purposes. We will only send you offers if you agree to receive them, and you can ask us to stop at any time.`,
      },
      {
        heading: "Aadhaar and identity details",
        body: "We ask workers for their Aadhaar number only to confirm who they are and, where needed, for police verification. This helps keep the homes we serve safe. We never publish your Aadhaar number or share it with customers. Only authorised members of our team can see it, and we give it to the police or other authorities only when the law requires us to.",
      },
      {
        heading: "Who we share it with",
        body: `We do not sell or rent your personal data to anyone.

- **Customers and workers:** to arrange a placement, we give the worker the customer’s name, area and contact number, and we give the customer the worker’s name, contact number and experience. Aadhaar numbers are never shared.
- **Service providers:** companies that host our website and store our data for us. They may only use it to provide that service to us. Some of them may store data on servers outside India.
- **Google Maps and WhatsApp:** the map on our Contact page is provided by Google, and our chat button opens WhatsApp, which is run by Meta. When you use them, Google or Meta handle your information under their own privacy policies.
- **Authorities:** when the law, a court order or a lawful request from the government or police requires it.`,
      },
      {
        heading: "Cookies and local storage",
        body: "This website does not use advertising or tracking cookies. It saves your light or dark theme choice in your browser, and keeps a copy of our services and photos so pages open faster. The Google Map on our Contact page may set its own cookies when it loads.",
      },
      {
        heading: "How long we keep it",
        body: "We keep your information only for as long as we need it for the purposes above: for example, while a booking or placement is active, and for a reasonable time afterwards to handle replacements, complaints or disputes. Some records must be kept longer by law, such as tax and accounting records. When we no longer need your information, we delete it or remove the details that identify you.",
      },
      {
        heading: "How we protect it",
        body: "Our website uses a secure (HTTPS) connection, and only authorised members of our team can see your details, after signing in with a password. We follow reasonable security practices as required by the Information Technology Act, 2000. No system is completely secure, but if a breach affects your personal data, we will inform you and the Data Protection Board of India as the law requires.",
      },
      {
        heading: "Your rights",
        body: `Under the Digital Personal Data Protection Act, 2023, you can ask us to:

- Give you a summary of the personal data we hold about you and how we use it.
- Correct, complete or update your details.
- Delete your details, once we no longer need them and the law does not require us to keep them.
- Stop using your details by withdrawing your consent. This does not affect anything we did before, but we may not be able to continue your booking or registration.
- Let a person you nominate use these rights for you if you die or become unable to.

To use any of these rights, contact us using the details below. We may ask you to confirm your identity first, and we will reply within 30 days. If you are not satisfied with our reply, you can complain to the Data Protection Board of India.`,
      },
      {
        heading: "Children",
        body: "Our website and services are meant for adults. We do not knowingly collect personal data from anyone under 18, and we do not register or place workers under 18. If you tell us about your child’s needs, for example when booking a nanny, we use that only to find suitable staff. If you think a child has shared their details with us, please contact us and we will delete them.",
      },
      {
        heading: "Changes to this policy",
        body: "We may update this policy when our services or the law change. If we make important changes, we will show a notice on this website.",
      },
      {
        heading: "Contact and grievance officer",
        body: "For any question, request or complaint about your personal data, contact our grievance officer using the details below. You can also [visit our Contact page](/contact).",
      },
    ],
  },

  "terms-and-conditions": {
    title: "Terms & Conditions",
    summary:
      "The terms for using the Dream Cleaners website and for booking staff or registering as a worker with us.",
    sections: [
      {
        heading: "About these terms",
        body: `These terms apply when you use this website or the services of Dream Cleaners (“we”, “us”). By using the website, sending an enquiry, booking a service or registering as a worker, you agree to these terms and to our [Privacy Policy](/privacy-policy).

If you do not agree, please do not use our website or services.`,
      },
      {
        heading: "Our services",
        body: `We help households and businesses in Mumbai find domestic and care staff, such as maids, cooks, nannies, japa maids, elderly and patient caregivers, nursing staff and drivers. We also provide home and office cleaning.

The services on this website describe what we usually offer. Availability depends on your area, the hours you need and the staff available at the time.`,
      },
      {
        heading: "Enquiries and bookings",
        body: `- Sending a form on this website is a request, not a confirmed booking. A booking is confirmed only when our team confirms it with you by phone, WhatsApp or email.
- You must be at least 18 years old and give correct, complete details.
- We may decline a request, for example if we cannot find suitable staff for your area or the details you gave are not correct.`,
      },
      {
        heading: "Charges and payments",
        body: `Salaries and prices shown on this website are only a guide. Before your booking is confirmed, we will tell you the final charges, the worker’s salary, how and when payments are made, and the replacement and refund terms that apply. Charges may include taxes such as GST.

You agree to pay the agreed amounts on time. We do not accept payments through this website. Please pay only to payment details shared from our official numbers listed on this website, and tell us if anyone asks you to pay elsewhere in our name.`,
      },
      {
        heading: "Changes, cancellation and replacement",
        body: "If you need to change or cancel a booking, tell us as early as possible by phone or WhatsApp. Any cancellation charge or refund depends on the terms agreed with you when the booking was confirmed. If a placed worker is not suitable or leaves, contact us and we will try to arrange a replacement under those terms.",
      },
      {
        heading: "Your responsibilities as a customer",
        body: `- Treat staff with respect, and give them a safe place to work, drinking water, access to a toilet and reasonable rest breaks.
- Ask staff to do only the work that was agreed, and never anything unsafe or illegal.
- Keep cash, jewellery and other valuables secure.
- Tell us promptly about any problem.

Abuse or harassment of any kind is not accepted. If it happens, we will withdraw our staff immediately and may report it to the police.`,
      },
      {
        heading: "For domestic workers",
        body: `- Registering with us does not guarantee work. We will contact you when a suitable job is available.
- You must be at least 18 years old and give true details. We will verify your identity before placing you.
- Respect the customer’s home, privacy and belongings, and do the work that was agreed.
- If you are mistreated or feel unsafe at work, tell us immediately.`,
      },
      {
        heading: "Staff verification",
        body: "We check the identity of every worker and take reasonable steps to check their background and references before placing them. However, we cannot guarantee how any person will behave. Please supervise new staff in the first few days, keep valuables secure and report any concern to us straight away.",
      },
      {
        heading: "Using this website",
        body: `- Do not submit false details, other people’s details without their permission, or anything unlawful.
- Do not try to disrupt, damage or gain unauthorised access to the website or its data.
- The text, logo and design of this website belong to us or are used with permission. Please do not copy them without our written consent.

The website links to services run by others, such as Google Maps, WhatsApp, Facebook and Instagram. We are not responsible for their content or how they work.`,
      },
      {
        heading: "Limits of our liability",
        body: `We take reasonable care in providing our services. As far as the law allows, we are not responsible for indirect losses, or for loss or damage caused by the independent actions of workers, customers or other people. Our total liability for any booking will not be more than the service charges you paid us for that booking.

Nothing in these terms limits a liability that cannot be limited under Indian law, or your rights under the Consumer Protection Act, 2019.`,
      },
      {
        heading: "Governing law and disputes",
        body: "These terms are governed by the laws of India. If you have a complaint, please contact us first and we will try to resolve it. Subject to your rights as a consumer, the courts in Mumbai, Maharashtra will have jurisdiction over any dispute.",
      },
      {
        heading: "Changes to these terms",
        body: "We may update these terms when our services or the law change. The terms in force when your booking was confirmed apply to that booking.",
      },
      {
        heading: "Contact us",
        body: "Questions about these terms? Get in touch using the details below.",
      },
    ],
  },
};
