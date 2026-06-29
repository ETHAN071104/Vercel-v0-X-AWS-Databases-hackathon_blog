"use client";

import { useMemo, useState } from "react";

const positioningCards = [
  {
    title: "AI Quiz Generation",
    text: "Teachers can create MCQ and True/False quizzes from PDFs or custom prompts, with control over difficulty, number of questions, and time limit."
  },
  {
    title: "Real-time Student Monitoring",
    text: "During the quiz, PACE records fullscreen exits, tab switches, window blur events, copy and paste attempts, and answer changes."
  },
  {
    title: "Teacher Analytics Dashboard",
    text: "Teachers can view submissions, average scores, question timing, live heatmaps, AI-generated reports, and exportable CSV data."
  }
];

const monitoringSignals = [
  ["Fullscreen Required", "Students must stay in fullscreen mode during the quiz."],
  ["Tab Switch Detection", "Leaving or switching away from the quiz is recorded."],
  ["Window Blur Detection", "Opening another app or losing quiz focus is logged."],
  ["Copy/Paste Attempt Logging", "Copy and paste actions are recorded as behavior signals."],
  ["Answer Change Tracking", "Teachers can see when answers were changed during the attempt."],
  ["Time Per Question", "PACE records how long each question took to answer."]
];

const generatorFields = [
  "Difficulty Level: Easy, Medium, Hard",
  "Number of Questions",
  "Time Limit",
  "Custom Prompt",
  "Optional PDF Upload",
  "MCQ and True/False support"
];

const architectureItems = [
  {
    title: "Frontend Interface",
    text: "Built with Next.js, React, Tailwind, and Vercel Edge to deliver a fast, mobile-friendly quiz experience for teachers and students."
  },
  {
    title: "Authentication",
    text: "Uses secure HTTP cookies and OIDC tokens to keep teachers and students logged in safely for 30 days."
  },
  {
    title: "Gmail Verification",
    text: "Verifies email ownership and classroom access so only trusted users can enter the quiz environment."
  },
  {
    title: "AI Quiz Engine",
    text: "Uses AI to generate MCQ and True/False questions from uploaded PDFs or teacher-provided prompts."
  },
  {
    title: "Quiz Code Router",
    text: "Creates unique quiz access keys such as BUSI-3923634A or JUDG-EA1E0E65 so students can instantly join the correct classroom session."
  },
  {
    title: "Live Activity Monitor",
    text: "Tracks quiz-related behavior signals such as fullscreen exits, tab switches, window blur events, copy/paste attempts, answer changes, and time per question."
  },
  {
    title: "Teacher Analytics Dashboard",
    text: "Transforms live quiz activity into charts, heatmaps, AI-generated summaries, and CSV exports."
  },
  {
    title: "Database Layer",
    text: "Uses AWS database services such as DynamoDB to store users, verified emails, quiz sessions, questions, student answers, response times, and activity logs securely."
  }
];

const foundationCards = [
  ["User Authentication", "Gmail verification, secure cookies, 30-day sessions, and password recovery."],
  ["Quiz Creation", "AI-generated or manual MCQ and True/False quizzes."],
  ["Access Code System", "Unique quiz keys route students into the right quiz session."],
  ["Student Session Layer", "Fullscreen quiz taking, answer submission, and activity tracking."],
  ["Activity Logs", "Records tab switches, blur events, copy/paste attempts, answer changes, and timestamps."],
  ["Analytics Engine", "Calculates scores, average time per question, heatmap states, and exportable CSV data."],
  ["AI Professor's Report", "Generates teaching insights based on scores, question timing, and activity signals."],
  ["Database", "DynamoDB stores users, quizzes, questions, answers, sessions, and logs."]
];

const flowSteps = [
  "Sign up",
  "Verify Gmail",
  "Create quiz",
  "Issue code",
  "Join fullscreen",
  "Monitor live",
  "Export insight"
];

const workflowItems = [
  ["Before class", "Create a quiz from a prompt, PDF, or manual questions."],
  ["During class", "Share the access key and monitor student activity in real time."],
  ["After submission", "Review scores, timing, heatmaps, and AI-generated teaching recommendations."],
  ["After class", "Export CSV data for records, reflection, or further analysis."]
];

