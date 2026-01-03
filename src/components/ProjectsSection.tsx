import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

import messageMomentImg from "@/assets/message_moment.png";
import couchImg from "@/assets/couch.png";
import tradableAppImg from "@/assets/tradable_app.png";
import synapsifyImg from "@/assets/synapsify.png";
import realEstateImg from "@/assets/real_estate.png";
import socialAppImg from "@/assets/social_app.png";

const projectsData = [
  {
    title: "Message Moment",
    description:
      "A reliable and trustworthy platform for discreet conversation between known parties with secure messaging features.",
    image: messageMomentImg,
    link: "https://message-moment-sigma.vercel.app/",
    type: "Web App",
  },
  {
    title: "Couch",
    description:
      "Creating a global community of mindful individuals with teletherapy, wellness store, and community features.",
    image: couchImg,
    link: "https://couch-one.vercel.app/",
    type: "Web App",
  },
  {
    title: "Tradable App",
    description:
      "A no-code builder that supports complex strategies. Build, test, automate and share crypto bots with the community.",
    image: tradableAppImg,
    link: "https://tradable-app.vercel.app/",
    type: "Web App",
  },
  {
    title: "Synapsify",
    description:
      "Premium dedicated GPU servers and clusters for ML cloud computing with model inference services.",
    image: synapsifyImg,
    link: "https://synapsify-lyart.vercel.app/",
    type: "Web App",
  },
  {
    title: "Real Estate App",
    description:
      "A mobile app UI/UX design for a real estate application to help users find their perfect home.",
    image: realEstateImg,
    link: "https://www.figma.com/proto/qWovfcLK3Joc6nWx9668Nb/Real-Estate?node-id=3-731&p=f&t=49qBVo14rur3xdFC-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1",
    type: "Figma Design",
  },
  {
    title: "Social App",
    description:
      "A social media mobile app UI/UX design featuring profile management, chats, notifications, and settings.",
    image: socialAppImg,
    link: "https://www.figma.com/proto/wZOvXcX8e1ZLULMXVMzKKp/Social-App?node-id=2-552&t=fpHKnAatkHsvivbE-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A12",
    type: "Figma Design",
  },
];

const ProjectsSection = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? projectsData : projectsData.slice(0, 4);

  return (
    <section id="projects" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="section-label">PROJECTS</p>
          <h2 className="section-title">Featured Work</h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.map((project, index) => (
            <div key={index} className="project-card group">
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="project-overlay">
                <span className="text-xs text-primary font-medium mb-1">
                  {project.type}
                </span>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                <Button
                  variant="default"
                  size="sm"
                  className="w-fit"
                  onClick={() => window.open(project.link, "_blank")}
                >
                  <ExternalLink size={16} />
                  View Project
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Show More Button */}
        {projectsData.length > 4 && (
          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "Show Less" : "Show More"}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
