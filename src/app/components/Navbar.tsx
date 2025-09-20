import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center">
      <div className="text-2xl font-bold text-primary">MyWebsite</div>
      <div className="space-x-6">
        <Link href="/" className="hover:text-primary transition">Home</Link>
        <Link href="/about" className="hover:text-primary transition">About</Link>
        <Link href="/services" className="hover:text-primary transition">Services</Link>
        <Link href="/contact" className="hover:text-primary transition">Contact</Link>
      </div>
    </nav>
  )
}
