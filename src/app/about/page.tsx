import Navbar from "../components/Navbar";

export default function About() {
  return (
    <div>
      <Navbar />
      <main className="px-8 py-20 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">About <span className="text-primary">Us</span></h1>
        <p className="text-lg text-gray-700 leading-relaxed">
          We are a team of passionate developers creating <span className="text-primary font-semibold">beautiful</span> and <span className="text-primary font-semibold">modern</span> web experiences.
        </p>
      </main>
    </div>
  )
}
