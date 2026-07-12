"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBars,
  FaTimes,
  FaArrowRight,
  FaGraduationCap,
  FaBookOpen,
  FaChartLine,
  FaUsers,
  FaAward,
  FaClock,
  FaShieldAlt,
  FaLightbulb,
  FaCheckCircle,
  FaBook,
  FaLaptopCode,
  FaDatabase,
  FaGlobeAfrica,
  FaChartPie,
FaClipboardCheck,
FaComments,
FaSearch,
FaPenNib,
FaRocket,
FaQuoteLeft,
FaStar,
FaUserGraduate,
} from "react-icons/fa";

import {
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
  FaPaperPlane,
} from "react-icons/fa6";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };



    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  const stats = [
    {
      number: "50+",
      title: "Research Projects",
      icon: FaBookOpen,
    },
    {
      number: "120+",
      title: "Publications",
      icon: FaChartLine,
    },
    {
      number: "35",
      title: "Researchers",
      icon: FaUsers,
    },
  ];

  const features = [
  {
    icon: FaAward,
    title: "Academic Excellence",
    description:
      "Our commitment to quality ensures every project meets rigorous academic standards.",
  },
  {
    icon: FaClock,
    title: "Timely Delivery",
    description:
      "Deadlines matter. We prioritize punctual delivery without compromising quality.",
  },
  {
    icon: FaShieldAlt,
    title: "Integrity & Confidentiality",
    description:
      "Every project is handled with professionalism, originality, and complete confidentiality.",
  },
  {
    icon: FaLightbulb,
    title: "Innovative Research",
    description:
      "We combine critical thinking and evidence-based methodologies to produce impactful research.",
  },
];

const services = [
  {
    icon: FaBook,
    title: "Research Proposal Writing",
    description:
      "Professionally structured proposals that meet institutional standards and research objectives.",
  },
  {
    icon: FaClipboardCheck,
    title: "Project Writing",
    description:
      "Comprehensive undergraduate and postgraduate project development with originality.",
  },
  {
    icon: FaDatabase,
    title: "Data Analysis",
    description:
      "Advanced statistical analysis using SPSS, R, Python and modern analytical tools.",
  },
  {
    icon: FaChartPie,
    title: "Thesis & Dissertation",
    description:
      "End-to-end academic support for Master's and Doctoral research projects.",
  },
  {
    icon: FaGlobeAfrica,
    title: "Journal Publication",
    description:
      "Publishing guidance, formatting, editing and manuscript preparation.",
  },
  {
    icon: FaLaptopCode,
    title: "Research Consultancy",
    description:
      "Professional consultation for researchers, institutions and organizations.",
  },
];

const process = [
  {
    icon: FaComments,
    title: "Consultation",
    description:
      "We begin by understanding your academic goals, project requirements, and expected outcomes.",
  },
  {
    icon: FaSearch,
    title: "Research & Analysis",
    description:
      "Our experts conduct detailed investigations using credible sources and established methodologies.",
  },
  {
    icon: FaPenNib,
    title: "Development",
    description:
      "Your project is carefully written, reviewed, and refined to meet academic standards.",
  },
  {
    icon: FaRocket,
    title: "Delivery",
    description:
      "The completed work is professionally formatted, quality checked, and delivered on schedule.",
  },
];

const testimonials = [
  {
    name: "Dr. Ibrahim Musa",
    role: "Senior Lecturer",
    rating: 5,
    comment:
      "Erudite Researchers demonstrated exceptional professionalism and delivered research work of remarkable quality. Their attention to detail exceeded our expectations.",
  },
  {
    name: "Grace Okafor",
    role: "Postgraduate Student",
    rating: 5,
    comment:
      "The guidance I received throughout my dissertation journey was invaluable. Every chapter was professionally reviewed and improved.",
  },
  {
    name: "Prof. Adebayo Johnson",
    role: "Research Consultant",
    rating: 5,
    comment:
      "Working with Erudite Researchers was a seamless experience. Their methodology, communication and quality assurance are truly impressive.",
  },
];

