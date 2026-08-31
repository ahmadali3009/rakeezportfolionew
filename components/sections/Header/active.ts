"use client";

import { useEffect, useSyncExternalStore } from "react";
import { LANDMARKS, type SectionId } from "@/data/sections";

/* ===========================================================================
   THE ACTIVE LANDMARK — one observation, two readers.

   The guide word and the nav both answer "where is the reader", and until now
   only the guide word actually looked. The nav read window.location.hash, so
   after a scroll to contact the amber rule was still under HOME while the
   guide word two columns away correctly printed § 06 CONTACT. NavBar's comment
   argued that a nav which also tracked the scroll would be a SECOND
   scroll-progress affordance and that the two would disagree at every section
   boundary. The first half was right; the second was solved the wrong way
   round. Freezing one of two indicators does not stop them disagreeing — it
   guarantees it, permanently, everywhere below the fold.

   They cannot disagree if there is only one observation. This module holds it
   and both components subscribe. The nav shows the REGION and the guide word
   shows the SECTION, so the nav is the coarser reading of the same number and
   is always an ancestor of it, never a contradiction of it.

   THIS IS DECORATION, AND ONLY DECORATION. Every nav link is a real anchor to
   a real fragment and works with this file dead. Nothing here gates content:
   the rule the site nearly shipped a bug against is that a rest state must BE
   the visible state, and the rest state here is the first landmark, printed
   server-side.
   =========================================================================== */

/**
 * The band runs from the chrome's own height plus its rule down to 45% of the
 * viewport, and the LAST landmark intersecting it wins: a long section whose
 * head has already passed the rule keeps the guide word until the next head
 * crosses. 47px is the 46px strip plus its 1px rule.
 */
const BAND = "-47px 0px -45% 0px";

let active: SectionId = LANDMARKS[0].id;
const listeners = new Set<() => void>();

/* Ref-counted, because both readers mount and either may unmount first. One
   observer for the document, torn down when the last reader leaves. */
let observer: IntersectionObserver | null = null;
let readers = 0;
const seen = new Set<string>();

function emit(next: SectionId) {
  if (next === active) return;
  active = next;
  for (const listener of listeners) listener();
}

function start() {
  readers += 1;
  if (observer) return;

  const targets = LANDMARKS.map((l) => document.getElementById(l.id)).filter(
    (el): el is HTMLElement => el !== null,
  );
  if (targets.length === 0) return;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) seen.add(entry.target.id);
        else seen.delete(entry.target.id);
      }
      for (let i = LANDMARKS.length - 1; i >= 0; i--) {
        if (seen.has(LANDMARKS[i].id)) {
          emit(LANDMARKS[i].id);
          return;
        }
      }
    },
    { rootMargin: BAND, threshold: 0 },
  );

  for (const el of targets) observer.observe(el);
}

function stop() {
  readers -= 1;
  if (readers > 0 || !observer) return;
  observer.disconnect();
  observer = null;
  seen.clear();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getSnapshot = (): SectionId => active;

/* Static export: the server has no layout, so it prints the first landmark and
   the first observer callback after hydration corrects it. */
const getServerSnapshot = (): SectionId => LANDMARKS[0].id;

export function useActiveLandmark(): SectionId {
  useEffect(() => {
    start();
    return stop;
  }, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
