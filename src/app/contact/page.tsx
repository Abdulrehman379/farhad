import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <div>
      <Navbar />
      <main className="px-8 py-20 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Contact <span className="text-primary">Us</span></h1>
        <p className="text-lg text-gray-700 mb-6">
          Reach out for <span className="text-primary font-semibold">collaboration</span> or <span className="text-primary font-semibold">projects</span>.
        </p>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Your Name" className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"/>
          <input type="email" placeholder="Your Email" className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"/>
          <textarea placeholder="Your Message" className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"></textarea>
          <button className="bg-primary text-white py-2 px-6 rounded hover:bg-indigo-600 transition">Send Message</button>
        </form>
      </main>
    </div>
  )
}