const [contactForm, setContactForm] = useState({
  name: "",
  email: "",
  subject: "",
  message: "",
});

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();

      alert("Thank you! Your message has been received.");

      setContactForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    };

  return (
    <main className="bg-[#fafaf9] overflow-hidden">

      {/* Background Blur */}

      <div className="fixed inset-0 -z-10 overflow-hidden">

        <div className="absolute -top-44 -left-32 h-96 w-96 rounded-full bg-amber-300/30 blur-[140px]" />

        <div className="absolute top-96 right-0 h-[450px] w-[450px] rounded-full bg-yellow-300/20 blur-[160px]" />

      </div>

      {/* ================= NAVBAR ================= */}

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center shadow-lg">

              <FaGraduationCap className="text-white text-xl" />

            </div>

            <div>

              <h2 className="font-bold text-xl">

                Erudite{" "}

                <span className="text-amber-600">

                  Researchers

                </span>

              </h2>

            </div>

          </Link>

          <div className="hidden lg:flex gap-10">

            {links.map((item) => (

              <a
                key={item.name}
                href={item.href}
                className="relative font-medium text-slate-700 hover:text-amber-600 transition group"
              >
                {item.name}

                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-amber-500 transition-all duration-300 group-hover:w-full" />

              </a>

            ))}

          </div>

          <div className="hidden lg:flex items-center gap-4">

            <a
              href="https://moseszechariah-portfolio.vercel.app/"
              target="_blank"
              className="rounded-full border border-amber-500 px-6 py-3 font-semibold text-amber-600 hover:bg-amber-50 transition"
            >
              Project Citadel
            </a>

          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        <AnimatePresence>

          {menuOpen && (

            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="lg:hidden bg-white border-t"
            >
              <div className="px-6 py-8 flex flex-col gap-6">

                {links.map((item) => (

                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-medium"
                  >
                    {item.name}
                  </a>

                ))}

              </div>

            </motion.div>

          )}

        </AnimatePresence>

      </nav>

      {/* ================= HERO ================= */}

      <section className="min-h-screen flex items-center relative">

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
          >

            <div className="inline-flex items-center rounded-full bg-amber-100 px-5 py-2 text-sm font-medium text-amber-700">

              Academic Excellence • Research • Innovation

            </div>

            <h1 className="mt-8 text-5xl md:text-7xl font-black leading-tight tracking-tight text-slate-900">

              Advancing

              <br />

              Knowledge

              <span className="text-amber-600">

                {" "}Through Research.

              </span>

            </h1>

            <p className="mt-8 text-xl leading-9 text-slate-600 max-w-xl">

              Erudite Researchers provides world-class educational
              research, academic writing, consultancy and innovative
              research solutions that create meaningful impact.

            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <a
                href="#services"
                className="rounded-full bg-gradient-to-r from-amber-500 to-yellow-600 px-8 py-4 text-white font-semibold flex items-center gap-3 shadow-xl hover:scale-105 transition"
              >
                Explore Services

                <FaArrowRight />

              </a>

              <a
                href="#contact"
                className="rounded-full border border-slate-300 px-8 py-4 font-semibold hover:border-amber-500 transition"
              >
                Contact Us
              </a>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            className="relative"
          >

            <div className="rounded-[40px] bg-gradient-to-br from-slate-900 to-slate-800 p-10 shadow-2xl">

              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200"
                alt=""
                className="rounded-3xl object-cover h-[550px] w-full"
              />

            </div>

            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute -left-8 top-10 rounded-3xl bg-white p-6 shadow-xl"
            >
              <h3 className="text-4xl font-black text-amber-600">

                98%

              </h3>

              <p className="text-slate-600">

                Client Satisfaction

              </p>

            </motion.div>

            <motion.div
              animate={{ y: [8, -8, 8] }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="absolute -right-8 bottom-10 rounded-3xl bg-white p-6 shadow-xl"
            >
              <h3 className="text-4xl font-black text-amber-600">

                10+

              </h3>

              <p className="text-slate-600">

                Years Experience

              </p>

            </motion.div>

          </motion.div>

        </div>

      </section>

      {/* ================= STATS ================= */}

      <section className="-mt-24 relative z-20">

        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-3 gap-8">

            {stats.map((item, index) => {

              const Icon = item.icon;

              return (

                <motion.div
                  key={index}
                  whileHover={{
                    y: -8,
                  }}
                  className="rounded-[32px] bg-white p-8 shadow-xl border border-slate-100"
                >

                  <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center">

                    <Icon className="text-amber-600 text-2xl" />

                  </div>

                  <h2 className="mt-6 text-5xl font-black text-slate-900">

                    {item.number}

                  </h2>

                  <p className="mt-2 text-slate-500">

                    {item.title}

                  </p>

                </motion.div>

              );

            })}

          </div>

        </div>

      </section>

      {/* ================= ABOUT ================= */}

<section
  id="about"
  className="py-32"
>

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-20 items-center">

      {/* LEFT */}

      <motion.div
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: .7 }}
      >

        <span className="inline-block rounded-full bg-amber-100 px-5 py-2 text-sm font-semibold text-amber-700">

          ABOUT US

        </span>

        <h2 className="mt-6 text-4xl md:text-5xl font-black leading-tight">

          Excellence in Research,

          <span className="text-amber-600">

            {" "}Innovation

          </span>

          {" "}and Academic Impact.

        </h2>

        <p className="mt-8 text-lg leading-9 text-slate-600">

          Erudite Researchers is a professional educational research
          organization committed to supporting students,
          researchers, institutions, and professionals through
          exceptional research services, academic writing, data
          analysis, and research consultation.

        </p>

        <p className="mt-6 text-lg leading-9 text-slate-600">

          We believe that quality research has the power to influence
          policy, improve educational outcomes, and contribute to
          meaningful societal development.

        </p>

        <div className="mt-10 grid sm:grid-cols-2 gap-5">

          {[
            "Original Research",
            "Experienced Professionals",
            "Confidential Service",
            "Client Satisfaction",
          ].map((item) => (

            <div
              key={item}
              className="flex items-center gap-3"
            >

              <FaCheckCircle className="text-amber-600" />

              <span className="font-medium">

                {item}

              </span>

            </div>

          ))}

        </div>

      </motion.div>

      {/* RIGHT */}

      <motion.div
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: .7 }}
      >

        <div className="rounded-[40px] bg-gradient-to-br from-slate-900 to-slate-800 p-8 shadow-2xl">

          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200"
            alt=""
            className="rounded-3xl object-cover h-[550px] w-full"
          />

        </div>

      </motion.div>

    </div>

  </div>

