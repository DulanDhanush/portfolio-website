import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        {/* Upcoming sections */}
        <section id="about" className="min-h-screen px-6 py-32">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-4xl font-bold">
              About <span className="text-primary">Me.</span>
            </h2>
          </div>
        </section>

        <section id="skills" className="min-h-screen px-6 py-32">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-4xl font-bold">
              Technical <span className="text-primary">Skills.</span>
            </h2>
          </div>
        </section>

        <section id="projects" className="min-h-screen px-6 py-32">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-4xl font-bold">
              Featured <span className="text-primary">Projects.</span>
            </h2>
          </div>
        </section>

        <section id="experience" className="min-h-screen px-6 py-32">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-4xl font-bold">
              Experience & <span className="text-primary">Leadership.</span>
            </h2>
          </div>
        </section>

        <section id="contact" className="min-h-screen px-6 py-32">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-4xl font-bold">
              Get In <span className="text-primary">Touch.</span>
            </h2>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
