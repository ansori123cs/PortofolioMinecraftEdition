import { useState } from "react";
import BlockCard from "../minecraft/BlockCard";
import MinecraftButton from "../minecraft/MinecraftButton";
import ChestModal from "../minecraft/ChestModal";

interface Project {
  title: string;
  description: string;
  tech: string[];
  emoji: string;
  variant: "plank" | "wood" | "stone";
  fullDescription: string;
  features: string[];
  links: { demo?: string; github?: string };
}

const projects: Project[] = [
  {
    title: "Express.js Kaos Kaki Management API",
    description:
      "A RESTful API backend for managing product data, orders, and inventory for a kaos kaki e-commerce platform.",
    tech: ["Express.js", "TypeScript", "PostgreSQL", "DrizzleORM", "Arcjet"],
    emoji: "Express.js",
    variant: "plank",
    fullDescription:
      "This project implements a scalable and modular backend API for a kaos kaki management system. It supports CRUD operations on products, real-time inventory sync, authentication, and integrates core features like order tracking and admin interfaces. Developed using Express.js with TypeScript for type safety, PostgreSQL as the database, and DrizzleORM for efficient ORM workflows.",
    features: [
      "Product CRUD endpoints",
      "Order and inventory management",
      "User authentication and admin roles",
      "Stripe payment integration",
      "Comprehensive API documentation",
    ],
    links: {
      demo: "https://github.com/ansori123cs/KaosKakisWebsiteManagementBackend-ts",
      github:
        "https://github.com/ansori123cs/KaosKakisWebsiteManagementBackend-ts",
    },
  },
  {
    title: "Kaos Kaki Management Frontend",
    description:
      "Frontend dashboard for kaos kaki product management with real-time UI updates.",
    tech: ["Next.js", "Typescript", "Tailwind", "Chart.js", "Redis"],
    emoji: "Next.js",
    variant: "wood",
    fullDescription:
      "This dashboard frontend provides a visual platform for managing kaos kaki products, real-time price and stock tracking, historical charts, and alerts. WebSockets enable instantaneous updates between clients and backend services. Chart.js empowers data visualization, while Redis supports caching for high-performance interactions.",
    features: [
      "Live product and inventory dashboard",
      "Price and stock trend visualization",
      "Customizable alerts",
      "Responsive UI optimized for desktop and mobile",
      "Integrated news and notifications panel",
    ],
    links: {
      demo: "https://github.com/ansori123cs/KaosKakisWebsiteManagementFrontend",
      github:
        "https://github.com/ansori123cs/KaosKakisWebsiteManagementFrontend",
    },
  },
  {
    title: "Digital Marketing Monitoring App",
    description:
      "A collaborative task and campaign monitoring application with real-time updates.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    emoji: "React",
    variant: "plank",
    fullDescription:
      "An app designed for digital marketing teams to monitor campaigns and tasks in real time. Features include drag-and-drop boards, instant updates via WebSockets, team workspaces for organizing tasks, reminders for deliverables, and attachments for resource sharing. Built with React for the frontend, Node.js and Socket.io for real-time communication, and MongoDB for data persistence.",
    features: [
      "Live collaborative task boards",
      "Drag-and-drop workflow UI",
      "Team and user management",
      "Due date and status notifications",
      "Attachment support for project assets",
    ],
    links: {
      demo: "https://github.com/ansori123cs/DigitalMarketingCampaignApp",
      github: "https://github.com/ansori123cs/DigitalMarketingCampaignApp",
    },
  },
  {
    title: "Startup Landing Platform",
    description:
      "Landing page for a digital marketing, design, and software house startup to showcase services, portfolio, and brand identity.",
    tech: ["React", "Tailwind CSS", "TypeScript"],
    emoji: "React",
    variant: "wood",
    fullDescription:
      "A modern and responsive startup landing page designed to represent a digital marketing, design, and software house company. The platform focuses on clear service presentation, strong visual identity, and conversion-oriented sections such as call-to-action, portfolio highlights, and contact forms. Built with React and Tailwind CSS to ensure fast performance and clean UI across devices.",
    features: [
      "Responsive landing page layout",
      "Service and portfolio showcase sections",
      "Call-to-action and contact section",
      "Clean and modern UI design",
      "Optimized for performance and SEO",
    ],
    links: {
      demo: "https://github.com/ansori123cs/portofolioStartUp",
      github: "https://github.com/ansori123cs/portofolioStartUp",
    },
  },

  {
    title: "Padi Raya API",
    description:
      "A high-throughput REST API built with ASP.Net Core, designed for scale with caching and rate limiting.",
    tech: ["ASP.Net Core", "PostgreSQL", "Redis", "Docker"],
    emoji: "ASP.Net Core",
    variant: "plank",
    fullDescription:
      "A scalable backend service written in ASP.Net Core, optimized for performance under heavy load. It integrates Redis for caching hot data, implements rate limiting to protect API stability, and containerizes the service using Docker. Ideal for social features or applications requiring efficient resource handling.",
    features: [
      "Extremely fast request handling",
      "Redis caching for reduced database load",
      "Rate limiting for traffic control",
      "Containerized deployment via Docker",
      "Well-structured API documentation",
    ],
    links: {
      demo: "https://github.com/ansori123cs/SkripsiPadiRayaApp",
      github: "https://github.com/ansori123cs/SkripsiPadiRayaApp",
    },
  },
  {
    title: "Padi Raya APP",
    description:
      "Mobile-focused APP with React Native using Firebase and TypeScript.",
    tech: ["React Native", "Firebase", "TypeScript"],
    emoji: "React Native",
    variant: "wood",
    fullDescription:
      "A mobile app applications built with React Native. Utilizing Firebase for authentication and real-time database capabilities, this service supports features like leaderboards, achievements, and cloud synchronization for cross-device persistence. This ensures smooth gameplay interactions and consistent user experience.",
    features: [
      "User authentication via Firebase",
      "Global leaderboard support",
      "Achievement systems",
      "Offline sync support",
      "Cloud data persistence",
    ],
    links: {
      demo: "https://github.com/ansori123cs/PadiRayaAPINew",
      github: "https://github.com/ansori123cs/PadiRayaAPINew",
    },
  },
];

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isChestOpen, setIsChestOpen] = useState(false);

  const openChest = (project: Project) => {
    setSelectedProject(project);
    setIsChestOpen(true);
  };

  const closeChest = () => {
    setIsChestOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <section
      id="projects"
      className="py-20 relative bg-oak-plank-background bg-contain"
    >
      {/* Decorative blocks */}
      <div className="absolute top-10 left-5 w-8 h-8 bg-stone border-2 border-stone-dark opacity-30 hidden lg:block" />
      <div className="absolute bottom-20 right-10 w-12 h-12 bg-stone border-2 border-stone-dark opacity-20 hidden lg:block" />

      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="font-minecraft text-3xl sm:text-4xl text-card-foreground [text-shadow:3px_3px_0px_hsl(220_50%_15%)]">
              Project Chests
            </h2>
            <p className="font-minecraft text-sm text-card-foreground/80 mt-2">
              Click to explore each adventure
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <BlockCard
                key={project.title}
                variant={project.variant}
                className="animate-pixel-fade "
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Project Icon */}
                <div className="text-4xl mb-4 text-white text-center bg-dirt-dark/50 text-card-foreground border-2 border-border p-2">
                  {project.emoji}
                </div>

                {/* Project Title */}
                <h3 className="font-minecraft text-lg text-white bg-dirt-dark/50 text-card-foreground border-2 border-border text-center mb-3 mc-text-shadow">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="font-minecraft text-xs text-white  text-card-foreground/80 text-center mb-4 leading-relaxed bg-dirt-dark/50 border-2 border-border">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="font-minecraft text-xs px-2 py-1 bg-dirt-dark/50 text-card-foreground border-2 border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View Button */}
                <div className="flex justify-center">
                  <MinecraftButton
                    variant="primary"
                    size="sm"
                    onClick={() => openChest(project)}
                  >
                    Open Chest
                  </MinecraftButton>
                </div>
              </BlockCard>
            ))}
          </div>
        </div>
      </div>

      {/* Chest Modal */}
      <ChestModal
        isOpen={isChestOpen}
        onClose={closeChest}
        project={selectedProject}
      />
    </section>
  );
};

export default ProjectsSection;
