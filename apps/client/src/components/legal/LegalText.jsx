import { Fragment } from "react";
import { Link } from "react-router-dom";

const linkClass =
  "font-medium text-blue-700 underline decoration-blue-300 underline-offset-2 hover:decoration-blue-700 dark:text-blue-300 dark:decoration-blue-700 dark:hover:decoration-blue-300";

export function Bullets({ children }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-blue-600 dark:marker:text-blue-400">
      {children}
    </ul>
  );
}

export function Lead({ children }) {
  return (
    <strong className="font-semibold text-slate-900 dark:text-white">
      {children}
    </strong>
  );
}

export function TextLink({ to, children }) {
  return (
    <Link to={to} className={linkClass}>
      {children}
    </Link>
  );
}

// **bold** or [label](target)
const INLINE = /(\*\*[^*\n]+\*\*|\[[^\]\n]+\]\([^)\s]+\))/g;
const BULLET = /^\s*[-*•]\s+/;

function InlineText({ text }) {
  return text.split(INLINE).map((part, index) => {
    const bold = part.match(/^\*\*([^*\n]+)\*\*$/);
    if (bold) return <Lead key={index}>{bold[1]}</Lead>;

    const link = part.match(/^\[([^\]\n]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const [, label, target] = link;
      // Only site pages, secure web links, email and phone; anything else
      // (such as javascript:) is shown as plain text.
      if (target.startsWith("/") && !target.startsWith("//")) {
        return (
          <TextLink key={index} to={target}>
            {label}
          </TextLink>
        );
      }
      if (/^(https:\/\/|mailto:|tel:)/i.test(target)) {
        const external = target.toLowerCase().startsWith("https://");
        return (
          <a
            key={index}
            href={target}
            className={linkClass}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          >
            {label}
          </a>
        );
      }
      return <Fragment key={index}>{label}</Fragment>;
    }

    return <Fragment key={index}>{part}</Fragment>;
  });
}

/**
 * Text written in the admin panel. A blank line starts a new paragraph,
 * lines starting with "- " form a bullet list, **text** is bold and
 * [text](/page) is a link. Everything else is shown as plain text.
 */
export function RichText({ text }) {
  const blocks = [];
  for (const line of text.replace(/\r\n?/g, "\n").split("\n")) {
    const isBullet = BULLET.test(line);
    const last = blocks.at(-1);
    if (!line.trim()) {
      blocks.push(null); // paragraph break
    } else if (last && last.bullet === isBullet) {
      last.lines.push(isBullet ? line.replace(BULLET, "") : line.trim());
    } else {
      blocks.push({
        bullet: isBullet,
        lines: [isBullet ? line.replace(BULLET, "") : line.trim()],
      });
    }
  }

  return blocks.filter(Boolean).map((block, index) =>
    block.bullet ? (
      <Bullets key={index}>
        {block.lines.map((line, lineIndex) => (
          <li key={lineIndex}>
            <InlineText text={line} />
          </li>
        ))}
      </Bullets>
    ) : (
      <p key={index}>
        {block.lines.map((line, lineIndex) => (
          <Fragment key={lineIndex}>
            {lineIndex > 0 && <br />}
            <InlineText text={line} />
          </Fragment>
        ))}
      </p>
    )
  );
}
