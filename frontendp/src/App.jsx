import image1 from "./assets/backr.jpg";
import truelogojamesRemovebgPreview1 from "./assets/BusLogo.png";

const navigationItems = [
  { label: "About Me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const actionButtons = [
  {
    label: "Hire Me",
    href: "#contact",
    background:
      "bg-cyan-500 hover:bg-cyan-400",
    ariaLabel: "Hire James",
    download: true,
  },
  {
    label: "My Resume",
    href: "/MyRezume.pdf",
    background:
      "bg-green-500 hover:bg-green-400",
    ariaLabel: "View my Resume",
  },
];

export default function Desktop() {
  return (
    <main className="relative min-h-screen overflow-hidden">

      {/* ================= Background ================= */}

      <img
        src={image1}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-linear-to-r from-black/45 via-black/20 to-black/30"></div>

      {/* ================= Content ================= */}

      <div className="relative z-10 flex min-h-screen flex-col">

        {/* ================= Navigation ================= */}

<header className="fixed top-6 left-1/2 z-50 w-[95%] max-w-7xl -translate-x-1/2">

  <div className="flex items-center justify-between rounded-3xl border border-white/20 bg-white/10 px-8 py-4 shadow-2xl backdrop-blur-2xl">

    {/* Logo */}

    <a
      href="#home"
      className="transition duration-300 hover:scale-105"
    >
      <img
        src={truelogojamesRemovebgPreview1}
        alt="James Logo"
        className="h-16 w-auto"
      />
    </a>

    {/* Navigation */}

    <nav>

      <ul className="hidden lg:flex items-center gap-3">

        {navigationItems.map((item) => (

          <li key={item.label}>

            <a
              href={item.href}
              className="
                rounded-xl
                px-5
                py-3
                text-lg
                font-semibold
                text-white
                transition-all
                duration-300
                hover:bg-white/15
                hover:text-cyan-300
                hover:shadow-lg
              "
            >
              {item.label}
            </a>

          </li>

        ))}

      </ul>

    </nav>

    {/* Resume */}

    <a
      href="/MyRezume.pdf"
      className="
        hidden
        lg:inline-flex
        items-center
        rounded-xl
        bg-cyan-500
        px-6
        py-3
        font-semibold
        text-white
        shadow-lg
        transition-all
        duration-300
        hover:bg-cyan-400
        hover:-translate-y-1
        hover:scale-105
      "
      target="_blank"
      rel="noopener noreferrer"
    >
      Resume
    </a>

  </div>

</header>

        {/* ================= Hero ================= */}

 <section
  id="about"
  className="flex min-h-screen items-center pt-36 pb-10"
>

  <div className="mx-auto w-[95%] max-w-7xl">

    <div
      className="
        w-full
        rounded-3xl
        border
        border-white/20
        bg-white/10
        backdrop-blur-xl
        shadow-2xl
        p-12
        lg:p-16
      "
    >

      <p className="mb-6 text-lg uppercase tracking-[0.35em] text-cyan-300">
        Welcome to my Portfolio
      </p>

      <h1 className="text-5xl font-black leading-tight lg:text-7xl">

        <span className="text-cyan-200">
          Hi, I'm James,
        </span>

        <br />

        <span className="text-green-200">
          Aspiring Full-Stack Web Developer
        </span>

      </h1>

      <p className="mt-8 max-w-3xl text-xl leading-9 text-white/90">

        A passionate BSIT Fresh Graduate specializing in modern web
        development, UI/UX design, and building responsive applications
        using React, Tailwind CSS, Node.js, Express.js, and MySQL.

      </p>

      <div className="mt-14 flex flex-wrap gap-6">

        {actionButtons.map((button) => (

          <a
            key={button.label}
            href={button.href}
            aria-label={button.ariaLabel}
            className={`
              ${button.background}
              inline-flex
              items-center
              justify-center
              rounded-2xl
              px-10
              py-4
              text-xl
              font-bold
              text-white
              shadow-xl
              transition-all
              duration-300
              hover:-translate-y-1
              hover:scale-105
              hover:shadow-cyan-500/30
              active:scale-95
            `}
          >
            {button.label}
          </a>

        ))}

      </div>

    </div>

  </div>

</section>

{/* ================= Skills ================= */}

<section
  id="skills"
  className="py-28"
>
  <div className="mx-auto w-[95%] max-w-7xl">

    {/* Section Title */}

    <div className="mb-16 text-center">

      <p className="uppercase tracking-[0.35em] text-cyan-300">
        Technical Skills
      </p>

      <h2 className="mt-4 text-5xl font-black text-white">
        Technologies & Expertise
      </h2>

      <p className="mt-6 w-full text-center text-lg text-white/80 lg:px-48">
        Technologies and tools I have learned throughout my academic
        journey and personal projects.
      </p>

    </div>

    {/* Skills Grid */}

    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

      {/* Programming Languages */}

      <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl">

        <h3 className="mb-6 text-2xl font-bold text-cyan-300">
          Programming Languages
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
            "Java",
            "JavaScript",
            "PHP",
            "Python",
            "C++",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-cyan-500/20 px-4 py-2 text-white"
            >
              {skill}
            </span>
          ))}

        </div>

      </div>

      {/* Frontend */}

      <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl">

        <h3 className="mb-6 text-2xl font-bold text-cyan-300">
          Frontend Development
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
            "HTML5",
            "CSS3",
            "JavaScript",
            "ReactJS",
            "Tailwind CSS",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-green-500/20 px-4 py-2 text-white"
            >
              {skill}
            </span>
          ))}

        </div>

      </div>

      {/* Backend */}

      <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl">

        <h3 className="mb-6 text-2xl font-bold text-cyan-300">
          Backend Development
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
            "ExpressJS",
            "PHP",
            "REST API",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-blue-500/20 px-4 py-2 text-white"
            >
              {skill}
            </span>
          ))}

        </div>

      </div>

      {/* Database */}

      <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl">

        <h3 className="mb-6 text-2xl font-bold text-cyan-300">
          Database
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
            "MySQL",
            "PostgreSQL",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-purple-500/20 px-4 py-2 text-white"
            >
              {skill}
            </span>
          ))}

        </div>

      </div>

      {/* Tools */}

      <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl">

        <h3 className="mb-6 text-2xl font-bold text-cyan-300">
          Development Tools
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
            "Git",
            "GitHub",
            "VS Code",
            "Postman",
            "Figma",
            "XAMPP",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-orange-500/20 px-4 py-2 text-white"
            >
              {skill}
            </span>
          ))}

        </div>

      </div>

      {/* Other Skills */}

      <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl">

        <h3 className="mb-6 text-2xl font-bold text-cyan-300">
          Other Skills
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
            "Computer Networking",
            "Technical Support",
            "Responsive Design",
            "UI/UX",
            "Problem Solving",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-pink-500/20 px-4 py-2 text-white"
            >
              {skill}
            </span>
          ))}

        </div>

      </div>

    </div>

  </div>
