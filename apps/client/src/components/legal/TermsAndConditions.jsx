import { useEditedPage } from "../../hooks/useSiteContent.js";
import { legalInfo, whoWeAre } from "./legalInfo.js";
import LegalPage, { Bullets, LegalContactCard, TextLink } from "./LegalPage";

const { brand, city } = legalInfo;

const sections = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <>
        <p>
          These terms apply when you use this website or the services of{" "}
          {whoWeAre()} (“we”, “us”). By using the website, sending an enquiry,
          booking a service or registering as a worker, you agree to these terms
          and to our <TextLink to="/privacy-policy">Privacy Policy</TextLink>.
        </p>
        <p>If you do not agree, please do not use our website or services.</p>
      </>
    ),
  },
  {
    id: "our-services",
    title: "Our services",
    body: (
      <>
        <p>
          We help households and businesses in {city} find domestic and care
          staff, such as maids, cooks, nannies, japa maids, elderly and patient
          caregivers, nursing staff and drivers. We also provide home and office
          cleaning.
        </p>
        <p>
          The services on this website describe what we usually offer.
          Availability depends on your area, the hours you need and the staff
          available at the time.
        </p>
      </>
    ),
  },
  {
    id: "enquiries-and-bookings",
    title: "Enquiries and bookings",
    body: (
      <Bullets>
        <li>
          Sending a form on this website is a request, not a confirmed booking.
          A booking is confirmed only when our team confirms it with you by
          phone, WhatsApp or email.
        </li>
        <li>
          You must be at least 18 years old and give correct, complete details.
        </li>
        <li>
          We may decline a request, for example if we cannot find suitable staff
          for your area or the details you gave are not correct.
        </li>
      </Bullets>
    ),
  },
  {
    id: "charges",
    title: "Charges and payments",
    body: (
      <>
        <p>
          Salaries and prices shown on this website are only a guide. Before
          your booking is confirmed, we will tell you the final charges, the
          worker’s salary, how and when payments are made, and the replacement
          and refund terms that apply. Charges may include taxes such as GST.
        </p>
        <p>
          You agree to pay the agreed amounts on time. We do not accept payments
          through this website. Please pay only to payment details shared from
          our official numbers listed on this website, and tell us if anyone
          asks you to pay elsewhere in our name.
        </p>
      </>
    ),
  },
  {
    id: "changes-and-cancellation",
    title: "Changes, cancellation and replacement",
    body: (
      <p>
        If you need to change or cancel a booking, tell us as early as possible
        by phone or WhatsApp. Any cancellation charge or refund depends on the
        terms agreed with you when the booking was confirmed. If a placed worker
        is not suitable or leaves, contact us and we will try to arrange a
        replacement under those terms.
      </p>
    ),
  },
  {
    id: "customer-responsibilities",
    title: "Your responsibilities as a customer",
    body: (
      <>
        <Bullets>
          <li>
            Treat staff with respect, and give them a safe place to work,
            drinking water, access to a toilet and reasonable rest breaks.
          </li>
          <li>
            Ask staff to do only the work that was agreed, and never anything
            unsafe or illegal.
          </li>
          <li>Keep cash, jewellery and other valuables secure.</li>
          <li>Tell us promptly about any problem.</li>
        </Bullets>
        <p>
          Abuse or harassment of any kind is not accepted. If it happens, we
          will withdraw our staff immediately and may report it to the police.
        </p>
      </>
    ),
  },
  {
    id: "for-workers",
    title: "For domestic workers",
    body: (
      <Bullets>
        <li>
          Registering with us does not guarantee work. We will contact you when
          a suitable job is available.
        </li>
        <li>
          You must be at least 18 years old and give true details. We will
          verify your identity before placing you.
        </li>
        <li>
          Respect the customer’s home, privacy and belongings, and do the work
          that was agreed.
        </li>
        <li>
          If you are mistreated or feel unsafe at work, tell us immediately.
        </li>
      </Bullets>
    ),
  },
  {
    id: "verification",
    title: "Staff verification",
    body: (
      <p>
        We check the identity of every worker and take reasonable steps to check
        their background and references before placing them. However, we cannot
        guarantee how any person will behave. Please supervise new staff in the
        first few days, keep valuables secure and report any concern to us
        straight away.
      </p>
    ),
  },
  {
    id: "using-this-website",
    title: "Using this website",
    body: (
      <>
        <Bullets>
          <li>
            Do not submit false details, other people’s details without their
            permission, or anything unlawful.
          </li>
          <li>
            Do not try to disrupt, damage or gain unauthorised access to the
            website or its data.
          </li>
          <li>
            The text, logo and design of this website belong to us or are used
            with permission. Please do not copy them without our written
            consent.
          </li>
        </Bullets>
        <p>
          The website links to services run by others, such as Google Maps,
          WhatsApp, Facebook and Instagram. We are not responsible for their
          content or how they work.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Limits of our liability",
    body: (
      <>
        <p>
          We take reasonable care in providing our services. As far as the law
          allows, we are not responsible for indirect losses, or for loss or
          damage caused by the independent actions of workers, customers or
          other people. Our total liability for any booking will not be more
          than the service charges you paid us for that booking.
        </p>
        <p>
          Nothing in these terms limits a liability that cannot be limited under
          Indian law, or your rights under the Consumer Protection Act, 2019.
        </p>
      </>
    ),
  },
  {
    id: "law-and-disputes",
    title: "Governing law and disputes",
    body: (
      <p>
        These terms are governed by the laws of India. If you have a complaint,
        please contact us first and we will try to resolve it. Subject to your
        rights as a consumer, the courts in Mumbai, Maharashtra will have
        jurisdiction over any dispute.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms when our services or the law change. The terms
        in force when your booking was confirmed apply to that booking.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>Questions about these terms? Get in touch:</p>
        <LegalContactCard heading={brand} />
      </>
    ),
  },
];

export default function TermsAndConditions() {
  // Text edited in the admin panel, if any; otherwise the text above.
  const edited = useEditedPage("terms-and-conditions");
  return (
    <LegalPage
      edited={edited}
      contactHeading={brand}
      title="Terms & Conditions"
      summary={`The terms for using the ${brand} website and for booking staff or registering as a worker with us.`}
      sections={sections}
      related={{ to: "/privacy-policy", label: "Privacy Policy" }}
    />
  );
}
