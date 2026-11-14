import { rootRouteId, useRouteContext, useRouter } from "@tanstack/react-router";
import { useCallback } from "react";

import { getContent } from "@/content";
import { saveLocale, type Locale } from "@/lib/locale";
import { ui } from "@/lib/ui-strings";
import { lmsStrings } from "@/lms/strings";

// Translated text has a different length, so without this a language switch moves the reader
// to another part of a long lesson. Returns a callback that restores the same spot.
function rememberReadingPosition() {
  const middle = window.innerHeight / 2;
  const above = [...document.querySelectorAll("section[id]")].filter(
    (item) => item.getBoundingClientRect().top <= middle,
  );
  // Sections can nest, so take the innermost one under the middle of the screen.
  const section = above.reverse().find((item) => item.getBoundingClientRect().bottom >= middle) ?? above[0];
  if (!section) return () => {};

  const before = section.getBoundingClientRect();
  const progress = -before.top / before.height;
  return () => {
    const after = section.getBoundingClientRect();
    window.scrollBy({ top: after.top + progress * after.height, behavior: "instant" });
  };
}

export function useI18n() {
  const router = useRouter();
  const locale: Locale = useRouteContext({
    from: rootRouteId,
    select: (context) => context.locale,
  });

  const setLocale = useCallback(
    (next: Locale) => {
      saveLocale(next);
      const restorePosition = rememberReadingPosition();
      // Re-runs beforeLoad, loaders and head, so page content and titles switch together.
      void router.invalidate().then(() => requestAnimationFrame(restorePosition));
    },
    [router],
  );

  return { locale, setLocale, t: ui[locale], lms: lmsStrings[locale], content: getContent(locale) };
}
