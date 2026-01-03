import profileImage from "@/assets/profile.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-32 relative">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-12 bg-muted/30 h-48 rounded-l-xl flex items-center justify-center">
        <span className="text-muted-foreground text-xs uppercase tracking-widest rotate-90 whitespace-nowrap">
          About Me
        </span>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div className="space-y-6">
            <div>
              <p className="section-label">WHO I AM?</p>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm a Bachelor of Science in Computer Science graduate from UET
              Taxila. As a Front-End Developer and UI/UX Designer, I specialize
              in React, JavaScript, and creating responsive, performance-driven
              web applications.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              My strengths include modern frontend frameworks, custom
              animations, SEO optimization, and a solid foundation in
              programming and databases. I'm passionate about creating intuitive
              digital experiences and continuously improving my skills to stay
              ahead in the evolving tech landscape.
            </p>
          </div>

          {/* Right - Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-64 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden border-4 border-primary/20 glow-primary">
                <img
                  src={profileImage}
                  alt="Muhammad Usman"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-secondary/30 rounded-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-20 h-20 border-2 border-primary/30 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
