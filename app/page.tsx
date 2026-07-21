import type { Metadata } from "next";
import { StarterExperience } from "./starter-experience";

export const metadata: Metadata = {
  title: "OpenGuild — Learning Community Starter",
  description:
    "An open-source starter for program discovery, member communities, and learning networks.",
};

export default function Home() {
  return <StarterExperience />;
}
