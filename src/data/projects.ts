export interface Project {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  status?: "public" | "private" | "todo";
}

export const projects: Project[] = [
  {
    title: "Shardveil",
    description: "Python roguelike dungeon crawler built as a focused game-development study project.",
    tags: ["Python", "Arcade", "Roguelike"],
    href: "https://github.com/skulhex/shardveil",
    status: "public"
  },
  {
    title: "Hollow Grid",
    description: "Hex-grid multiplayer strategy game built with Godot and a Node.js WebSocket server.",
    tags: ["Godot", "GDScript", "WebSocket"],
    href: "https://github.com/skulhex/hollow-grid",
    status: "public"
  },
  {
    title: "Royal Game of Ur",
    description: "Console implementation of the ancient Royal Game of Ur board game in Python.",
    tags: ["Python", "CLI", "Board game"],
    href: "https://github.com/skulhex/royal-game-of-ur",
    status: "public"
  },
  {
    title: "Hexworks",
    description: "Minecraft Fabric mod written in Java. TODO: replace with a more exact public description.",
    tags: ["Java", "Fabric", "Minecraft"],
    href: "https://github.com/skulhex/hexworks",
    status: "public"
  },
  {
    title: "Ujin Display Hackathon",
    description: "Smart display information system for residential complexes: a control panel creates templates, registers displays, and assigns content served through a backend API.",
    tags: ["FastAPI", "React", "React Native", "MySQL", "Docker"],
    href: "https://github.com/sekrittt/hahaton_project",
    status: "public"
  },
  {
    title: "Zeroserver / self-hosted infrastructure",
    description: "Private Linux self-hosting and infrastructure work. Public details will be added later when the hub is ready.",
    tags: ["Linux", "Docker", "Self-hosting"],
    status: "private"
  }
];
