import { Briefcase } from "lucide-react";

const experienceData = [
  {
    period: "May 2025 - Current",
    role: "UI/UX Designer and Front-End Developer",
    company: "Xoft Script",
  },
  {
    period: "Jan 2025 - Apr 2025",
    role: "IT Engineer and Front-End Developer",
    company: "Vistamed Pharmaceuticals Pvt Ltd",
  },
  {
    period: "Jul 2022 - Sep 2022",
    role: "Front-End Developer Internee",
    company: "Hashtech Systems Inc",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-label">EXPERIENCE</p>
          <h2 className="section-title">Work History</h2>
        </div>

        {/* Experience Cards */}
        <div className="max-w-3xl mx-auto space-y-6">
          {experienceData.map((exp, index) => (
            <div
              key={index}
              className="timeline-card group hover:border-secondary/50 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground transition-all duration-300">
                    <Briefcase size={24} />
                  </div>
                  <span className="text-secondary text-sm font-medium">
                    {exp.period}
                  </span>
                </div>
                <div className="md:ml-auto text-left md:text-right">
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-muted-foreground">{exp.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
