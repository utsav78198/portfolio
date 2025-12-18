import { useState } from "react";

export default function App() {
  return (
    <div className="bg-gray-50 text-gray-900">
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </div>
  );
}

/* ---------- HERO ---------- */

function Hero() {
  return (
    <section className="py-24 text-center bg-black text-white">
      <h1 className="text-4xl font-bold">Utsav Makwana</h1>
      <p className="mt-3 text-lg">React Native Developer | Android & iOS</p>
      <p className="mt-2 text-gray-400">
        7+ Years Experience • 5+ Years React Native
      </p>
    </section>
  );
}

/* ---------- SKILLS ---------- */

function Skills() {
  const skills = [
    "React Native","JavaScript","TypeScript","Bluetooth (BLE)",
    "Android","iOS","SQLite","Barcode Scanner","Redux","REST APIs",
  ];

  return (
    <section className="py-16 text-center">
      <h2 className="text-3xl font-semibold mb-6">Skills</h2>
      <div className="flex flex-wrap justify-center gap-3">
        {skills.map((s) => (
          <span key={s} className="px-4 py-2 bg-white shadow rounded-full">
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------- PROJECTS ---------- */

function Projects() {
  const projects = [
    {
      title: "Panama – E-commerce App",
      desc: "E-commerce app with invoice & Bluetooth printer support.",
      tech: "React Native, Bluetooth",
      images: ["/panama-icon.png","/panama.jpg"],
    },
    {
      title: "Ted Eye – Bluetooth App",
      desc: "Detects TED devices and triggers alerts.",
      tech: "React Native, BLE",
      images: ["/Ted-eye-app-icon.png","/Ted-eye-app-1.jpg","/Ted-eye-app-2.jpg"],
    },
  ];

  return (
    <section className="py-20 bg-white">
      <h2 className="text-3xl font-semibold text-center mb-12">Projects</h2>
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}

/* ---------- PROJECT CARD ---------- */

function ProjectCard({ title, desc, tech, images }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-gray-50 rounded-xl shadow hover:-translate-y-2 transition p-6">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-gray-600 mt-2">{desc}</p>
        <p className="text-sm text-gray-500 mt-2">{tech}</p>

        <button
          onClick={() => setOpen(true)}
          className="mt-4 px-5 py-2 bg-black text-white rounded-lg"
        >
          View Project
        </button>
      </div>

      {open && <Carousel images={images} onClose={() => setOpen(false)} />}
    </>
  );
}

/* ---------- CAROUSEL MODAL ---------- */

function Carousel({ images, onClose }) {
  const [index, setIndex] = useState(0);

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl p-4 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[index]}
          className="h-[450px] rounded-lg"
          alt=""
        />

        {/* Controls */}
        {images.length > 1 && (
          <>
            <button
              onClick={() => setIndex((index - 1 + images.length) % images.length)}
              className="absolute left-2 top-1/2 bg-black text-white px-3 py-1 rounded-full"
            >
              ‹
            </button>
            <button
              onClick={() => setIndex((index + 1) % images.length)}
              className="absolute right-2 top-1/2 bg-black text-white px-3 py-1 rounded-full"
            >
              ›
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- EXPERIENCE ---------- */

function Experience() {
  return (
    <section className="py-16 text-center">
      <h2 className="text-3xl font-semibold mb-4">Experience</h2>
      <p>7+ Years in IT Industry</p>
      <p>5+ Years in React Native (Android & iOS)</p>
    </section>
  );
}

/* ---------- CONTACT ---------- */

function Contact() {
  return (
    <section className="py-20 bg-black text-white text-center">
      <h2 className="text-3xl font-semibold">Let’s Work Together</h2>
      <p className="mt-4 text-gray-400">
        Available for Freelance
      </p>
    </section>
  );
}
