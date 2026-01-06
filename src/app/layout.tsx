import type { Metadata } from "next";
import type { PropsWithChildren } from "react";
import { Manrope } from "next/font/google";

import ThemeProvider from "theme/ThemeProvider";
import Progress from "components/Progress";
import ScrollCue from "components/ScrollCue";
import PageProgress from "components/common/PageProgress";

import "animate.css";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";

import "plyr-react/plyr.css";

import "glightbox/dist/css/glightbox.css";

import "plugins/scrollcue/scrollCue.css";

import "assets/scss/style.scss";

const manrope = Manrope({
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Codex Outsourcing Solutions - Ingénierie logicielle offshore en Tunisie",
  description: "CXS est une société spécialisée dans le développement logiciel sur mesure et l'externalisation IT. Nous accompagnons les entreprises internationales dans leurs projets digitaux."
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body className={manrope.className}>
        <ThemeProvider>{children}</ThemeProvider>

        <ScrollCue />

        <PageProgress />

        <Progress />
      </body>
    </html>
  );
}
