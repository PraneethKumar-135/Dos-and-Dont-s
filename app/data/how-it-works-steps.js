import { CheckCircle, XCircle } from "lucide-react";

export const steps = [
  {
    title: "Search for a Place",
    description: "Head to the homepage and jump into the Search Places bar.",
  },
  {
    title: "Find Your Spot",
    description:
      "Type in the place you're curious about and pick the right one from the list that pops up.",
  },
  {
    title: "Open the Dos & Don'ts",
    description: (
      <>
        You&apos;ll instantly see a handy list of what to do{" "}
        <CheckCircle className="inline w-5 h-5 text-green-500 mr-1" />
        and what to avoid{" "}
        <XCircle className="inline w-5 h-5 text-red-500 ml-1" />.
      </>
    ),
  },
  {
    title: "Take a Quick Read",
    description:
      "Get a feel for the culture, local vibes, and what’s expected when you visit.",
  },
  {
    title: "Sign In to Join the Fun",
    description: "Want to vote? Just sign in with your Gmail — super easy.",
  },
  {
    title: "Vote Smartly",
    // description: "Upvote if the info helped you. Downvote if something feels off. Your vote helps spotlight the most trusted tips for everyone."
    description: (
      <>
        <strong className="ml-6">Upvote</strong> if the info helped you.
        <br />
        <strong className="ml-6">Downvote</strong> if something feels off.
        <br />
        <span className=" ml-6">
          {" "}
          Your vote helps spotlight the most trusted tips for everyone.
        </span>
      </>
    ),
  },
  {
    title: "Check Out Places Near You",
    description:
      "We’ll show you a fun little carousel of nearby spots you can explore.",
  },
  {
    title: "Share Your Experience",
    description:
      "Got thoughts or ideas? Drop them in the Experience section — we love hearing from you!",
  },
  {
    title: "About",
    description:
      "Curious about our story? Learn how Dos and Don’ts came to life and much more.",
  },
];
