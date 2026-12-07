export const referenceProjects = [
  {
    id: "project-3",
    slug: "memento",
    title: "Memento",
    description:
      "A photo archive for organizing memories, detecting duplicate files and rediscovering moments.",
    category: "Full-stack development, creative applications, UI/UX",
    group: "Featured",
    problem:
      "Personal photographs become scattered across devices and folders, making meaningful memories difficult to organize, discover and manage.",
    solution:
      "Albums organize photos, Memory Capsules save them for a future date, and Memory Cinema turns a collection into a slideshow. Photo Detective helps find files that need attention.",
    approach:
      "Memento compares SHA-256 file checksums to find exact duplicates. A separate rule-based search interprets supported phrases to find photos in the archive.",
    features: [
      "Drag-and-drop photo uploads",
      "Album creation and organization",
      "Interactive masonry gallery",
      "SHA-256 checksum-based duplicate detection",
      "Photo metadata, descriptions and tags",
      "Rule-based natural-language search",
      "Memory Capsules with future unlock dates",
      "Memory Cinema slideshows",
      "Memory Rewind",
      "On This Day memories",
      "Photo Detective for duplicate, oversized, missing and low-quality images",
      "Storage information and analytics",
    ],
    techStack: [
      "React.js",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Multer",
      "Sharp",
      "Framer Motion",
      "REST APIs",
    ],
    status: "Prototyped",
    statusDetail: "Hackathon prototype",
    githubUrl: "https://github.com/RishitaSriya/Memento",
    screenshots: [
      {
        src: "/images/projects/memento-gallery.jpg",
        alt: "Memento’s photo gallery with sample photos of mountains, a sunset, a street and a forest",
        caption: "Photo gallery with Memento’s built-in sample collection",
      },
      {
        src: "/images/projects/memento-cinema.jpg",
        alt: "Memory Cinema displaying a forest photo with a caption and slideshow controls",
        caption: "Memory Cinema playing back photos from the sample collection",
      },
    ],
    featured: true,
    published: true,
    repositoryVisibility: "public",
  },
  {
    id: "project-4",
    slug: "smart-emergency-traffic-routing",
    title: "Smart Emergency Traffic Routing",
    description:
      "A weighted-graph simulation that explores emergency routes with Dijkstra’s algorithm.",
    category: "Computer science, data structures and algorithms, simulation",
    group: "Featured",
    problem:
      "Changing road conditions and congestion can make the geographically shortest route different from the fastest available route for emergency vehicles.",
    solution:
      "An interactive emergency traffic simulation applying Dijkstra's shortest-path algorithm to a weighted road network.",
    approach:
      "Junctions are vertices and road travel times are edge weights. Dijkstra’s algorithm uses a min-heap to choose the next junction. Changing a simulated travel time recalculates the route and shows how the queue and path change.",
    features: [
      "Interactive emergency traffic control center",
      "Graph-based road network",
      "Dijkstra's algorithm",
      "Min-heap priority queue",
      "Dynamic traffic-weight updates",
      "Route recalculation",
      "Shortest-route visualization",
      "Step-by-step algorithm execution",
      "Edge relaxation visualization",
      "Priority queue visualization",
      "Handling disconnected destinations",
      "Automated unit tests",
    ],
    techStack: [
      "Python",
      "HTML",
      "CSS",
      "JavaScript",
      "REST APIs",
      "Graph data structures",
      "Dijkstra's algorithm",
      "Heapq",
      "Unittest",
    ],
    status: "Prototyped",
    statusDetail: "Hackathon simulation prototype",
    githubUrl:
      "https://github.com/RishitaSriya/SMART-EMERGENCY-TRAFFIC-ROUTING",
    screenshots: [
      {
        src: "/images/projects/emergency-traffic-route.jpg",
        alt: "Traffic routing simulator highlighting the fastest route through the road network to City Hospital",
        caption: "Calculated route from Central Junction to City Hospital",
      },
      {
        src: "/images/projects/emergency-traffic-steps.jpg",
        alt: "The Dijkstra tracer showing the current junction, candidate travel times and min-heap priority queue",
        caption:
          "Step three of the route calculation, with updated travel times and the priority queue",
      },
    ],
    featured: true,
    published: true,
    repositoryVisibility: "public",
  },
];
