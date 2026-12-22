import { useEditedPage } from "../../hooks/useSiteContent.js";
import { legalInfo, whoWeAre } from "./legalInfo.js";
import LegalPage, {
  Bullets,
  Lead,
  LegalContactCard,
  TextLink,
} from "./LegalPage";

const { brand, city, officer } = legalInfo;

const contactHeading = officer
  ? `${officer}, Grievance Officer`
  : "Grievance Officer";

const sections = [
  {
    id: "about",
    title: "About this policy",
    body: (
      <>
        <p>
          {whoWeAre()} (“we”, “us”) runs this website and provides domestic
          staffing and cleaning services in {city}. This policy explains what
          personal data we collect, why we collect it, who we share it with and
          the choices you have.
        </p>
        <p>
          We follow the Digital Personal Data Protection Act, 2023 and the
          Information Technology Act, 2000. By sending us your details through
          this website, by phone or on WhatsApp, you agree to us using them as
          described here. If you do not agree, please do not share your details.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>We only ask for what we need to help you:</p>
        <Bullets>
          <li>
            <Lead>When you book a service:</Lead> your name, mobile number,
            email address, city and locality, the services you need, your
            preferred working hours and your salary budget.
          </li>
          <li>
            <Lead>When you send an enquiry:</Lead> your name and mobile number,
            and the service, area and message you choose to share.
          </li>
          <li>
            <Lead>When you register as a worker:</Lead> your name, mobile
            number, email address, Aadhaar number, pincode, locality and the
            kinds of work you can do.
          </li>
          <li>
            <Lead>When you call, WhatsApp or email us:</Lead> your number or
            email address and what you tell us.
          </li>
          <li>
            <Lead>When you visit the website:</Lead> our hosting providers
            automatically record basic technical details such as your IP
            address, browser type and the pages you open, to keep the site
            secure and working.
          </li>
        </Bullets>
        <p>
          We do not take payments on this website, so we never collect card or
          bank details here.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use your information",
    body: (
      <>
        <Bullets>
          <li>To call you back and answer your enquiry.</li>
          <li>
            To find suitable staff for your home or office, and arrange
            interviews and joining.
          </li>
          <li>
            To verify the identity and background of workers before we place
            them.
          </li>
          <li>
            To update you about your booking or registration by phone, SMS,
            WhatsApp or email.
          </li>
          <li>To handle replacements, complaints and feedback.</li>
          <li>To improve our services and keep this website secure.</li>
          <li>
            To meet our legal duties, such as keeping tax records or answering
            lawful requests from the police or courts.
          </li>
        </Bullets>
        <p>
          We do not use your information for anything unrelated to these
          purposes. We will only send you offers if you agree to receive them,
          and you can ask us to stop at any time.
        </p>
      </>
    ),
  },
  {
    id: "aadhaar",
    title: "Aadhaar and identity details",
    body: (
      <p>
        We ask workers for their Aadhaar number only to confirm who they are
        and, where needed, for police verification. This helps keep the homes we
        serve safe. We never publish your Aadhaar number or share it with
        customers. Only authorised members of our team can see it, and we give
        it to the police or other authorities only when the law requires us to.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>We do not sell or rent your personal data to anyone.</p>
        <Bullets>
          <li>
            <Lead>Customers and workers:</Lead> to arrange a placement, we give
            the worker the customer’s name, area and contact number, and we give
            the customer the worker’s name, contact number and experience.
            Aadhaar numbers are never shared.
          </li>
          <li>
            <Lead>Service providers:</Lead> companies that host our website and
            store our data for us. They may only use it to provide that service
            to us. Some of them may store data on servers outside India.
          </li>
          <li>
            <Lead>Google Maps and WhatsApp:</Lead> the map on our Contact page
            is provided by Google, and our chat button opens WhatsApp, which is
            run by Meta. When you use them, Google or Meta handle your
            information under their own privacy policies.
          </li>
          <li>
            <Lead>Authorities:</Lead> when the law, a court order or a lawful
            request from the government or police requires it.
          </li>
        </Bullets>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    body: (
      <p>
        This website does not use advertising or tracking cookies. It saves your
        light or dark theme choice in your browser, and keeps a copy of our
        services and photos so pages open faster. The Google Map on our Contact
        page may set its own cookies when it loads.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep your information only for as long as we need it for the purposes
        above: for example, while a booking or placement is active, and for a
        reasonable time afterwards to handle replacements, complaints or
        disputes. Some records must be kept longer by law, such as tax and
        accounting records. When we no longer need your information, we delete
        it or remove the details that identify you.
      </p>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <p>
        Our website uses a secure (HTTPS) connection, and only authorised
        members of our team can see your details, after signing in with a
        password. We follow reasonable security practices as required by the
        Information Technology Act, 2000. No system is completely secure, but if
        a breach affects your personal data, we will inform you and the Data
        Protection Board of India as the law requires.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>
          Under the Digital Personal Data Protection Act, 2023, you can ask us
          to:
        </p>
        <Bullets>
          <li>
            Give you a summary of the personal data we hold about you and how we
            use it.
          </li>
          <li>Correct, complete or update your details.</li>
          <li>
            Delete your details, once we no longer need them and the law does
            not require us to keep them.
          </li>
          <li>
            Stop using your details by withdrawing your consent. This does not
            affect anything we did before, but we may not be able to continue
            your booking or registration.
          </li>
          <li>
            Let a person you nominate use these rights for you if you die or
            become unable to.
          </li>
        </Bullets>
        <p>
          To use any of these rights, contact us using the details below. We may
          ask you to confirm your identity first, and we will reply within 30
          days. If you are not satisfied with our reply, you can complain to the
          Data Protection Board of India.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Our website and services are meant for adults. We do not knowingly
        collect personal data from anyone under 18, and we do not register or
        place workers under 18. If you tell us about your child’s needs, for
        example when booking a nanny, we use that only to find suitable staff.
        If you think a child has shared their details with us, please contact us
        and we will delete them.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy when our services or the law change. If we
        make important changes, we will show a notice on this website.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact and grievance officer",
    body: (
      <>
        <p>
          For any question, request or complaint about your personal data,
          contact our grievance officer. You can also{" "}
          <TextLink to="/contact">visit our Contact page</TextLink>.
        </p>
        <LegalContactCard heading={contactHeading} />
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  // Text edited in the admin panel, if any; otherwise the text above.
  const edited = useEditedPage("privacy-policy");
  return (
    <LegalPage
      edited={edited}
      contactHeading={contactHeading}
      title="Privacy Policy"
      summary={`How ${brand} collects, uses and protects the personal details of customers and domestic workers.`}
      sections={sections}
      related={{ to: "/terms-and-conditions", label: "Terms & Conditions" }}
    />
  );
}
