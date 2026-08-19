// app/layout.js
import "../assets/styles/globals.css";
import "../assets/styles/custom.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "yet-another-react-lightbox/styles.css";
import ClientLayout from "./ClientLayout"; 

export const metadata = {
  title: "DMPA Ayurveda | Natural Ayurvedic Wellness & Healing",
  description:
    "Discover DMPA Ayurveda for authentic Ayurvedic wellness, natural healing, holistic health and traditional Ayurvedic care.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
       <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/Rohit0035/common@main/style.css"
        />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
