import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";

export type Category = "All" | "Portraits" | "Events" | "Street" | "Nature";

export interface PortfolioImage {
  id: string;
  src: string;
  title: string;
  category: Category;
  description?: string;
}

export const portfolioImages: PortfolioImage[] = [
  { id: "1", src: portfolio1, title: "The Agbada Series", category: "Portraits", description: "A study of grace and tradition — a young man in crisp white agbada, captured under warm evening light that traces the contours of melanin skin." },
  { id: "2", src: portfolio2, title: "Sacred Vows", category: "Events", description: "A vibrant Nigerian traditional wedding in full aso-oke splendour. The couple shares an intimate gaze amid a sea of colourful attire and joyful celebration." },
  { id: "3", src: portfolio3, title: "Lagos After Dark", category: "Street", description: "The electric pulse of a Lagos night market — neon reflections dancing on rain-soaked pavement as vendors and buyers navigate the beautiful chaos." },
  { id: "4", src: portfolio4, title: "Highland Dawn", category: "Nature", description: "First light breaks over the Nigerian highlands, mist weaving through tropical canopy in a scene of breathtaking, untouched grandeur." },
  { id: "5", src: portfolio5, title: "Lines of Wisdom", category: "Portraits", description: "A character study of an elder adorned in traditional beadwork — every wrinkle a story, every bead a memory, lit by dramatic Rembrandt lighting." },
  { id: "6", src: portfolio6, title: "Afrobeats Live", category: "Events", description: "Raw energy under purple and gold spotlights — an Afrobeats performer commands the stage while the crowd surges forward in ecstatic motion." },
];

export const categories: Category[] = ["All", "Portraits", "Events", "Street", "Nature"];
