import type { MusicPortfolioContent } from "@/types/portfolio";
import { education } from "@/content/education";

export const musicPortfolio: MusicPortfolioContent = {
  leadershipExperience: [],
  instrumentalInstruction: [],
  instruments: ["Piano", "Guitar", "Trumpet", "Drums"],
  theoryTopics: ["Music theory", "Harmony", "Chord progressions"],
  works: [],
  software: ["MuseScore", "Sibelius"],
  evidence: [],
  education: education.filter((item) => item.area === "Music"),
};
