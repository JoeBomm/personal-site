import Header from "@/components/Header"
import About from "@/components/About"
import Projects from "@/components/Projects"

export default function Home() {
  return (
    <>
      <Header />
      <div id="top" className="flex flex-col items-center px-6 py-16">
        <main className="flex flex-col items-center gap-20 w-full">
          <About />
          <Projects />
        </main>
      </div>
    </>
  );
}
