import { GraduationCap } from "lucide-react";

const educationData = [
  {
    period: "2019 - 2023",
    degree: "BS In Computer Science",
    institution: "UET Taxila",
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-label">EDUCATION</p>
          <h2 className="section-title">Academic Background</h2>
        </div>

        {/* Education Cards */}
        <div className="max-w-3xl mx-auto space-y-6">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className="timeline-card group hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <GraduationCap size={24} />
                  </div>
                  <span className="text-primary text-sm font-medium">
                    {edu.period}
                  </span>
                </div>
                <div className="md:ml-auto text-left md:text-right">
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-muted-foreground">{edu.institution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