</section>

{/* ================= Projects ================= */}

<section
  id="projects"
  className="py-28"
>
  <div className="mx-auto w-[95%] max-w-7xl">

    {/* Section Title */}

    <div className="mb-16 text-center">

      <p className="uppercase tracking-[0.35em] text-cyan-300">
        Featured Project
      </p>

      <h2 className="mt-4 text-5xl font-black text-white">
        Projects I've Built
      </h2>

      <p className="mt-6 w-full text-center text-lg text-white/80 lg:px-48">
        Here is one of my major academic projects that demonstrates my
        experience in full-stack web development, database integration,
        and building practical software solutions.
      </p>

    </div>

    {/* Project Card */}

    <div
      className="
        overflow-hidden
        rounded-3xl
        border
        border-white/20
        bg-white/10
        backdrop-blur-xl
        shadow-2xl
      "
    >

      <div className="grid lg:grid-cols-2">

        {/* Left Side */}

        <div className="flex items-center justify-center bg-black/20 p-12">

          <div className="text-center">

            <div className="mb-6 text-7xl">
              📋
            </div>

            <h3 className="text-4xl font-black text-white">
              TRACKNOTIFY
            </h3>

            <p className="mt-4 text-white/70">
              RFID Attendance Monitoring System
            </p>

          </div>

        </div>

        {/* Right Side */}

        <div className="p-12">

          <h3 className="text-3xl font-bold text-cyan-300">
            Capstone Project
          </h3>

          <p className="mt-6 text-lg leading-8 text-white/90">

            TRACKNOTIFY is a web-based RFID attendance monitoring system
            that automatically records student attendance and instantly
            sends Gmail notifications after every successful RFID scan.
            The system was designed to improve attendance tracking,
            reduce manual work, and provide real-time updates.

          </p>

          {/* Technologies */}

          <div className="mt-10">

            <h4 className="mb-4 text-xl font-bold text-green-300">
              Technologies Used
            </h4>

            <div className="flex flex-wrap gap-3">

              {[
                "ReactJS",
                "ExpressJS",
                "PostgreSQL",
                "Python",
                "Tkinter",
                "RFID",
                "REST API",
              ].map((tech) => (
                <span
                  key={tech}
                  className="
                    rounded-full
                    bg-cyan-500/20
                    px-4
                    py-2
                    text-white
                  "
                >
                  {tech}
                </span>
              ))}

            </div>

          </div>

          {/* Features */}

          <div className="mt-10">

            <h4 className="mb-4 text-xl font-bold text-green-300">
              Key Features
            </h4>

            <ul className="space-y-3 text-white/90">

              <li>✔ RFID-based attendance recording</li>

              <li>✔ Automatic Gmail notifications</li>

              <li>✔ Student attendance dashboard</li>

              <li>✔ Real-time attendance updates</li>

              <li>✔ Secure database integration</li>

              <li>✔ Responsive web interface</li>

            </ul>

          </div>

          {/* Buttons */}

          <div className="mt-12 flex flex-wrap gap-5">

            <a
              href="https://expert-octo-funicular-zeta.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                rounded-xl
                bg-cyan-500
                px-8
                py-4
                font-bold
                text-white
                transition-all
                duration-300
                hover:bg-cyan-400
                hover:scale-105
              "
            >
              Live Demo
            </a>

            <a
              href="https://github.com/Vagrato/expert-octo-funicular"
              target="_blank"
              rel="noopener noreferrer"
              className="
                rounded-xl
                bg-green-500
                px-8
                py-4
                font-bold
                text-white
                transition-all
                duration-300
                hover:bg-green-400
                hover:scale-105
              "
            >
              Frontend Code
            </a>

            <a
              href="https://github.com/Vagrato/Backend_tracknotif"
              target="_blank"
              rel="noopener noreferrer"
              className="
                rounded-xl
                bg-white/20
                px-8
                py-4
                font-bold
                text-white
                transition-all
                duration-300
                hover:bg-white/30
                hover:scale-105
              "
            >
              Backend Code
            </a>

          </div>

        </div>

      </div>

    </div>

  </div>
