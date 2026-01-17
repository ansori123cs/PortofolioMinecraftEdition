import { Clock, Coffee, GitBranch, Package } from "lucide-react";
import WoodenSign from "../minecraft/WoodenSign";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative bg-stone-bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-8 h-8 bg-stone" />
        <div className="absolute top-20 right-20 w-6 h-6 bg-stone-dark" />
        <div className="absolute bottom-20 left-1/4 w-10 h-10 bg-stone" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="font-minecraft text-3xl sm:text-4xl text-foreground [text-shadow:3px_3px_0px_hsl(200_40%_40%)]">
              About Me
            </h2>
          </div>

          {/* Wooden Sign Content */}
          <div className="flex justify-center mb-16">
            <WoodenSign title="About Me " className="max-w-2xl w-full">
              <div className="space-y-4 text-sm sm:text-base leading-relaxed">
                <p>
                  I am an Information Systems graduate with a strong passion for
                  software engineering, particularly in{" "}
                  <span className="text-gold">
                    full-stack web development with a backend focus.
                  </span>
                </p>
                <p>
                  I have hands-on experience building scalable and maintainable
                  web applications using{" "}
                  <span className="text-gold">
                    ASP.NET Core, Laravel, React, and SQL-based databases.
                  </span>{" "}
                  I enjoy solving complex technical problems and improving
                  system performance through RESTful API design, database
                  optimization, and CI/CD automation using Docker and GitHub
                  Actions.
                </p>
                <p>
                  During my internship at Badan Pendapatan Daerah Kota Surabaya,
                  I developed and optimized responsive web-based systems that
                  significantly improved operational efficiency and application
                  performance.
                </p>
                <p>
                  I am eager to collaborate in dynamic environments that value{" "}
                  <span className="text-gold">
                    backend scalability, secure system design, clean user
                    interfaces, and modern DevOps practices.
                  </span>
                </p>
              </div>
            </WoodenSign>
          </div>

          {/* Stats blocks */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "2+", label: "Years Exp", emoji: <Clock /> },
              { value: "10+", label: "Projects", emoji: <Package /> },
              { value: "100+", label: "Commits", emoji: <GitBranch /> },
              { value: "∞", label: "Coffee", emoji: <Coffee /> },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-plank-background bg-contain p-4 text-center block-lift"
              >
                <div className="flex text-2xl mb-1 justify-center text-white ">
                  {stat.emoji}
                </div>
                <div className="font-minecraft text-2xl p-2 sm:text-3xl text-gold  bg-black/30 backdrop-sepia-50 [text-shadow:2px_2px_0px_hsl(0_0%_0%_/_0.5)]">
                  {stat.value}
                </div>
                <div className="font-minecraft text-xs p-2 bg-black/30 backdrop-sepia-50 sm:text-sm text-white uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