const challengeCards = [
  ["Monitoring without overreach", "PACE records quiz-related behavior signals without reading clipboard content or tracking external websites."],
  ["Security vs convenience", "Gmail verification, 30-day sessions, and access keys keep the classroom flow secure without making it slow."],
  ["Turning PDFs into quiz-ready content", "AI must convert unstructured lecture material into clear MCQ and True/False questions."],
  ["Keeping the MVP focused", "The product focuses on AI quiz creation, live monitoring, teacher analytics, CSV export, and student quiz history."]
];

const people = [
  {
    name: "Ethan Lim Yik Hern",
    role: "Frontend Developer & Blog Designer",
    github: "github.com/ETHAN071104",
    phone: "+60 11-1057 2950",
    linkedin: "linkedin.com/in/ethan-lim-462a833bb"
  },
  {
    name: "Mohamed Rabie Salman Yagoub",
    role: "Backend Developer & Project Manager",
    github: "github.com/george29183",
    phone: "+20 10 7028 9834",
    linkedin: "linkedin.com/in/mohammed-rabee-553416284"
  }
];

function SectionIntro({
  title,
  text,
  light = true
}: {
  title: string;
  text: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <h2 className={`text-3xl font-semibold tracking-tight md:text-5xl ${light ? "text-ink" : "text-white"}`}>
        {title}
      </h2>
      <p className={`mx-auto mt-5 max-w-2xl text-base leading-7 md:text-lg ${light ? "text-zinc-600" : "text-zinc-300"}`}>
        {text}
      </p>
    </div>
  );
}

