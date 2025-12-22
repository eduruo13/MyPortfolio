import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 0,
    title: "My portfolio",
    description: "This project consists of creating a modern and interactive web portfolio developed with React.js. Its purpose is to professionally showcase my skills, experience, and projects, providing a clean, fast, and fully responsive interface.",
    image: "/projects/portfolio.png",
    tags: ["Reactjs", "Web", "Html", "CSS", "Javascript", "TailwindCSS"],
    demoUrl: "#",
  },
  {
    id: 1,
    title: "MyCV",
    description: "A pixel art RPG where you manage resources, interact with NPCs, and upgrade your village. It features melee, magic, and ranged attacks with a stamina system, along with weapons and special attacks that consume mana. The game includes item collection and real-time hero switching, each with unique abilities. This project is my Final Degree Project (TFG), applying my skills in programming, game design, and interactive mechanics.",
    image: "/projects/project0.gif",
    tags: ["Web", "Html", "CSS", "Javascript"],
    demoUrl: "#",
  },
  {
    id: 2,
    title: "Projects on EY",
    description: "This projects highlights my professional experience across both web development and robotic process automation. I have participated in web-based projects as well as automation initiatives using UiPath during my time at Ernst & Young. These experiences allowed me to work with multidisciplinary teams, optimize business processes, and contribute to solutions that enhanced efficiency and digital transformation within the organization.",
    image: "/projects/web-development.png",
    tags: ["Web", "Uipath", "Html", "Css", "Javascript"],
    demoUrl: "#",
  },
  {
    id: 3,
    title: "Dungeon heroes",
    description: "A pixel art RPG where you manage resources, interact with NPCs, and upgrade your village. It features melee, magic, and ranged attacks with a stamina system, along with weapons and special attacks that consume mana. The game includes item collection and real-time hero switching, each with unique abilities. This project is my Final Degree Project (TFG), applying my skills in programming, game design, and interactive mechanics.",
    image: "/projects/project0.gif",
    tags: ["Unity", "RPG", "2D", "Pixel-art"],
    demoUrl: "#",
  },
  {
    id: 4,
    title: "Joe's farm",
    description:
      "This game, developed as a class assignment, is a beat 'em up with melee combat and level progression. A state machine was implemented to manage each character's behavior.",
    image: "/projects/project1.gif",
    tags: ["Unity", "2D", "Fighting", "Adventure"],
    demoUrl: "#",
  },
  {
    id: 5,
    title: "Temple treason",
    description:
      "Game developed for a game jam, in which I was in charge of programming the first three puzzles, implementing the sound system and the environment destruction mechanic caused by the final boss.",
    image: "/projects/project2.gif",
    tags: ["Unity", "3D", "Puzzle", "Exploration"],
    demoUrl: "https://fullbacongames.itch.io/temple-treason",
  },
  {
    id: 6,
    title: "Yetilette",
    description:
      "Game developed for a game jam, consisting of three minigames. I focused mainly on programming a Punch-Out style level, implementing a state machine to manage the behavior of each character.",
    image: "/projects/project3.gif",
    tags: ["Unity","2D", "3D", "Fighting", "Punch-out"],
    demoUrl: "https://fullbacongames.itch.io/yetilette",
  },
  {
    id: 7,
    title: "Metal chest",
    description:
      "Game developed for a game jam, where I was in charge of implementing the mimic's attack system, as well as the different menus, HUDs and some secondary mechanics intended to attract adventurers.",
    image: "/projects/project4.gif",
    tags: ["Unity", "Stealth", "Dungeons", "3D"],
    demoUrl: "https://fullbacongames.itch.io/metal-chest",
  },
  {
    id: 8,
    title: "PortfolioWeb",
    description:
      "Portfolio developed as part of a personal project, where I was responsible for designing and developing each section. In this project, I focused on creating an visually appealing and easy-to-navigate experience, using current tools and technologies to ensure optimal performance across different devices. Additionally, I implemented interactive features that allow visitors to explore my work smoothly, while showcasing my skills in design, front-end development, and web programming.",
    image: "/projects/portfolioWeb.png",
    tags: ["Web", "Html", "CSS", "Javascript"],
    demoUrl: "https://portfolio-web-nine-navy.vercel.app/sobre-mi.html",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

       
      </div>
    </section>
  );
};