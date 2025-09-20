import Navbar from "../app/components/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <main className="flex flex-col items-center justify-center h-screen text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Welcome to <span className="text-primary">MyWebsite</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 max-w-2xl">
          We provide <span className="text-primary font-semibold">modern</span> solutions for your business.
        </p>
      </main>
    </div>
  )
}