export default function Home() {
  const [active, setActive] = useState(0);
  const activeItem = architectureItems[active];

  const nextIndex = useMemo(
    () => (active + 1) % architectureItems.length,
    [active]
  );
  const previousIndex = useMemo(
    () => (active - 1 + architectureItems.length) % architectureItems.length,
    [active]
  );

  return (
    <main className="min-h-screen bg-white text-ink">
      <div className="scroll-progress" aria-hidden="true" />
      <nav className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/94 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3 text-xl font-semibold tracking-tight text-ink">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ocean shadow-soft">
              <img src="/pace-icon-original.svg" alt="" className="h-6 w-7" />
            </span>
            <span>PACE</span>
          </a>
          <div className="flex items-center gap-7 text-sm font-medium text-zinc-700">
            <a className="transition hover:text-ink" href="#blog">
              Blog
            </a>
            <a className="transition hover:text-ink" href="#about">
              About us
            </a>
          </div>
        </div>
      </nav>

      <section id="top" className="hero-gradient relative overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100dvh-4rem)] max-w-7xl items-center gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:py-12">
          <div className="hero-copy-scroll relative z-10 max-w-2xl text-white lg:-mt-8">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-white/75">
              PACE case study
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl">
              Every second tells a story.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/82 md:text-lg">
              PACE turns AI quizzes, access codes, live activity, and teacher analytics into one classroom workflow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#flow"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ocean shadow-soft transition hover:-translate-y-0.5 hover:bg-zinc-100 active:translate-y-0"
              >
                See the flow
              </a>
              <a
                href="#dashboard"
                className="rounded-full border border-white/34 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/16 active:translate-y-0"
              >
                View dashboard
              </a>
            </div>
          </div>

          <div aria-hidden="true" className="hero-visual-scroll relative grid min-h-[380px] place-items-center lg:min-h-[470px]">
            <div className="absolute h-[28rem] w-[28rem] rounded-full bg-white/12 blur-[82px] sm:h-[42rem] sm:w-[42rem]" />
            <div className="logo-breathe relative grid h-80 w-80 place-items-center rounded-full bg-white/5 shadow-matte backdrop-blur-2xl sm:h-[30rem] sm:w-[30rem]">
              <span className="smoke-puff smoke-puff-one" />
              <span className="smoke-puff smoke-puff-two" />
              <span className="smoke-puff smoke-puff-three" />
              <span className="smoke-puff smoke-puff-four" />
              <img
                src="/pace-icon.svg"
                alt=""
                className="smoke-logo relative z-10 h-56 w-80 drop-shadow-[0_24px_55px_rgba(255,255,255,0.22)] sm:h-72 sm:w-[26rem]"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="blog" className="reveal-section relative bg-white px-5 py-20 sm:px-8 md:py-28">
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#eef3f6] to-white" />
        <div className="relative mx-auto max-w-5xl">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-semibold tracking-tight text-ink md:text-6xl">
              A score tells the result. PACE shows the process.
            </h2>
            <div className="mt-8 grid gap-6 text-lg leading-8 text-zinc-600 md:grid-cols-2">
              <p>
                Most quiz platforms only record whether a student was right or wrong. Teachers often need the story behind the answer: hesitation, answer changes, focus shifts, and questions that created confusion.
              </p>
              <p>
                PACE connects AI-generated questions, secure access codes, fullscreen quiz sessions, real-time activity signals, and post-quiz analytics into one classroom workflow.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="reveal-section bg-white px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            title="More than an AI quiz generator."
            text="PACE combines quiz creation, live proctoring signals, and teacher analytics so educators can understand both performance and behavior."
          />
          <div className="grid gap-5 md:grid-cols-[1.15fr_0.85fr] lg:grid-cols-3">
            {positioningCards.map((card, index) => (
              <article
                key={card.title}
                className={`rounded-[22px] border border-zinc-200 p-7 shadow-soft ${
                  index === 0 ? "bg-paper lg:row-span-2" : "bg-white"
                }`}
              >
                <p className="text-sm font-semibold text-accent">0{index + 1}</p>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                  {card.title}
                </h3>
                <p className="mt-4 leading-7 text-zinc-600">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="dashboard" className="reveal-section soft-grid bg-ice px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              A live dashboard for the teaching moment.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600">
              PACE gives teachers real-time visibility into how students are taking the quiz, not just how they scored after submission.
            </p>
            <div className="mt-9 grid grid-cols-2 gap-4">
              {[
                ["Submissions", "Live status"],
                ["Average score", "Class signal"],
                ["Questions", "Quiz scope"],
                ["Export CSV", "Ready records"]
              ].map(([title, label]) => (
                <div key={title} className="rounded-[20px] border border-zinc-200 bg-white p-5 shadow-soft">
                  <p className="text-sm text-zinc-500">{label}</p>
                  <p className="mt-2 text-lg font-semibold text-ink">{title}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-sky-200/80 bg-white p-4 shadow-soft sm:p-6">
            <div className="rounded-[24px] border border-sky-100 bg-white p-5 text-ink sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-100 pb-5">
                <div>
                  <p className="text-sm text-slate-500">Teacher dashboard</p>
                  <h3 className="mt-1 text-2xl font-semibold">Live quiz overview</h3>
                </div>
                <span className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white">
                  Export CSV
                </span>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {["Submissions", "Average score", "Questions"].map((item, index) => (
                  <div key={item} className="rounded-[18px] bg-[#f1f7fc] p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">{item}</p>
                    <p className="mt-3 text-2xl font-semibold">{index === 0 ? "24" : index === 1 ? "78%" : "12"}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_0.85fr]">
                <div className="rounded-[18px] border border-sky-100 bg-white p-5 shadow-soft">
                  <div className="mb-5 flex items-center justify-between">
                    <p className="font-semibold">Average time per question</p>
                    <p className="text-sm text-slate-500">seconds</p>
                  </div>
                  <div className="flex h-48 items-end gap-4 px-2 pb-2">
                    {[54, 24, 86, 48, 36].map((height, index) => (
                      <div key={height} className="flex h-full flex-1 flex-col items-center justify-end gap-3">
                        <div className="w-full max-w-12 rounded-t-md bg-black" style={{ height: `${height}%` }} />
                        <span className="text-xs font-medium text-slate-600">Q{index + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-[18px] border border-sky-100 bg-white p-5 shadow-soft">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold">AI Professor's Report</p>
                    <span className="rounded-full bg-accent px-3 py-2 text-xs font-semibold text-white">
                      Generate
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Timing and answer changes suggest that question 4 needs a short review before the next lesson.
                  </p>
                  <div className="mt-5 grid grid-cols-4 gap-2" aria-label="Live heatmap preview">
                    {Array.from({ length: 16 }).map((_, index) => (
                      <div
                        key={index}
                        className={`aspect-square rounded-md border border-sky-100 ${index % 5 === 0 ? "bg-[#d8eee8]" : index % 3 === 0 ? "bg-[#eef5fa]" : "bg-white"}`}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-slate-500">Live Heatmap</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="reveal-section bg-white px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            title="Built for classroom integrity."
            text="PACE does not read clipboard content or track external websites. It records quiz-related behavior signals that help teachers understand whether a session stayed focused and fair."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {monitoringSignals.map(([title, text]) => (
              <article key={title} className="rounded-[22px] border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft">
                <h3 className="text-xl font-semibold tracking-tight text-ink">{title}</h3>
                <p className="mt-3 leading-7 text-zinc-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="reveal-section bg-ice px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              From prompt or PDF to classroom-ready quiz.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600">
              Teachers can create quizzes using uploaded lecture PDFs or a custom topic prompt. PACE supports difficulty control, question count, time limit, and MCQ or True/False formats.
            </p>
          </div>
          <div className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-soft">
            <div className="grid gap-4 sm:grid-cols-2">
              {generatorFields.map((field, index) => (
                <div
                  key={field}
                  className={`rounded-[18px] border border-zinc-200 p-5 ${
                    index === 3 ? "bg-paper sm:col-span-2" : "bg-white"
                  }`}
                >
                  <p className="text-sm font-semibold text-accent">Configure</p>
                  <p className="mt-2 font-semibold text-ink">{field}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="reveal-section bg-white px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            title="Built around the teaching moment."
            text="Swipe through the core layers that make the quiz flow fast, secure, monitored, and classroom-ready."
          />
          <div className="grid gap-6 lg:grid-cols-[0.42fr_0.58fr]">
            <aside className="rounded-[28px] border border-zinc-200 bg-white p-5 shadow-soft">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl font-semibold text-ink">System cards</h3>
                <p className="text-sm text-zinc-500">{active + 1} of {architectureItems.length}</p>
              </div>
              <div className="grid gap-3">
                {architectureItems.map((item, index) => (
                  <button
                    type="button"
                    key={item.title}
                    onClick={() => setActive(index)}
                    className={`rounded-[16px] border p-4 text-left transition ${
                      active === index
                        ? "border-accent bg-[#e8f4fb] text-ink"
                        : "border-zinc-200 bg-white text-zinc-650 hover:border-zinc-300"
                    }`}
                  >
                    <span className="block text-sm font-semibold">{item.title}</span>
                  </button>
                ))}
              </div>
            </aside>
            <article className="relative overflow-hidden rounded-[30px] bg-[#1d2732] p-7 text-white shadow-matte md:p-10">
              <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-sky-300/16 blur-3xl" />
              <div className="relative">
                <p className="text-sm font-semibold text-sky-200">Active layer</p>
                <h3 className="mt-5 max-w-xl text-4xl font-semibold tracking-tight md:text-5xl">
                  {activeItem.title}
                </h3>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
                  {activeItem.text}
                </p>
                <div className="mt-12 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-[18px] border border-white/10 bg-white/7 p-4">
                    <p className="text-sm text-white/54">Layer type</p>
                    <p className="mt-2 font-semibold">Classroom system</p>
                  </div>
                  <div className="rounded-[18px] border border-white/10 bg-white/7 p-4">
                    <p className="text-sm text-white/54">Purpose</p>
                    <p className="mt-2 font-semibold">Fast and focused</p>
                  </div>
                  <div className="rounded-[18px] border border-white/10 bg-white/7 p-4">
                    <p className="text-sm text-white/54">Signal</p>
                    <p className="mt-2 font-semibold">Teacher ready</p>
                  </div>
                </div>
                <div className="mt-10 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setActive(previousIndex)}
                    className="rounded-full border border-white/18 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => setActive(nextIndex)}
                    className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#064f79]"
                  >
                    Next
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="reveal-section dark-grid bg-[#101a27] px-5 py-20 text-white sm:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            light={false}
            title="Technical foundation"
            text="PACE is structured as a fullstack classroom system, with authentication, quiz generation, activity logging, real-time updates, and analytics working together."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {foundationCards.map(([title, text]) => (
              <article key={title} className="rounded-[22px] border border-white/10 bg-white/6 p-6">
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-300">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="flow" className="reveal-section bg-white px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            title="How it works"
            text="PACE keeps the classroom path simple, from teacher setup to exportable insight."
          />
          <div className="flow-line relative grid gap-8 md:grid-cols-7">
            {flowSteps.map((step, index) => (
              <div key={step} className="relative flex gap-5 md:block md:text-center">
                <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-zinc-200 bg-white text-lg font-semibold text-ink shadow-soft md:mx-auto">
                  {index + 1}
                </div>
                <p className="pt-3 text-base font-semibold text-ink md:pt-5">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="reveal-section bg-ice px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            title="Designed for the teacher's workflow."
            text="PACE follows the natural classroom flow: prepare the quiz, invite students, monitor the attempt, review the data, and improve the next lesson."
          />
          <div className="grid gap-5 md:grid-cols-4">
            {workflowItems.map(([title, text]) => (
              <article key={title} className="rounded-[22px] border border-zinc-200 bg-white p-6 shadow-soft">
                <h3 className="text-xl font-semibold tracking-tight text-ink">{title}</h3>
                <p className="mt-4 leading-7 text-zinc-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="reveal-section bg-white px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 rounded-[30px] border border-zinc-200 bg-[#f7f9fb] p-7 shadow-soft md:grid-cols-[0.9fr_1.1fr] md:p-10">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight text-ink">
              Simple student history.
            </h2>
            <p className="mt-6 text-lg leading-8 text-zinc-600">
              Students can access a lightweight profile that shows the quizzes they have joined, keeping the student experience simple while the teacher dashboard carries the deeper analytics.
            </p>
          </div>
          <div className="rounded-[24px] bg-white p-5">
            {["Introduction to Business", "Judgment and Decision Making", "Applied Statistics"].map((quiz, index) => (
              <div key={quiz} className="flex items-center justify-between gap-4 border-b border-zinc-100 py-4 last:border-b-0">
                <div>
                  <p className="font-semibold text-ink">{quiz}</p>
                  <p className="mt-1 text-sm text-zinc-500">Joined quiz session</p>
                </div>
                <span className="rounded-full bg-[#e8f4fb] px-3 py-1 text-sm font-semibold text-accent">
                  {index === 0 ? "Completed" : "Saved"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="reveal-section bg-ice px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            title="What we had to balance."
            text="PACE needed to protect classroom integrity while staying practical, respectful, and focused enough for an MVP."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {challengeCards.map(([title, text], index) => (
              <article key={title} className={`rounded-[24px] border border-zinc-200 p-7 shadow-soft ${index === 0 ? "bg-ink text-white" : "bg-white text-ink"}`}>
                <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
                <p className={`mt-4 leading-7 ${index === 0 ? "text-zinc-300" : "text-zinc-600"}`}>
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="reveal-section bg-white px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            Focused on signals, not surveillance.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-zinc-600">
            PACE is designed to help teachers maintain assessment integrity without becoming invasive. It records events that happen inside the quiz session, such as leaving fullscreen, switching tabs, copy/paste attempts, answer changes, and timing patterns. It does not read clipboard contents or identify which external websites students visit.
          </p>
        </div>
      </section>

      <section id="about" className="reveal-section bg-[#101a27] px-5 py-20 text-white sm:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              About us
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-300">
              PACE was built as a focused classroom product case study, shaped around teacher workflow, secure access, real-time signals, and responsible analytics.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {people.map((person) => (
              <article key={person.name} className="rounded-[26px] border border-white/10 bg-white/6 p-7">
                <h3 className="text-2xl font-semibold">{person.name}</h3>
                <p className="mt-2 text-sky-200">{person.role}</p>
                <dl className="mt-7 grid gap-4 text-sm">
                  {[
                    ["GitHub", person.github],
                    ["Phone", person.phone],
                    ["LinkedIn", person.linkedin]
                  ].map(([label, value]) => (
                    <div key={label} className="grid gap-1 border-t border-white/10 pt-4 sm:grid-cols-[110px_1fr]">
                      <dt className="text-zinc-400">{label}</dt>
                      <dd className="text-white">{value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
