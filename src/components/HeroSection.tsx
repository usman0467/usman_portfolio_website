import { Github, Linkedin, UserPlus, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center pt-20 pb-16 relative overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Hi, I'm{" "}
                <span className="gradient-text-primary">Muhammad Usman</span>
              </h1>
              <p className="text-xl md:text-2xl lg:text-3xl text-foreground font-medium">
                A dedicated{" "}
                <span className="gradient-text-secondary">Front-End Developer</span>
              </p>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                building high-performance, adaptive, and intuitive web interfaces.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/usman0467"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-muted/50 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
              >
                <Github size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-usman-0145311b7"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-muted/50 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
              >
                <Linkedin size={22} />
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button variant="heroOutline" size="lg" asChild>
                <a href="#contact">
                  <UserPlus size={20} />
                  CONTACT ME
                </a>
              </Button>
              <Button variant="hero" size="lg" asChild>
                <a
                  href="https://drive.google.com/file/d/13lNxxVTICY7VkH8p9d4Jw4vuR7aCfn4V/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download size={20} />
                  GET RESUME
                </a>
              </Button>
            </div>
          </div>

          {/* Right - Code Block */}
          <div
            className="code-block animate-slide-in-right hidden md:block"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="code-header">
              <div className="code-dot bg-red-500" />
              <div className="code-dot bg-yellow-500" />
              <div className="code-dot bg-green-500" />
            </div>
            <pre className="p-6 text-sm md:text-base overflow-x-auto">
              <code className="font-mono">
                <span className="text-secondary">const</span>{" "}
                <span className="text-primary">coder</span>{" "}
                <span className="text-secondary">=</span>{" "}
                <span className="text-foreground">{"{"}</span>
                {"\n"}
                {"  "}
                <span className="text-muted-foreground">name:</span>{" "}
                <span className="text-accent">'Muhammad Usman'</span>,{"\n"}
                {"  "}
                <span className="text-muted-foreground">skills:</span>[
                <span className="text-accent">'React'</span>,{" "}
                <span className="text-accent">'Next.JS'</span>,{" "}
                <span className="text-accent">'Vue.JS'</span>,{" "}
                <span className="text-accent">'Php'</span>,{"\n"}
                {"           "}
                <span className="text-accent">'MySql'</span>,{" "}
                <span className="text-accent">'Redux-Toolkit'</span>,{" "}
                <span className="text-accent">'Axios'</span>,{"\n"}
                {"           "}
                <span className="text-accent">'Bootstrap'</span>,{" "}
                <span className="text-accent">'Tailwind'</span>,{" "}
                <span className="text-accent">'Material UI'</span>,{"\n"}
                {"           "}
                <span className="text-accent">'UI/UX Design'</span>,{"\n"}
                {"           "}
                <span className="text-accent">'Team-Leader'</span>],{"\n"}
                {"  "}
                <span className="text-muted-foreground">hardWorker:</span>{" "}
                <span className="text-primary">true</span>,{"\n"}
                {"  "}
                <span className="text-muted-foreground">quickLearner:</span>{" "}
                <span className="text-primary">true</span>,{"\n"}
                {"  "}
                <span className="text-muted-foreground">problemSolver:</span>{" "}
                <span className="text-primary">true</span>,{"\n"}
                {"  "}
                <span className="text-muted-foreground">hireable:</span>{" "}
                <span className="text-secondary">function</span>() {"{"}
                {"\n"}
                {"    "}
                <span className="text-secondary">return</span> ({"\n"}
                {"      "}
                <span className="text-secondary">this</span>.hardWorker{" "}
                <span className="text-secondary">&&</span>
                {"\n"}
                {"      "}
                <span className="text-secondary">this</span>.problemSolver{" "}
                <span className="text-secondary">&&</span>
                {"\n"}
                {"      "}
                <span className="text-secondary">this</span>.skills.length{" "}
                <span className="text-secondary">&gt;=</span>{" "}
                <span className="text-primary">5</span>
                {"\n"}
                {"    "});{"\n"}
                {"  "}
                {"}"};{"\n"}
                {"}"};
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
