import { useState } from "react";
import Head from "next/head";
import Loader from "../components/story/Loader";
import Nav from "../components/story/Nav";
import Hero from "../components/story/Hero";
import Origin from "../components/story/Origin";
import Chain from "../components/story/Chain";
import Craft from "../components/story/Craft";
import Toolkit from "../components/story/Toolkit";
import Contact from "../components/story/Contact";

export default function Home() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Head>
        <title>Joshua Ilori — Software Engineer & Team Lead</title>
        <meta
          name="description"
          content="Joshua Ilori builds systems people can trust: cloud infrastructure, AI environments, smart contracts, full-stack products and the teams that ship them."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0a0b" />
      </Head>

      <Loader onDone={() => setReady(true)} />

      <div className="story">
        <div className="grain" aria-hidden="true" />
        <Nav ready={ready} />
        <main>
          <Hero ready={ready} />
          <Origin />
          <Chain />
          <Craft />
          <Toolkit />
        </main>
        <Contact />
      </div>
    </>
  );
}