</section>

{/* ================= WHY CHOOSE US ================= */}

<section className="py-32 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center max-w-3xl mx-auto">

      <span className="rounded-full bg-amber-100 px-5 py-2 text-sm font-semibold text-amber-700">

        WHY CHOOSE US

      </span>

      <h2 className="mt-6 text-4xl md:text-5xl font-black">

        Trusted By Students,

        <span className="text-amber-600">

          {" "}Researchers

        </span>

        {" "}and Institutions.

      </h2>

      <p className="mt-6 text-lg text-slate-600 leading-8">

        Our expertise, professionalism and commitment to excellence
        make us the preferred choice for academic research and
        educational consultancy.

      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

      {features.map((feature, index) => {

        const Icon = feature.icon;

        return (

          <motion.div
            key={index}
            whileHover={{
              y: -10,
            }}
            className="group rounded-[32px] border border-slate-200 bg-white p-8 hover:border-amber-300 hover:shadow-xl transition-all duration-300"
          >

            <div className="w-16 h-16 rounded-3xl bg-amber-100 flex items-center justify-center group-hover:bg-amber-500 transition">

              <Icon className="text-2xl text-amber-600 group-hover:text-white transition" />

            </div>

            <h3 className="mt-8 text-2xl font-bold">

              {feature.title}

            </h3>

            <p className="mt-4 leading-8 text-slate-600">

              {feature.description}

            </p>

          </motion.div>

        );

      })}

    </div>

  </div>

</section>

<section
    id="services"
    className="py-32 bg-slate-50"
>

<div className="max-w-7xl mx-auto px-6">

<div className="text-center max-w-3xl mx-auto">

<span className="inline-flex rounded-full bg-amber-100 px-5 py-2 text-sm font-semibold text-amber-700">

OUR SERVICES

</span>

<h2 className="mt-6 text-5xl font-black">

Academic Solutions

<span className="text-amber-600">

for Every Stage

</span>

</h2>

<p className="mt-6 text-lg leading-8 text-slate-600">

From proposal development to publication,
we provide comprehensive research services
designed to support academic excellence.

</p>

</div>

<div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

{services.map((service,index)=>{

const Icon=service.icon;

return(

<motion.div

key={index}

whileHover={{
y:-12,
}}

className="group rounded-[32px] bg-white p-8 shadow-sm border border-slate-200 hover:border-amber-300 hover:shadow-2xl transition-all duration-500"

>

<div className="w-16 h-16 rounded-3xl bg-amber-100 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-amber-500 group-hover:to-yellow-600 transition">

<Icon className="text-2xl text-amber-600 group-hover:text-white transition"/>

</div>

<h3 className="mt-8 text-2xl font-bold">

{service.title}

</h3>

<p className="mt-5 text-slate-600 leading-8">

{service.description}

</p>

<div className="mt-8 flex items-center gap-3 text-amber-600 font-semibold">

Learn More

<FaArrowRight className="group-hover:translate-x-2 transition"/>

</div>

</motion.div>

)

})}

</div>

</div>

</section>

{/* ================= OUR PROCESS ================= */}

