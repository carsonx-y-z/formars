export type Symptom = {
  id: string;
  title: string;
  description: string;
  lottieSrc: string;
};

export const symptoms: Symptom[] = [
  {
    id: "afternoon-crash",
    title: "The Afternoon Crash",
    description: "Waking up tired and hitting a wall by 2 PM?",
    lottieSrc: "/lottie/g-1-Cinematic.json",
  },
  {
    id: "soft-gains",
    title: "Soft Gains:",
    description:
      "Hitting the gym hard but losing muscle mass and gaining stubborn belly fat?",
    lottieSrc: "/lottie/g-2-Cinematic.json",
  },
  {
    id: "zero-drive",
    title: "Zero Drive:",
    description:
      "A fading libido and a lack of enthusiasm for the things you love?",
    lottieSrc: "/lottie/g-3-Cinematic.json",
  },
  {
    id: "foggy-thinking",
    title: "Foggy Thinking:",
    description:
      "Missing that sharp, decisive mental clarity you used to rely on?",
    lottieSrc: "/lottie/g-4-Cinematic.json",
  },
];
