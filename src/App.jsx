import profile from "./assets/Jearina.jpg"
export default function App() {
  const projects = [
    {
      title: "Dashboard React",
      desc: "Interface analytique moderne avec graphiques dynamiques.",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f"
    },
    {
      title: "API Django",
      desc: "Backend sécurisé avec authentification REST.",
      img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c"
    },
    {
      title: "Prototype Figma",
      desc: "Design UX moderne mobile & desktop.",
      img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
    }
  ]

  return (
    <div className="bg-[#050816] min-h-screen text-white">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-12 py-6 border-b border-gray-800 sticky top-0 bg-[#050816]/90 backdrop-blur-md z-50">
        <h1 className="text-2xl font-bold text-purple-500">
          JM
        </h1>

        <div className="flex gap-8 text-gray-300">
          <a href="#about">À propos</a>
          <a href="#projects">Projets</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-12 py-28 flex flex-col md:flex-row items-center justify-between gap-16">

        <div className="max-w-xl">
          <p className="text-purple-400 mb-4">
            Bonjour, je suis
          </p>

          <h1 className="text-6xl font-bold mb-6">
            Jearina Malonga
          </h1>

          <h2 className="text-3xl text-gray-300 mb-6">
            Développeuse Web Full Stack
          </h2>

          <p className="text-gray-400 leading-8">
            Passionnée par React, Django, APIs modernes,
            interfaces dynamiques et solutions innovantes.
          </p>

          <button className="mt-8 bg-purple-600 px-8 py-4 rounded-xl hover:scale-105 transition">
            Voir mes projets
          </button>
        </div>

        <div className="w-80 h-80 rounded-full border-4 border-purple-500 overflow-hidden shadow-2xl">
          <img
            src={profile}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-12 py-24">
        <h2 className="text-4xl font-bold mb-8 text-purple-400">
          À propos
        </h2>

        <p className="text-gray-400 max-w-4xl leading-8">
          Étudiante passionnée par le développement web,
          l’électronique et les systèmes intelligents.
          Je conçois des applications modernes,
          performantes et intuitives.
        </p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-12 py-24">
        <h2 className="text-4xl font-bold mb-12 text-purple-400">
          Projets
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#0b1224] rounded-2xl overflow-hidden hover:scale-105 transition"
            >
              <img
                src={project.img}
                className="h-52 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400">
                  {project.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="px-12 py-24 text-center"
      >
        <h2 className="text-4xl font-bold text-purple-400 mb-8">
          Contact
        </h2>

        <p className="text-gray-400 mb-8">
          Disponible pour collaborer sur de nouveaux projets.
        </p>

        <button className="bg-purple-600 px-8 py-4 rounded-xl hover:scale-105 transition">
          Me contacter
        </button>
      </section>

    </div>
  )
}