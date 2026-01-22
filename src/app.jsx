import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { Sobre } from "@/sections/Sobre";
import { Projetos } from "@/sections/Projetos";
import { Experiencia } from "@/sections/Experiencia";
import { Contato } from "@/sections/Contato";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Sobre />
        <Projetos />
        <Experiencia />
        <Contato />
      </main>
    </div>
  );
}

export default App;