<section className="py-36 bg-slate-900 overflow-hidden">

  <div className="max-w-7xl mx-auto px-6">

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: .8 }}
      className="text-center max-w-3xl mx-auto"
    >

      <span className="inline-flex rounded-full bg-amber-500/20 border border-amber-400/30 px-5 py-2 text-sm font-semibold text-amber-300">

        HOW WE WORK

      </span>

      <h2 className="mt-6 text-5xl font-black text-white">

        A Proven Research

        <span className="text-amber-400">

          {" "}Process

        </span>

      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-300">

        Every project follows a structured workflow designed to ensure
        quality, originality, and timely delivery.

      </p>

    </motion.div>

    <div className="relative mt-24">

      {/* Timeline */}

      <div className="hidden lg:block absolute left-0 right-0 top-10 h-[2px] bg-gradient-to-r from-amber-500/10 via-amber-400 to-amber-500/10" />

      <div className="grid lg:grid-cols-4 gap-12">

        {process.map((step, index) => {

          const Icon = step.icon;

          return (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * .15,
                duration: .6,
              }}
              className="relative"
            >

              <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center shadow-2xl">

                <Icon className="text-white text-3xl" />

              </div>

              <div className="mt-10 rounded-[32px] border border-slate-700 bg-slate-800/70 backdrop-blur-lg p-8 hover:border-amber-500 transition-all duration-500">

                <div className="text-amber-400 text-sm font-semibold">

                  STEP {index + 1}

                </div>

                <h3 className="mt-3 text-2xl font-bold text-white">

                  {step.title}

                </h3>

                <p className="mt-5 leading-8 text-slate-300">

                  {step.description}

                </p>

              </div>

            </motion.div>

          );

        })}

      </div>

    </div>

  </div>

</section>

{/* ================= TESTIMONIALS ================= */}

<section
    id="testimonials"
    className="py-36 bg-gradient-to-b from-white to-slate-50"
>

<div className="max-w-7xl mx-auto px-6">

<motion.div

initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
viewport={{once:true}}
transition={{duration:.7}}

className="text-center max-w-3xl mx-auto"

>

<span className="inline-flex rounded-full bg-amber-100 px-5 py-2 text-sm font-semibold text-amber-700">

TESTIMONIALS

</span>

<h2 className="mt-6 text-5xl font-black">

What Our

<span className="text-amber-600">

 Clients Say

</span>

</h2>

<p className="mt-6 text-lg leading-8 text-slate-600">

Our reputation is built on trust, quality,
professionalism and long-term relationships.

</p>

</motion.div>

<div className="grid lg:grid-cols-3 gap-10 mt-20">

{testimonials.map((testimonial,index)=>(

<motion.div

key={index}

initial={{opacity:0,y:40}}

whileInView={{opacity:1,y:0}}

viewport={{once:true}}

transition={{
delay:index*.15,
duration:.7
}}

whileHover={{
y:-10
}}

className="relative rounded-[36px] bg-white border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-500 p-10"

>

<div className="absolute top-8 right-8">

<FaQuoteLeft className="text-amber-200 text-5xl"/>

</div>

<div className="flex gap-1">

{[...Array(testimonial.rating)].map((_,i)=>(

<FaStar

key={i}

className="text-amber-500"

/>

))}

</div>

<p className="mt-8 text-slate-600 leading-9">

"{testimonial.comment}"

</p>

<div className="mt-10 flex items-center gap-4">

<div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center">

<FaUserGraduate className="text-white text-2xl"/>

</div>

<div>

<h4 className="font-bold text-lg">

{testimonial.name}

</h4>

<p className="text-slate-500">

{testimonial.role}

</p>

</div>

</div>

</motion.div>

))}

</div>

</div>

</section>

{/* ================= CONTACT ================= */}

<section
  id="contact"
  className="py-36 bg-white"
