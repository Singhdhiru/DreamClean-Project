const linkClass =
  "font-medium underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300";

function NewTabLink({ href, children }) {
  // Opens in a new tab so a half-filled form is not lost.
  return (
    <a href={href} target="_blank" rel="noopener" className={linkClass}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** "By sending this, you agree to our Terms and Privacy Policy." */
export default function ConsentNote({
  action = "submitting",
  children,
  className,
}) {
  return (
    <p className={className}>
      {children}
      {children && " "}
      By {action}, you agree to our{" "}
      <NewTabLink href="/terms-and-conditions">Terms</NewTabLink> and{" "}
      <NewTabLink href="/privacy-policy">Privacy Policy</NewTabLink>.
    </p>
  );
}
