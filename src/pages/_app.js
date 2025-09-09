import "@/styles/globals.css";
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import '@fortawesome/fontawesome-free/css/all.min.css';
import { useEffect } from "react";
import Footer from "../components/Footer";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

export default function App({ Component, pageProps }) {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <>
      <Component {...pageProps} />
      <Footer />
    </>
  );
}
