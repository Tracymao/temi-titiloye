"use client";

import { useEffect, useState } from "react";

import { LoadingScreen } from "@/components/loading/loading-screen";
import { Navbar } from "@/components/navigation/navbar";
import { Hero } from "@/components/hero/hero";
import { About } from "@/components/about/about";
import { Experience } from "@/components/experience/experience";
import { FeaturedProjects } from "@/components/projects/featured-projects";
import { TechStack } from "@/components/tech-stack/tech-stack";
import { Process } from "@/components/process/process";
import { CTA } from "@/components/contact/cta";
import { Contact } from "@/components/contact/contact";
import { Footer } from "@/components/footer/footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen loading={loading} />

      {!loading && (
        <>
          <Navbar />
          <Hero />
          <About />
          <Experience />
          <FeaturedProjects />
          <TechStack />
          <Process />
          <CTA />
          <Contact />
          <Footer />
        </>
      )}
    </>
  );
}