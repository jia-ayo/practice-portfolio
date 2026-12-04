import "../styles/globals.css";
import "../styles/story.css";
import { useEffect } from "react";

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return <Component {...pageProps} />;
}

export default MyApp;