>
  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-16">

      {/* LEFT */}

      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >

        <span className="inline-flex rounded-full bg-amber-100 px-5 py-2 text-sm font-semibold text-amber-700">

          CONTACT US

        </span>

        <h2 className="mt-6 text-5xl font-black leading-tight">

          Let's Build Something

          <span className="text-amber-600">

            {" "}Meaningful

          </span>

        </h2>

        <p className="mt-8 text-lg leading-8 text-slate-600">

          Whether you're an individual researcher, a student,
          an institution, or an organization,
          we'd love to hear about your project.

        </p>

        <div className="mt-12 space-y-6">

          <div className="flex gap-5">

            <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center">

              <FaEnvelope className="text-amber-600" />

            </div>

            <div>

              <h4 className="font-bold">

                Email

              </h4>

              <p className="text-slate-600">

                info@eruditeresearchers.com

              </p>

            </div>

          </div>

          <div className="flex gap-5">

            <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center">

              <FaPhone className="text-amber-600" />

            </div>

            <div>

              <h4 className="font-bold">

                Phone

              </h4>

              <p className="text-slate-600">

                +234 XXX XXX XXXX

              </p>

            </div>

          </div>

          <div className="flex gap-5">

            <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center">

              <FaLocationDot className="text-amber-600" />

            </div>

            <div>

              <h4 className="font-bold">

                Office

              </h4>

              <p className="text-slate-600">

                Nigeria

              </p>

            </div>

          </div>

        </div>

        <div className="flex gap-4 mt-12">

          {[
            FaFacebookF,
            FaLinkedinIn,
            FaInstagram,
            FaXTwitter,
          ].map((Icon, index) => (

            <a
              key={index}
              href="#"
              className="w-12 h-12 rounded-full bg-slate-100 hover:bg-amber-500 hover:text-white transition flex items-center justify-center"
            >

              <Icon />

            </a>

          ))}

        </div>

      </motion.div>

      {/* RIGHT */}

      <motion.form
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        onSubmit={handleSubmit}
        className="rounded-[40px] border border-slate-200 bg-slate-50 p-10 shadow-xl"
      >

        <div className="grid md:grid-cols-2 gap-5">

          <input
            type="text"
            placeholder="Full Name"
            value={contactForm.name}
            onChange={(e) =>
              setContactForm({
                ...contactForm,
                name: e.target.value,
              })
            }
            className="rounded-2xl border border-slate-300 bg-white px-6 py-4 outline-none focus:border-amber-500"
          />

          <input
            type="email"
            placeholder="Email"
            value={contactForm.email}
            onChange={(e) =>
              setContactForm({
                ...contactForm,
                email: e.target.value,
              })
            }
            className="rounded-2xl border border-slate-300 bg-white px-6 py-4 outline-none focus:border-amber-500"
          />

        </div>

        <input
          type="text"
          placeholder="Subject"
          value={contactForm.subject}
          onChange={(e) =>
            setContactForm({
              ...contactForm,
              subject: e.target.value,
            })
          }
          className="mt-5 w-full rounded-2xl border border-slate-300 bg-white px-6 py-4 outline-none focus:border-amber-500"
        />

        <textarea
          rows={7}
          placeholder="Tell us about your project..."
          value={contactForm.message}
          onChange={(e) =>
            setContactForm({
              ...contactForm,
              message: e.target.value,
            })
          }
          className="mt-5 w-full rounded-2xl border border-slate-300 bg-white px-6 py-4 outline-none resize-none focus:border-amber-500"
        />

        <button
          type="submit"
          className="mt-8 w-full rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-600 py-4 font-semibold text-white flex items-center justify-center gap-3 hover:scale-[1.02] transition"
        >

          Send Message

          <FaPaperPlane />

        </button>

      </motion.form>

    </div>

  </div>

</section>

<footer className="bg-slate-950 text-slate-400">

  <div className="max-w-7xl mx-auto px-6 py-20">

    <div className="grid md:grid-cols-4 gap-12">

      <div>

        <h3 className="text-2xl font-bold text-white">

          Erudite

          <span className="text-amber-500">

            {" "}Researchers

          </span>

        </h3>

        <p className="mt-6 leading-8">

          Advancing knowledge through academic excellence,
          research innovation, and educational consultancy.

        </p>

      </div>

      <div>

        <h4 className="text-white font-semibold mb-5">

          Navigation

        </h4>

        <div className="space-y-3">

          {links.map((item) => (

            <a
              key={item.name}
              href={item.href}
              className="block hover:text-amber-500"
            >

              {item.name}

            </a>

          ))}

        </div>

      </div>

      <div>

        <h4 className="text-white font-semibold mb-5">

          Services

        </h4>

        <div className="space-y-3">

          {services.slice(0,4).map((item)=>(

            <p key={item.title}>

              {item.title}

            </p>

          ))}

        </div>

      </div>

      <div>

        <h4 className="text-white font-semibold mb-5">

          Developed By

        </h4>

        <p>

          Project Citadel

        </p>

        <a
          href="https://moseszechariah-portfolio.vercel.app/"
          target="_blank"
          className="text-amber-500 hover:underline"
        >

          View Portfolio →

        </a>

      </div>

    </div>

    <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between gap-4">

      <p>

        © 2026 Erudite Researchers. All Rights Reserved.

      </p>

      <p>

        Designed & Developed by Project Citadel

      </p>

    </div>

  </div>

</footer>

    </main>
  );
}