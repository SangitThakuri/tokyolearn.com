import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage, InfoSection } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Terms of use — TokyoLearn",
  description: "The terms for using the free TokyoLearn JLPT study site and its open datasets.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <InfoPage
      eyebrow="Terms"
      title="Terms of use."
      lead="TokyoLearn is a free educational resource. By using the site you agree to the simple terms below."
    >
      <InfoSection title="Free use">
        <p>
          You may use the site and its datasets for personal study, teaching,
          and research without charge. The site contains no purchases,
          subscriptions, or accounts.
        </p>
      </InfoSection>

      <InfoSection title="No warranty">
        <p>
          The material is provided as-is. We aim for accurate readings, meanings
          and explanations, but cannot guarantee that the data is error-free or
          that practising here will produce a particular JLPT result. Exam
          score estimates are approximations, not official scores.
        </p>
      </InfoSection>

      <InfoSection title="Content and trademarks">
        <p>
          JLPT and its logos are trademarks of the Japan Foundation and Japan
          Educational Exchange Service. TokyoLearn is an independent study
          resource and is not affiliated with, endorsed by, or administered by
          them.
        </p>
        <p>
          Kanji, vocabulary and reference data come from open datasets. See the{" "}
          <Link href="/open-source/">Open Data page</Link> for source files and
          licence information. Please preserve attribution when reusing them.
        </p>
      </InfoSection>

      <InfoSection title="Your data">
        <p>
          Progress is stored only in your own browser. We do not collect or
          process personal data; see the <Link href="/privacy/">privacy page</Link>.
        </p>
      </InfoSection>

      <InfoSection title="Contact">
        <p>
          Questions about these terms can be raised on the project&apos;s{" "}
          <a href="https://github.com/SangitThakuri/tokyolearn.com">GitHub page</a>.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
