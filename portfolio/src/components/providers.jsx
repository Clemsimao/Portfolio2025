"use client";

import { ThemeProvider } from "next-themes";

// Le ThemeProvider est rendu d'emblee : son script anti-flash part avec le HTML du serveur
// et pose le theme avant le premier affichage. (Le monter apres coup provoquait l'erreur
// React « Encountered a script tag while rendering React component ».)
// suppressHydrationWarning est pose sur <html> dans layout.js.
export function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
