import Navbar from "../components/Navbar";

export default function Services() {
  return (
    <div>
      <Navbar />
      <main className="px-8 py-20 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Our <span className="text-primary">Services</span></h1>
        <ul className="list-disc pl-5 text-gray-700 space-y-3">
          <li><span className="text-primary font-semibold">Web Development</span> using modern tools.</li>
          <li><span className="text-primary font-semibold">UI/UX Design</span> for stunning interfaces.</li>
          <li><span className="text-primary font-semibold">Consulting</span> to grow your business.</li>
        </ul>
      </main>
    </div>
  )
}
