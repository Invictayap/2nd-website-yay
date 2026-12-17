import type { SiteContent } from "@/lib/types";

/**
 * ============================================================================
 *  EDIT ME — every word on the site comes from this file.
 * ============================================================================
 *  Replace the placeholder text below with your real info. You never need to
 *  touch a component to change copy:
 *    - add/remove a Q&A card     -> add/remove an object in `qa`
 *    - add a game                -> add an object to `games`
 *    - change a rank             -> edit `rank` and pick a `tier`
 *    - add a contact link        -> add to `contact` (mailto: or https://)
 *    - change skills             -> edit `skills`; `level` is 1–5
 * ============================================================================
 */
export const content: SiteContent = {
  siteTitle: "Your Name — Pixel Room",

  about: {
    name: "Your Name", // TODO(content): your name or handle
    tagline: "Welcome to my little pixel room ✨", // TODO(content): one-line intro
    avatarEmoji: "🌷", // TODO(content): any emoji that feels like you
    bio: [
      // TODO(content): 3–4 sentences about you. Each string is one paragraph.
      "Hi! I'm Your Name, and this is my corner of the internet. I'm currently learning web development with React and Next.js, and this site is my playground.",
      "I love cozy pixel games, late-night coding sessions and collecting far too many hobbies. Click around the room to find out more.",
      "Want to say hi? The mailbox on the wall has all my links.",
    ],
  },

  skills: [
    {
      group: "Frontend", // TODO(content): replace with your real skills + levels (1–5)
      items: [
        { name: "HTML & CSS", level: 3 },
        { name: "JavaScript", level: 2 },
        { name: "React", level: 2 },
        { name: "Next.js", level: 2 },
        { name: "TypeScript", level: 2 },
        { name: "Tailwind CSS", level: 2 },
      ],
    },
    {
      group: "Tools",
      items: [
        { name: "Git & GitHub", level: 2 },
        { name: "VS Code", level: 4 },
        { name: "Figma", level: 1 },
      ],
    },
  ],

  hobbies: [
    // TODO(content): your hobbies — swap icons, labels and notes
    { icon: "🎮", label: "Gaming", note: "Cozy indies and ranked grinds." },
    { icon: "🎨", label: "Drawing", note: "Doodling pixel art and characters." },
    { icon: "🎧", label: "Music", note: "Always coding with a playlist on." },
    { icon: "🍜", label: "Cooking", note: "Trying every noodle recipe I find." },
  ],

  games: [
    // TODO(content): the games you play and your current ranks.
    // tier: bronze | silver | gold | platinum | diamond | master | unranked
    { icon: "🎯", name: "Valorant", rank: "Gold II", tier: "gold", note: "Main: Omen" },
    {
      icon: "⛏️",
      name: "Minecraft",
      rank: "Diamond",
      tier: "diamond",
      note: "Builds big, digs bigger",
    },
    { icon: "🌌", name: "Genshin Impact", rank: "AR 55", tier: "master" },
    { icon: "🃏", name: "Chess", rank: "Unranked", tier: "unranked", note: "Casual games only" },
  ],

  qa: [
    // TODO(content): your Q&As — add or remove cards freely, the list grows with you.
    {
      question: "What's your favourite food?",
      answer: "Anything with noodles. Ramen is undefeated.",
    },
    {
      question: "Night owl or early bird?",
      answer: "Night owl — my best code is written after midnight.",
    },
    {
      question: "What are you learning right now?",
      answer: "React, Next.js, TypeScript and Tailwind CSS. This site is my practice project!",
    },
    {
      question: "Coffee or tea?",
      answer: "Tea. Preferably milk tea with boba.",
    },
    {
      question: "What's the best way to reach you?",
      answer: "Email! I check it every day — the link is in the Contact panel.",
    },
  ],

  contact: [
    // TODO(content): replace with your real email and profile links
    { icon: "📧", label: "Email", href: "mailto:you@example.com", hint: "you@example.com" },
    { icon: "🐙", label: "GitHub", href: "https://github.com/Invictayap", hint: "@Invictayap" },
    {
      icon: "💬",
      label: "Discord",
      href: "https://discord.com/",
      hint: "Replace with your profile link",
    },
  ],

  footer: "Made with Next.js, React, TypeScript & Tailwind — and a lot of pixels.",
  sceneHint: "✦ click around the room ✦",
  skipHint: "click anywhere to skip",
};
