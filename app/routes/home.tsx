import type { Route } from "./+types/home";
import { Hero } from "../components/Hero.tsx";
import { Music } from "../components/Music.tsx";
import { Geology } from "../components/Geology.tsx";
import { Brennand } from "../components/Brennand.tsx";
import { Landscape } from "../components/Landscape.tsx";
import { Footer } from "../components/Footer.tsx";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "A Geologia Cultural de Pernambuco" },
    { name: "description", content: "Uma jornada pela arte, música e paisagens de Pernambuco." },
  ];
}

export default function Home() {
  return (
    <div className="main-container">
      <Hero />
      <Music />
      <Geology />
      <Brennand />
      <Landscape />
      <Footer />
    </div>
  );
}