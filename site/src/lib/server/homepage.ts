import type { ProofVariant } from "$lib/types";
import { getHomepageProofClaims } from "./loadProofLedger";
import { loadResume } from "./loadResume";

// Keep résumé highlights and source quotations on their detail pages.
export function loadHomepage(variant: ProofVariant) {
  const file = variant === "leader" ? "resume.yaml" : `resume-${variant}.yaml`;
  const { name, jobTitles, tagline, location, email, skills, experience } = loadResume(file);
  return {
    resume: {
      name,
      jobTitles,
      tagline,
      location,
      email,
      skills,
      experience: experience.map(
        ({ role, company, location, description, start_date, end_date }) => ({
          role,
          company,
          location,
          description,
          start_date,
          end_date
        })
      )
    },
    proofClaims: getHomepageProofClaims(variant).map(({ id, text, caseStudyRoute }) => ({
      id,
      text,
      caseStudyRoute
    }))
  };
}

export type HomepageData = ReturnType<typeof loadHomepage>;
