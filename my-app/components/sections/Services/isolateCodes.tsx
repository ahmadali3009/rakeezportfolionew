import { Fragment } from "react";

import { Code } from "@/components/type/Code";

/**
 * Isolate the Latin/numeric runs inside a translated Arabic string.
 *
 * Two of the twenty-one marginal notes carry Latin tokens that the translator
 * (correctly) left untranslated — `دعم فني 24/7` and `DevOps و CI/CD`. Global
 * build rule 2 requires every numeral and Latin token adjacent to Arabic to go
 * through <Code> (`<bdi dir="ltr">` + font-mono + tabular-nums): without the
 * isolate, the bidi algorithm is free to reorder a mixed run against a
 * neighbouring neutral, and without the mono the tokens set in Plex Arabic's
 * Latin, which is not the face the rest of the site's codes use.
 *
 * The dictionary string is never edited — it is only SPLIT, so no copy is
 * invented and a re-translation flows through untouched. Called only under
 * :lang(ar); in English the whole rail is already --f-mono via --f-label, so
 * wrapping there would be a no-op that reads as markup noise.
 */

/** A Latin/digit run, allowing `/ . & + -` to join it but never to end it. */
const LATIN_RUN = /[A-Za-z0-9](?:[A-Za-z0-9/.&+-]*[A-Za-z0-9])?/g;

export function isolateCodes(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let last = 0;

  for (const m of text.matchAll(LATIN_RUN)) {
    const at = m.index;
    if (at > last) parts.push(text.slice(last, at));
    parts.push(<Code key={at}>{m[0]}</Code>);
    last = at + m[0].length;
  }

  if (parts.length === 0) return text;
  if (last < text.length) parts.push(text.slice(last));

  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>{part}</Fragment>
      ))}
    </>
  );
}
