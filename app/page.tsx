"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import profilePic from "@/public/Profile-Pic-_1_.jpg";
import trafficImg from "@/public/traffic management aided with AI.webp";
import howToImg from "@/public/How-to-Implement-Playwright-with-Cucumber-BDD-for-Test-Automation-Nitor-I.webp";

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-8 text-foreground">
      {children}
    </h2>
  );
}

function ProjectCard({ title, desc, img, live, code }: { title: string; desc: string; img: string; live?: string; code?: string }) {
  return (
    <div className="rounded-xl border border-black/10 dark:border-white/10 overflow-hidden hover:shadow-xl transition bg-card">
      <div className="relative aspect-[16/9] bg-gray-100 dark:bg-gray-800">
        <Image src={img} alt={title} fill className="object-cover" />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground mt-2">{desc}</p>
        <div className="mt-4 flex gap-4 text-sm">
          {live && <Link href={live} className="text-primary hover:underline">Live</Link>}
          {code && <Link href={code} className="text-primary hover:underline">Code</Link>}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.12 }
    );
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 sm:py-20">
      {/* Hero Section */}
      <section className="relative grid md:grid-cols-[1.2fr_0.8fr] items-center gap-8 sm:gap-12 reveal">
        <div className="absolute -left-10 -top-8 md:-left-20 md:-top-14 opacity-80" aria-hidden="true">
          <div className="orb"></div>
        </div>
        <div>
          <p className="text-sm sm:text-base uppercase tracking-[0.22em] text-foreground/90">— Hello, I’m Anuj</p>
          <h1 className="mt-3 text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            <span className="gradient-text">Judge a book</span>
            <br />
            <span>by its <span className="gradient-text">cover.</span></span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl">
            I’m a Software Engineer specializing in performant web apps with delightful, immersive UI. Balancing robust systems with playful details.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
            <Link href="#projects" className="px-5 py-3 rounded-lg btn-primary font-medium shadow-soft">
              View Projects
            </Link>
            <Link href="/SDE_Anuj%201.pdf" className="px-5 py-3 rounded-lg border font-medium hover:bg-muted transition shadow-soft" target="_blank" rel="noopener">
              Download Resume
            </Link>
          </div>
        </div>
        <div className="relative h-56 sm:h-72 md:h-96 rounded-xl overflow-hidden glass glow-ring shadow-soft reveal">
          <Image
            src={profilePic}
            alt="Profile Photo"
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 32rem, (min-width: 640px) 24rem, 90vw"
            className="object-cover object-top"
          />
        </div>
      </section>

      {/* About */}
      <section id="about" className="mt-28 reveal">
        <SectionHeading>About</SectionHeading>
        <p className="text-muted-foreground max-w-3xl leading-relaxed">
          I am a Software Engineer with expertise in Development, AI integration, and web application reliability.
          Passionate about delivering seamless user experiences and exploring ML-driven frameworks.
        </p>
      </section>

      {/* Work Experience */}
      <section id="experience" className="mt-28 reveal">
        <SectionHeading>Experience</SectionHeading>
        <div className="space-y-6">
          <div className="glass glow-ring rounded-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="font-semibold text-foreground">Software Engineer — VertiGIS</h3>
            <p className="text-xs text-muted-foreground">Gurugram, Haryana, India</p>
              </div>
              <p className="text-xs text-muted-foreground">Jan 2022 – Present</p>
            </div>
            <ul className="mt-3 text-sm text-muted-foreground list-disc pl-5 space-y-1 leading-relaxed">
              <li>Developed and optimized web-based GIS applications, improving query speed and visualization for enterprise clients.</li>
              <li>Designed and integrated an LLM-powered Smart Query Chat for natural-language geospatial search.</li>
              <li>Built and maintained API automation suites, reducing manual QA effort by 40%.</li>
              <li>Collaborated within Agile teams to deliver scalable features on time.</li>
              <li>Contributed to code reviews, CI/CD, and DevOps to improve deployment reliability.</li>
            </ul>
          </div>
          <div className="glass glow-ring rounded-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="font-semibold text-foreground">Software Engineer Intern — Shl</h3>
                <p className="text-xs text-muted-foreground">Jan 2020 – Dec 2021</p>
              </div>
            </div>
            <ul className="mt-3 text-sm text-muted-foreground list-disc pl-5 space-y-1 leading-relaxed">
              <li>Implemented API test automation to improve coverage for REST and SOAP services.</li>
              <li>Contributed to backend enhancements and debugging in Python and Node.js microservices.</li>
              <li>Assisted with data analysis and reporting for business intelligence.</li>
              <li>Documented system flows and test cases to speed up onboarding.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mt-20 reveal">
        <SectionHeading>Skills</SectionHeading>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {/* Python */}
          <div className="glass glow-ring rounded-xl p-4 flex items-center gap-3">
            <svg width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path fill="#3776AB" d="M12.06 2c-5.38 0-5.04 2.34-5.04 2.34v2.43h5.13v.73H4.7S2 7.4 2 12.06s2.34 5.04 2.34 5.04h2.43v-5.13h.73v5.13s-.07 2.7 4.59 2.7 5.04-2.34 5.04-2.34v-2.43h-5.13v-.73h7.45s2.7.07 2.7-4.59-2.34-5.04-2.34-5.04h-2.43v5.13h-.73V4.34S17.44 2 12.06 2Z"/>
            </svg>
            <span className="text-sm font-medium">Python</span>
          </div>
          {/* Machine Learning */}
          <div className="glass glow-ring rounded-xl p-4 flex items-center gap-3">
            <svg width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path fill="#a78bfa" d="M12 2a1 1 0 0 1 1 1v2.05a7.001 7.001 0 0 1 6 6.9H21a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1 5 5 0 0 0-10 0 1 1 0 0 1-1 1H3a1 1 0 1 1 0-2h1.99A7.001 7.001 0 0 1 11 5.05V3a1 1 0 0 1 1-1Zm0 20a1 1 0 0 1-1-1v-2.05a7.001 7.001 0 0 1-6-6.9H3a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1 5 5 0 0 0 10 0 1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-1.99A7.001 7.001 0 0 1 13 18.95V21a1 1 0 0 1-1 1Z"/>
            </svg>
            <span className="text-sm font-medium">Machine Learning</span>
          </div>
          {/* React */}
          <div className="glass glow-ring rounded-xl p-4 flex items-center gap-3">
            <svg width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <g fill="none" stroke="#61DAFB" strokeWidth="1.5">
                <ellipse cx="12" cy="12" rx="10" ry="4.5"/>
                <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"/>
                <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)"/>
              </g>
              <circle cx="12" cy="12" r="1.8" fill="#61DAFB"/>
            </svg>
            <span className="text-sm font-medium">React</span>
          </div>
          {/* Next.js */}
          <div className="glass glow-ring rounded-xl p-4 flex items-center gap-3">
            <svg width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <circle cx="12" cy="12" r="10" fill="#111827"/>
              <path d="M7 12c0-2.76 2.24-5 5-5h5v10h-5c-2.76 0-5-2.24-5-5Z" fill="#fff" opacity=".9"/>
              <path d="M12 7l5 10" stroke="#fff" strokeWidth="1.2"/>
            </svg>
            <span className="text-sm font-medium">Next.js</span>
          </div>
          {/* Flask */}
          <div className="glass glow-ring rounded-xl p-4 flex items-center gap-3">
            <svg width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M7 3h10" stroke="#e5e7eb" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M9 3v2c0 1.657 1.343 3 3 3s3-1.343 3-3V3" stroke="#e5e7eb" strokeWidth="1.5"/>
              <path d="M5 8h14l-1.5 9a4 4 0 0 1-4 3H10.5a4 4 0 0 1-4-3L5 8Z" fill="#111827" stroke="#e5e7eb" strokeWidth="1.5"/>
            </svg>
            <span className="text-sm font-medium">Flask</span>
          </div>
          {/* Selenium */}
          <div className="glass glow-ring rounded-xl p-4 flex items-center gap-3">
            <svg width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="3" fill="#43B02A"/>
              <path d="M7 15l2.5 2.5L17 10" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-sm font-medium">Selenium</span>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mt-28 reveal">
        <SectionHeading>Projects</SectionHeading>
        <div className="space-y-10">
          {/* Row 1 */}
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 items-center">
            <div className="glass glow-ring rounded-xl p-6 order-2 md:order-1">
              <h3 className="font-semibold">AI-Powered Smart City Traffic Management System</h3>
              <p className="text-sm text-muted-foreground mt-2">Real-time platform that detects vehicles/pedestrians, predicts congestion, and optimizes traffic lights using reinforcement learning. Includes admin dashboard and citizen app with live heatmaps and best-route suggestions.</p>
              <ul className="mt-3 text-sm text-muted-foreground list-disc pl-5 space-y-1">
                <li>Real-time detection from CCTV feeds (YOLOv8 / Detectron2)</li>
                <li>Traffic density forecasting with LSTM/TCN</li>
                <li>Smart signal control via RL (DQN/PPO)</li>
                <li>Heatmaps, shortest paths, analytics dashboard</li>
              </ul>
              <div className="mt-4 flex gap-4 text-sm">
                <Link href="#" className="hover:underline text-primary">Live</Link>
                <Link href="#" className="hover:underline text-primary">Code</Link>
                <Link href="#" className="hover:underline text-primary">Case Study</Link>
              </div>
              {/* Tech Stack */}
              <div className="mt-5 tech-stack text-xs text-muted-foreground">
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path fill="#3776AB" d="M12.06 2c-5.38 0-5.04 2.34-5.04 2.34v2.43h5.13v.73H4.7S2 7.4 2 12.06s2.34 5.04 2.34 5.04h2.43v-5.13h.73v5.13s-.07 2.7 4.59 2.7 5.04-2.34 5.04-2.34v-2.43h-5.13v-.73h7.45s2.7.07 2.7-4.59-2.34-5.04-2.34-5.04h-2.43v5.13h-.73V4.34S17.44 2 12.06 2Z"/></svg>
                  <span>Python</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path fill="#a78bfa" d="M12 2a1 1 0 0 1 1 1v2.05a7.001 7.001 0 0 1 6 6.9H21a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1 5 5 0 0 0-10 0 1 1 0 0 1-1 1H3a1 1 0 1 1 0-2h1.99A7.001 7.001 0 0 1 11 5.05V3a1 1 0 0 1 1-1Zm0 20a1 1 0 0 1-1-1v-2.05a7.001 7.001 0 0 1-6-6.9H3a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1 5 5 0 0 0 10 0 1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-1.99A7.001 7.001 0 0 1 13 18.95V21a1 1 0 0 1-1 1Z"/></svg>
                  <span>CV/ML</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                    <g fill="none" stroke="#61DAFB" strokeWidth="1.5"><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)"/></g>
                  </svg>
                  <span>React</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><rect x="3" y="3" width="18" height="18" rx="3" fill="#111827"/><path d="M7 12c0-2.76 2.24-5 5-5h5v10h-5c-2.76 0-5-2.24-5-5Z" fill="#fff" opacity=".9"/><path d="M12 7l5 10" stroke="#fff" strokeWidth="1.2"/></svg>
                  <span>Next.js</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M7 3h10" stroke="#e5e7eb" strokeWidth="1.5" strokeLinecap="round"/><path d="M9 3v2c0 1.657 1.343 3 3 3s3-1.343 3-3V3" stroke="#e5e7eb" strokeWidth="1.5"/><path d="M5 8h14l-1.5 9a4 4 0 0 1-4 3H10.5a4 4 0 0 1-4-3L5 8Z" fill="#111827" stroke="#e5e7eb" strokeWidth="1.5"/></svg>
                  <span>FastAPI/Flask</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><rect x="2" y="4" width="20" height="14" rx="2" fill="#231f20"/><path d="M5 8h3v2H5zM10 8h3v2h-3zM15 8h3v2h-3zM5 11h3v2H5zM10 11h3v2h-3zM15 11h3v2h-3z" fill="#ff9900"/></svg>
                  <span>Kafka</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><ellipse cx="12" cy="12" rx="9" ry="9" fill="#336791"/><path d="M7 12h10M12 7v10" stroke="#fff" strokeWidth="1.5"/></svg>
                  <span>PostgreSQL/PostGIS</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" fill="#d92d2d"/><circle cx="8" cy="12" r="3" fill="#fff"/></svg>
                  <span>Redis</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M3 16l9-9 9 9" stroke="#0db7ed" strokeWidth="2" fill="none"/></svg>
                  <span>Docker</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="9" fill="#326ce5"/><path d="M12 7l5 9H7l5-9z" fill="#fff"/></svg>
                  <span>Kubernetes</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M4 6h16v12H4z" fill="#232f3e"/><path d="M6 8h6v2H6zM6 11h12v2H6zM6 14h10v2H6z" fill="#ff9900"/></svg>
                  <span>AWS/GCP</span>
                </div>
              </div>
            </div>
            <div className="relative h-48 sm:h-60 md:h-64 rounded-xl overflow-hidden shadow-soft order-1 md:order-2">
              <Image src={trafficImg} alt="Smart City Traffic Management" fill className="object-cover" sizes="(min-width: 1024px) 32rem, (min-width: 640px) 24rem, 90vw" />
            </div>
          </div>
          {/* Row 2 */}
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 items-center">
            <div className="relative h-48 sm:h-60 md:h-64 rounded-xl overflow-hidden shadow-soft">
              <Image src={howToImg} alt="Fraud Detection & Risk Scoring" fill className="object-cover" sizes="(min-width: 1024px) 32rem, (min-width: 640px) 24rem, 90vw" />
            </div>
            <div className="glass glow-ring rounded-xl p-6">
              <h3 className="font-semibold">AI-Powered Real-Time Fraud Detection & Risk Scoring System</h3>
              <p className="text-sm text-muted-foreground mt-2">Real-time backend that ingests high-throughput transactions, scores fraud risk with ML/AI, and triggers alerts with explainability for compliance teams.</p>
              <ul className="mt-3 text-sm text-muted-foreground list-disc pl-5 space-y-1">
                <li>Streaming ingestion via Kafka/Pulsar; low-latency scoring</li>
                <li>Supervised models (XGBoost/LightGBM) + anomalies (IForest/Autoencoders)</li>
                <li>Graph features and GNNs for fraud-ring detection</li>
                <li>Risk engine with thresholds, alerts, and SHAP/LIME explanations</li>
              </ul>
              {/* Tech Stack */}
              <div className="mt-5 tech-stack text-xs text-muted-foreground">
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path fill="#3776AB" d="M12.06 2c-5.38 0-5.04 2.34-5.04 2.34v2.43h5.13v.73H4.7S2 7.4 2 12.06s2.34 5.04 2.34 5.04h2.43v-5.13h.73v5.13s-.07 2.7 4.59 2.7 5.04-2.34 5.04-2.34v-2.43h-5.13v-.73h7.45s2.7.07 2.7-4.59-2.34-5.04-2.34-5.04h-2.43v5.13h-.73V4.34S17.44 2 12.06 2Z"/></svg>
                  <span>Python</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M12 3l8 6-8 6-8-6 8-6Z" fill="#ff9900"/></svg>
                  <span>Kafka</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" fill="#d92d2d"/><circle cx="8" cy="12" r="3" fill="#fff"/></svg>
                  <span>Redis/Aerospike</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><ellipse cx="12" cy="12" rx="9" ry="9" fill="#336791"/><path d="M7 12h10M12 7v10" stroke="#fff" strokeWidth="1.5"/></svg>
                  <span>Postgres/TimescaleDB</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="9" fill="#005571"/><path d="M7 13h10M7 16h10M7 10h10" stroke="#fff" strokeWidth="1.3"/></svg>
                  <span>Elasticsearch</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M4 7h16v10H4z" fill="#0ea5e9"/><path d="M6 9h6v2H6zM6 12h12v2H6z" fill="#fff"/></svg>
                  <span>gRPC/REST</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M4 16l6-8 6 8" stroke="#f59e0b" strokeWidth="1.6" fill="none"/></svg>
                  <span>XGBoost/LightGBM</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M6 6h12v12H6z" fill="#ff6f61"/><circle cx="12" cy="12" r="3" fill="#fff"/></svg>
                  <span>TF/PyTorch</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="9" fill="#22c55e"/><path d="M8 12h8M12 8v8" stroke="#fff" strokeWidth="1.5"/></svg>
                  <span>Docker</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="9" fill="#326ce5"/><path d="M12 7l5 9H7l5-9z" fill="#fff"/></svg>
                  <span>Kubernetes</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M4 6h16v12H4z" fill="#1f2937"/><circle cx="8" cy="12" r="2" fill="#10b981"/><circle cx="12" cy="12" r="2" fill="#3b82f6"/><circle cx="16" cy="12" r="2" fill="#f59e0b"/></svg>
                  <span>Grafana/Prometheus</span>
                </div>
                <div className="stack-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M6 7h12v10H6z" fill="#111827"/><path d="M7 9h10M7 12h10M7 15h6" stroke="#22c55e"/></svg>
                  <span>CI/CD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}

      {/* Contact */}
      <section id="contact" className="mt-28 reveal">
        <SectionHeading>Contact</SectionHeading>
        <div className="grid sm:grid-cols-2 gap-10">
          <form className="space-y-4 glass glow-ring rounded-xl p-5">
            <input className="w-full rounded-md border border-white/10 bg-transparent px-4 py-2 text-sm" placeholder="Your name" />
            <input type="email" className="w-full rounded-md border border-white/10 bg-transparent px-4 py-2 text-sm" placeholder="Your email" />
            <textarea className="w-full rounded-md border border-white/10 bg-transparent px-4 py-2 text-sm h-32" placeholder="Message" />
            <button className="px-5 py-2 rounded-md btn-primary font-medium shadow-soft" type="button">Send</button>
          </form>
          <div className="text-sm text-muted-foreground space-y-3 glass glow-ring rounded-xl p-5">
            <p>Email: <a href="mailto:anujpandey111201@gmail.com" className="underline">anujpandey111201@gmail.com</a></p>
            <p>Location: Gurugram, Haryana, India</p>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/anuzpandey1?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="hover:text-primary">LinkedIn</a>
              <a href="https://github.com/anuzpandey1" className="hover:text-primary">GitHub</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
