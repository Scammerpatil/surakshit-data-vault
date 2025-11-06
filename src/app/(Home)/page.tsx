"use client";
import {
  IconSparkles,
  IconChartLine,
  IconCloudUpload,
  IconFingerprint,
  IconBolt,
  IconReload,
  IconWorldUpload,
  IconShieldCheck,
  IconSend,
  IconCloud,
  IconLock,
  IconDatabase,
} from "@tabler/icons-react";
import { useState } from "react";
import toast from "react-hot-toast";

const features = [
  {
    icon: IconShieldCheck,
    title: "Blockchain Security",
    description:
      "Military-grade encryption with blockchain immutability. Your data ki complete protection.",
  },
  {
    icon: IconCloudUpload,
    title: "IPFS Storage",
    description:
      "Distributed peer-to-peer storage means no central server vulnerability. Truly decentralized.",
  },
  {
    icon: IconFingerprint,
    title: "Access Control",
    description:
      "Granular permissions and cryptographic keys ensure only authorized access to your data.",
  },
  {
    icon: IconBolt,
    title: "Lightning Fast",
    description:
      "Optimized protocols ensure quick data retrieval without compromising on security.",
  },
  {
    icon: IconReload,
    title: "Auto-Redundancy",
    description:
      "Automatic replication across nodes ensures data is always available, always recoverable.",
  },
  {
    icon: IconWorldUpload,
    title: "Global Access",
    description:
      "Access your data from anywhere in the world, anytime. True borderless storage.",
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden text-base-content px-10">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-linear-to-br from-primary/50 via-neutral to-primary/50 rounded-full opacity-20 blur-3xl animate-float"></div>
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-linear-to-br from-secondary/50 via-neutral to-secondary/50 rounded-full opacity-20 blur-3xl animate-float"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left space-y-4 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium">
                <IconSparkles className="w-4 h-4 text-primary" />
                <span className="text-base-content">
                  Blockchain based decentralized app
                </span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Data Gaya? Tension Nahi!{" "}
                <span className="bg-clip-text text-transparent bg-linear-to-r from-primary to-secondary">
                  Blockchain Se Bachao
                </span>
              </h1>

              <p className="text-xl text-neutral-foreground max-w-2xl">
                Blockchain based decentralised storage in cloud for Disaster
                Management System.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="btn btn-lg btn-primary hover:scale-105 transition-transform">
                  <IconSparkles className="w-5 h-5" />
                  Get Started
                </button>
                <button className="btn btn-lg btn-info btn-outline hover:scale-105 transition-transform">
                  <IconChartLine className="w-5 h-5" />
                  View Demo
                </button>
              </div>
            </div>
            {/* Right Content - Dashboard Preview */}
            <div
              className="relative animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-b/50 backdrop-blur-sm">
                <img
                  src={"/dashboard-preview.webp"}
                  alt="InstaPulse AI Dashboard Preview showing sentiment analysis charts and metrics"
                  className="w-1/2 h-auto mx-auto"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-primary/20 via-transparent to-secondary/20 pointer-events-none"></div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 bg-card p-4 rounded-xl shadow-lg border border-b animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-linear-to-tr from-primary/40 to-primary/20 rounded-full flex items-center justify-center">
                    <IconSparkles className="w-6 h-6 text-base-content" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">
                      Disaster Reported
                    </div>
                    <div className="text-xs text-neutral">1222</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-base-200 px-10">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Kya Hai{" "}
              <span className="bg-clip-text text-transparent bg-linear-to-r from-primary to-secondary">
                SurakshitDataVault ?{" "}
              </span>
            </h2>
            <p className="text-xl text-neutral-foreground max-w-2xl mx-auto">
              A revolutionary blockchain and IPFS-based decentralized disaster
              data storage system. Your data remains safe, secure, and
              accessible even when traditional servers fail.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: IconDatabase,
                title: "Decentralized Storage",
                description:
                  "No single point of failure. Your data is distributed across multiple nodes using IPFS technology.",
              },
              {
                icon: IconLock,
                title: "Tamper-Proof Security",
                description:
                  "Blockchain ensures your data cannot be altered or corrupted. Immutable and cryptographically secured.",
              },
              {
                icon: IconCloud,
                title: "Disaster-Proof",
                description:
                  "Natural disasters, server crashes, or network failures won't affect your data accessibility.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="card bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in border border-b"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-body">
                  <div className="w-16 h-16 bg-linear-to-tr from-primary/40 to-primary/20 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                    <feature.icon className="w-8 h-8 text-base-content" />
                  </div>
                  <h3 className="card-title text-xl mb-2">{feature.title}</h3>
                  <p className="text-neutral-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-10 bg-neutral/30" id="features">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Powerful{" "}
              <span className="bg-clip-text text-transparent bg-linear-to-r from-primary to-secondary">
                Features
              </span>
            </h2>
            <p className="text-xl text-neutral-foreground max-w-2xl mx-auto">
              Enterprise-grade features designed for maximum security and
              reliability
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in border border-b"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-body">
                  <div className="w-16 h-16 bg-linear-to-tr from-primary/40 to-primary/20 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                    <feature.icon className="w-8 h-8 text-base-content" />
                  </div>
                  <h3 className="card-title text-xl mb-2">{feature.title}</h3>
                  <p className="text-neutral-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-base-200">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
              <p className="text-xl text-base-content/70">
                Have questions? We'd love to hear from you.
              </p>
            </div>
            <div className="max-w-5xl bg-base-100 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-4 px-10 py-8">
                <fieldset className="fieldset">
                  <legend className="legend">
                    Name <span className="text-error">*</span>
                  </legend>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="input input-bordered input-primary w-full"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="legend">
                    Email <span className="text-error">*</span>
                  </legend>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    className="input input-bordered input-primary w-full"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="legend">
                    Message <span className="text-error">*</span>
                  </legend>
                  <textarea
                    className="textarea textarea-bordered h-32 textarea-primary w-full"
                    placeholder="Your message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                  ></textarea>
                </fieldset>
                <button type="submit" className="btn btn-primary w-full gap-2">
                  Send Message
                  <IconSend size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