</section>

{/* ================= Experience ================= */}

<section
  id="experience"
  className="py-28"
>
  <div className="mx-auto w-[95%] max-w-7xl">

    {/* Section Title */}

    <div className="mx-auto mb-16 max-w-5xl text-center">

      <p className="uppercase tracking-[0.35em] text-cyan-300">
        Experience
      </p>

      <h2 className="mt-4 text-5xl font-black text-white">
        Internship Experience
      </h2>

      <p className="t-6 w-full text-center text-lg text-white/80 lg:px-30">
        During my internship, I gained hands-on experience supporting IT operations, providing technical assistance, 
        and collaborating with faculty and administrative staff in a professional environment.
      </p>

    </div>

    {/* Experience Card */}

    <div
      className="
        rounded-3xl
        border
        border-white/20
        bg-white/10
        p-10
        backdrop-blur-xl
        shadow-2xl
      "
    >

      <div className="flex flex-col justify-between gap-10 lg:flex-row">

        {/* Left */}

        <div className="lg:w-1/3">

          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            February 2026 – May 2026
          </p>

          <h3 className="mt-4 text-4xl font-black text-white">
            IT Intern
          </h3>

          <p className="mt-3 text-xl text-green-300">
            Ceguera Technological Colleges
          </p>

        </div>

        {/* Right */}

        <div className="lg:w-2/3">

          <p className="text-lg leading-8 text-white/90">
            Assisted the institution's IT and administrative departments
            by providing technical support, managing digital records,
            assisting during enrollment activities, and helping organize
            campus events while working closely with faculty and staff.
          </p>

          {/* Responsibilities */}

          <div className="mt-10">

            <h4 className="mb-5 text-2xl font-bold text-cyan-300">
              Responsibilities
            </h4>

            <ul className="space-y-4 text-white/90">

              <li>
                ✔ Managed student records and administrative documents.
              </li>

              <li>
                ✔ Assisted with enrollment and office operations.
              </li>

              <li>
                ✔ Provided technical support for computers and software.
              </li>

              <li>
                ✔ Supported campus events with IT setup and troubleshooting.
              </li>

              <li>
                ✔ Designed promotional materials and documentation.
              </li>

              <li>
                ✔ Collaborated with faculty and staff on daily IT tasks.
              </li>

            </ul>

          </div>

          {/* Skills Used */}

          <div className="mt-10">

            <h4 className="mb-5 text-2xl font-bold text-green-300">
              Skills Applied
            </h4>

            <div className="flex flex-wrap gap-3">

              {[
                "Technical Support",
                "Troubleshooting",
                "Documentation",
                "Computer Networking",
                "Microsoft Office",
                "Communication",
                "Teamwork",
                "Problem Solving",
              ].map((skill) => (

                <span
                  key={skill}
                  className="
                    rounded-full
                    bg-cyan-500/20
                    px-4
                    py-2
                    text-white
                  "
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>
</section>

{/* ================= Certifications ================= */}

<section
  id="certifications"
  className="py-28"
>
  <div className="mx-auto w-[95%] max-w-7xl">

    {/* Section Title */}

    <div className="mx-auto mb-16 max-w-5xl text-center">

      <p className="uppercase tracking-[0.35em] text-cyan-300">
        Certifications
      </p>

      <h2 className="mt-4 text-5xl font-black text-white">
        Licenses & Certificates
      </h2>

      <p className="t-6 w-full text-center text-lg text-white/80 lg:px-48">
        Certifications and professional development achievements that
        demonstrate my commitment to continuous learning and improving my
        technical skills.
      </p>

    </div>

    {/* Certifications Grid */}

    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {/* Certificate */}

      <div
        className="
          rounded-3xl
          border
          border-white/20
          bg-white/10
          p-8
          backdrop-blur-xl
          shadow-2xl
          transition-all
          duration-300
          hover:-translate-y-2
          hover:shadow-cyan-500/20
        "
      >

        <div className="mb-6 text-5xl">
          🏆
        </div>

        <h3 className="text-2xl font-bold text-white">
          Certificate Title
        </h3>

        <p className="mt-3 text-cyan-300">
          Issuing Organization
        </p>

        <p className="mt-4 text-white/80">
          Month Year
        </p>

        <a
          href="#"
          className="
            mt-8
            inline-block
            rounded-xl
            bg-cyan-500
            px-5
            py-3
            font-semibold
            text-white
            transition
            hover:bg-cyan-400
          "
        >
          View Certificate
        </a>

      </div>

      {/* Certificate */}

      <div
        className="
          rounded-3xl
          border
          border-white/20
          bg-white/10
          p-8
          backdrop-blur-xl
          shadow-2xl
          transition-all
          duration-300
          hover:-translate-y-2
          hover:shadow-cyan-500/20
        "
      >

        <div className="mb-6 text-5xl">
          🎓
        </div>

        <h3 className="text-2xl font-bold text-white">
          Certificate Title
        </h3>

        <p className="mt-3 text-cyan-300">
          Issuing Organization
        </p>

        <p className="mt-4 text-white/80">
          Month Year
        </p>

        <a
          href="#"
          className="
            mt-8
            inline-block
            rounded-xl
            bg-cyan-500
            px-5
            py-3
            font-semibold
            text-white
            transition
            hover:bg-cyan-400
          "
        >
          View Certificate
        </a>

      </div>

      {/* Certificate */}

      <div
        className="
          rounded-3xl
          border
          border-white/20
          bg-white/10
          p-8
          backdrop-blur-xl
          shadow-2xl
          transition-all
          duration-300
          hover:-translate-y-2
          hover:shadow-cyan-500/20
        "
      >

        <div className="mb-6 text-5xl">
          📜
        </div>

        <h3 className="text-2xl font-bold text-white">
          Certificate Title
        </h3>

        <p className="mt-3 text-cyan-300">
          Issuing Organization
        </p>

        <p className="mt-4 text-white/80">
          Month Year
        </p>

        <a
          href="#"
          className="
            mt-8
            inline-block
            rounded-xl
            bg-cyan-500
            px-5
            py-3
            font-semibold
            text-white
            transition
            hover:bg-cyan-400
          "
        >
          View Certificate
        </a>

      </div>

    </div>

  </div>
</section>

{/* ================= Contact ================= */}

<section
  id="contact"
  className="py-28"
>
  <div className="mx-auto w-[95%] max-w-7xl">

    {/* Section Title */}

    <div className="mb-16 text-center">

      <p className="uppercase tracking-[0.35em] text-cyan-300">
        Contact Me
      </p>

      <h2 className="mt-4 text-5xl font-black text-white">
        Let's Work Together
      </h2>

      <p className="mt-6 w-full text-center text-lg text-white/80 lg:px-48">
        I'm currently seeking opportunities as a Junior Web Developer.
        Whether you have a job opening, freelance project, or simply want
        to connect, I'd love to hear from you.
      </p>

    </div>

    {/* Contact Card */}

    <div
      className="
        rounded-3xl
        border
        border-white/20
        bg-white/10
        backdrop-blur-xl
        shadow-2xl
        p-10
        lg:p-16
      "
    >

      <div className="grid gap-12 lg:grid-cols-2">

        {/* Left Side */}

        <div>

          <h3 className="text-3xl font-bold text-cyan-300">
            Get In Touch
          </h3>

          <p className="mt-6 text-lg leading-8 text-white/80">
            Feel free to contact me through any of the platforms below.
            I usually respond within 24 hours.
          </p>

          <div className="mt-10 space-y-6">

            <div>
              <h4 className="font-bold text-green-300">
                📧 Email
              </h4>

              <a
                href="mailto:jambymags@gmail.com"
                className="text-white hover:text-cyan-300"
              >
                jambymags@gmail.com
              </a>
            </div>

            <div>
              <h4 className="font-bold text-green-300">
                📱 Phone
              </h4>

              <a
                href="tel:+639505462355"
                className="text-white hover:text-cyan-300"
              >
                +63 950 546 2355
              </a>
            </div>

            <div>
              <h4 className="font-bold text-green-300">
                📍 Location
              </h4>

              <p className="text-white">
                San Francisco, Iriga City, Camarines Sur, Philippines
              </p>
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div>

          <h3 className="text-3xl font-bold text-cyan-300">
            Connect With Me
          </h3>

          <div className="mt-10 flex flex-col gap-5">

            <a
              href="https://github.com/Vagrato"
              target="_blank"
              rel="noopener noreferrer"
              className="
                rounded-xl
                bg-white/10
                px-6
                py-4
                font-semibold
                text-white
                transition-all
                duration-300
                hover:bg-cyan-500
                hover:scale-105
              "
            >
              💻 GitHub
            </a>

            <a
              href="https://linkedin.com/in/james-brian-magistrado-28a6a6378"
              target="_blank"
              rel="noopener noreferrer"
              className="
                rounded-xl
                bg-white/10
                px-6
                py-4
                font-semibold
                text-white
                transition-all
                duration-300
                hover:bg-blue-500
                hover:scale-105
              "
            >
              💼 LinkedIn
            </a>

            <a
              href="mailto:jambymags@gmail.com"
              className="
                rounded-xl
                bg-green-500
                px-6
                py-4
                text-center
                font-bold
                text-white
                transition-all
                duration-300
                hover:bg-green-400
                hover:scale-105
              "
            >
              Send Me an Email
            </a>

          </div>

        </div>

      </div>

    </div>

  </div>
</section>

<footer className="border-t border-white/10 py-8">

  <div className="mx-auto flex w-[95%] max-w-7xl flex-col items-center justify-between gap-4 text-white/60 lg:flex-row">

    <p>
      © {new Date().getFullYear()} James Brian Magistrado.
      All rights reserved.
    </p>

    <div className="flex gap-6">

      <a
        href="https://github.com/Vagrato"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-cyan-300"
      >
        GitHub
      </a>

      <a
        href="https://linkedin.com/in/james-brian-magistrado-28a6a6378"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-cyan-300"
      >
        LinkedIn
      </a>

    </div>

  </div>

</footer>

      </div>

    </main>
  );
}
