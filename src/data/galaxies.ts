import type { GalaxyDetails, ProjectGalaxy } from "@/lib/types";
import { timeline } from "@/data/timeline";

/**
 * Every project's own galaxy (/projects/<id>). Keys are project ids from
 * timeline.ts, which also supplies the name, period, tech and links.
 * The order here is the order on the start screen and of "Next galaxy".
 */
const details: Record<string, GalaxyDetails> = {
  kairos: {
    field: "AI workspace",
    headline:
      "One workspace for teams, projects and events, with AI agents that ask first.",
    overview:
      "KAIROS keeps the whole arc of a piece of work in one place: open a workspace, plan and track the work, then publish the event that comes out of it. AI agents can answer questions about the workspace and draft real changes to it.",
    features: [
      {
        title: "Draft, approve, apply",
        text: "Every change an agent proposes starts as a draft. Approve it, adjust it, or undo it within a short window.",
      },
      {
        title: "Five agents, one chat",
        text: "A concierge answers questions and hands work to the task, notes, events or admin specialist. You never have to pick one.",
      },
      {
        title: "Notes that stay locked",
        text: "Password-locked notes are encrypted with AES-256-GCM and are never sent to the AI.",
      },
      {
        title: "Real-time chat",
        text: "Direct messages and project chat run over a separate WebSocket server, with live notifications.",
      },
      {
        title: "Public events",
        text: "Event pages with RSVPs, comments and reminders, aimed at Bulgarian regions picked on a map.",
      },
      {
        title: "Risk Radar",
        text: "A scheduled check for overdue work and stalled projects. It is a database query, so the findings are reproducible.",
      },
    ],
    tint: "#A894E0",
    shape: { seed: 7, arms: 2, twist: 5.2 },
    live: "https://www.kairosonline.net",
    shots: [
      {
        src: "/images/projects/kairos-home.jpg",
        alt: "KAIROS home page: 'Everything in its right moment', next to the assistant chat",
        width: 1400,
        height: 875,
      },
      {
        src: "/images/projects/kairos-approve.jpg",
        alt: "KAIROS showing a drafted event change that was approved and applied, with an Undo button",
        width: 1400,
        height: 875,
      },
    ],
  },
  "life-fi": {
    field: "Wi-Fi sensing",
    headline: "Sensing people through Wi-Fi, without a camera.",
    overview:
      "An ESP32 board measures how a Wi-Fi signal bends around a room. An engine on the computer turns that into presence and breathing, and a dashboard shows it live. I'm building it with a team, and it is still in development.",
    features: [
      {
        title: "Presence",
        text: "The board calibrates on an empty room, then reports whether someone is there and roughly how many people.",
      },
      {
        title: "Breathing",
        text: "The engine estimates breathing rate from the signal and raises an alert when breathing stops.",
      },
      {
        title: "Falls, still experimental",
        text: "A fall rule already runs, but it has not been validated on real falls yet.",
      },
    ],
    tint: "#6FC3BC",
    shape: { seed: 19, arms: 3, twist: 3.6 },
  },
  ambassadors: {
    field: "School platform",
    headline: "The home of my school's ambassador program.",
    overview:
      "A web app that introduces the ITPG ambassadors and their mentors, lists the student projects, and lets people vote for them.",
    features: [
      {
        title: "People first",
        text: "Separate pages present the ambassadors and the teachers who mentor them.",
      },
      {
        title: "Project voting",
        text: "Student projects are listed in one place and visitors vote for the ones they like.",
      },
      {
        title: "Results",
        text: "Votes turn into a results page with rankings.",
      },
    ],
    tint: "#7FA6E8",
    shape: { seed: 31, arms: 4, twist: 3.2 },
  },
  "hand-tracking": {
    field: "Computer vision",
    headline: "Your hand is the controller.",
    overview:
      "One reusable module built on MediaPipe Hands, and a set of small apps on top of it. It follows 21 points on each hand, for one or two hands at once.",
    features: [
      {
        title: "Virtual painter",
        text: "Two fingers up to pick a colour, one finger up to draw on the canvas.",
      },
      {
        title: "Volume by pinch",
        text: "The distance between thumb and index finger sets the system volume.",
      },
      {
        title: "Finger counting",
        text: "Reads which fingers are raised and changes the overlay to match.",
      },
    ],
    tint: "#FF9642",
    shape: { seed: 43, arms: 5, twist: 2.6 },
  },
  "facial-recognition": {
    field: "Face recognition",
    headline: "Attendance, taken by a webcam.",
    overview:
      "A Haar cascade finds the faces, a K-Nearest Neighbors classifier recognises them, and the system logs who was there and when.",
    features: [
      {
        title: "Learns from 100 samples",
        text: "A capture script takes 100 face images per person and stores them as training data.",
      },
      {
        title: "Knows who it doesn't know",
        text: "A distance threshold rejects unknown faces instead of guessing a name.",
      },
      {
        title: "One log per day",
        text: "Attendance is saved to a daily CSV file with name and time.",
      },
    ],
    tint: "#E88BA0",
    shape: { seed: 59, arms: 2, twist: 3.4 },
  },
  "anomalies-detector": {
    field: "Network security",
    headline: "Finding the attack in the traffic.",
    overview:
      "A Python system that simulates normal and attack traffic, then finds what does not belong: DDoS behaviour, port scans and unusual packet sizes.",
    features: [
      {
        title: "Rules and statistics",
        text: "Rule-based checks work side by side with a rolling Z-score analysis.",
      },
      {
        title: "Everything on record",
        text: "Packets, anomalies and devices are stored in SQLite, and events are written to a log.",
      },
      {
        title: "Run from the terminal",
        text: "A menu starts simulations, loads packet files, takes manual entries and shows reports.",
      },
    ],
    tint: "#EE6A50",
    shape: { seed: 71, arms: 3, twist: 6 },
  },
  "matrix-calculator": {
    field: "Linear algebra",
    headline: "Matrix operations, made quick.",
    overview:
      "A straightforward linear algebra utility for matrix operations, built for learning, experimentation, and fast computation.",
    features: [],
    tint: "#A9CF86",
    shape: { seed: 83, arms: 4, twist: 4.4 },
  },
};

export const galaxies: ProjectGalaxy[] = Object.entries(details).flatMap(
  ([id, detail]) => {
    const project = timeline.find((e) => e.kind === "project" && e.id === id);
    return project?.kind === "project" ? [{ ...project, ...detail }] : [];
  },
);

export const galaxyHref = (id: string) => `/projects/${id}`;

export function getGalaxy(id: string): ProjectGalaxy | undefined {
  return galaxies.find((g) => g.id === id);
}
