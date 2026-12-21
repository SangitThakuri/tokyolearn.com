import type { Metadata } from "next";
import { InfoPage, InfoSection } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Privacy — TokyoLearn",
  description:
    "TokyoLearn collects no personal data: no accounts, no analytics, no cookies. Your study progress stays in your browser.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <InfoPage
      eyebrow="Privacy"
      title="Your progress stays in your browser."
      lead="TokyoLearn has no accounts, no analytics and no application server. We do not collect your name, email, study history, or any other personal information."
    >
      <InfoSection title="What we do not do">
        <ul className="list-disc space-y-1 pl-5">
          <li>No accounts, sign-up forms, or login cookies.</li>
          <li>No analytics, advertising pixels, or third-party trackers.</li>
          <li>No server-side database and no upload of your answers.</li>
          <li>No emails or messages from the site.</li>
        </ul>
      </InfoSection>

      <InfoSection title="What is stored locally">
        <p>
          Your browser stores a small amount of data under two namespaced
          <code> localStorage</code> keys:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <code>tokyolearn:progress:v1</code> — flashcard ratings, quiz best
            scores and recent results, and exam attempts and best scores.
          </li>
          <li>
            <code>tokyolearn:theme:v1</code> — your light or dark theme choice.
          </li>
        </ul>
        <p>
          This data is never sent anywhere. It is scoped to this site&apos;s
          origin, so other websites cannot read it.
        </p>
      </InfoSection>

      <InfoSection title="Audio and hosting">
        <p>
          Pronunciation uses your browser&apos;s built-in speech synthesis, which
          runs locally. Exam listening tracks that include an audio file are
          fetched from this site just like the page itself; no listening data is
          recorded or uploaded.
        </p>
        <p>
          The static files are served by Cloudflare Pages. Like any website,
          the hosting provider may keep basic technical request logs (such as
          IP address, browser type and requested URL) as part of delivering the
          pages. TokyoLearn itself does not run a server or read those logs.
        </p>
      </InfoSection>

      <InfoSection title="Removing your data">
        <p>
          You can clear everything at any time by deleting site data for
          TokyoLearn in your browser settings, or by running{" "}
          <code>localStorage.clear()</code> in the browser console while on this
          site. Theme and progress reset to their defaults.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
