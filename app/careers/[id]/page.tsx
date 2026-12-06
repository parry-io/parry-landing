import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { SiteFooter, SiteNav } from "@/components/SiteChrome";
import ApplyForm from "@/components/careers/ApplyForm";
import { COMPANY_LINE, PROCESS, ROLES, roleById, type Role } from "@/components/careers/roles";

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ROLES.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const role = roleById((await params).id);
  if (!role) return {};
  const url = `https://www.parry-io.com/careers/${role.id}`;
  return {
    title: `${role.title} · Careers · Parry`,
    description: `${role.title} at Parry, ${role.place.label}. ${role.pitch}`,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${role.title} at Parry`,
      description: role.pitch,
      images: [{ url: "https://www.parry-io.com/og.jpg", width: 1200, height: 630, alt: "Parry" }],
    },
  };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const list = (items: string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;

/** Google for Jobs: https://developers.google.com/search/docs/appearance/structured-data/job-posting */
function jobPosting(role: Role) {
  const validThrough = new Date(new Date(role.datePosted).getTime() + 120 * 864e5).toISOString().slice(0, 10);
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description:
      `<p>${esc(COMPANY_LINE)}</p><p>${esc(role.about)}</p>` +
      `<p><strong>What you will do</strong></p>${list(role.responsibilities)}` +
      `<p><strong>What we are looking for</strong></p>${list(role.requirements)}` +
      `<p><strong>Nice to have</strong></p>${list(role.niceToHave)}`,
    identifier: { "@type": "PropertyValue", name: "Parry", value: role.id },
    datePosted: role.datePosted,
    validThrough,
    employmentType: "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: "Parry",
      sameAs: "https://www.parry-io.com",
      logo: "https://www.parry-io.com/brand/apple-touch-icon.png",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: role.place.locality,
        ...(role.place.region ? { addressRegion: role.place.region } : {}),
        addressCountry: role.place.country,
      },
    },
    ...(role.salaryRange
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: role.salaryRange.currency,
            value: {
              "@type": "QuantitativeValue",
              minValue: role.salaryRange.min,
              maxValue: role.salaryRange.max,
              unitText: role.salaryRange.unit,
            },
          },
        }
      : {}),
  };
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="cr-block">
      <h2>{title}</h2>
      <ul>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </section>
  );
}

export default async function RolePage({ params }: Params) {
  const role = roleById((await params).id);
  if (!role) notFound();

  const pay = role.salaryRange
    ? `${new Intl.NumberFormat("en-US", { style: "currency", currency: role.salaryRange.currency, maximumFractionDigits: 0 }).format(role.salaryRange.min)}–${new Intl.NumberFormat("en-US", { style: "currency", currency: role.salaryRange.currency, maximumFractionDigits: 0 }).format(role.salaryRange.max)}`
    : null;

  return (
    <div className="doc-page">
      <script
        type="application/ld+json"
        // JSON.stringify output with "<" escaped cannot close the script element.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPosting(role)).replace(/</g, "\\u003c") }}
      />
      <SiteNav />
      <main className="cr-main cr-role">
        <a className="cr-back" href="/careers#roles">
          <ArrowLeft size={16} strokeWidth={2} /> All open roles
        </a>

        <header className="cr-role-head">
          <p className="cr-eyebrow">{role.team}</p>
          <h1>{role.title}</h1>
          <ul className="cr-chips" aria-label="Role details">
            <li>{role.place.label}</li>
            <li>{role.type}</li>
            <li>{role.experience} experience</li>
            {pay ? <li>{pay}</li> : null}
          </ul>
          <a className="cr-btn cr-jump" href="#apply">
            Apply now
          </a>
        </header>

        <div className="cr-role-grid">
          <article className="cr-role-body">
            <p className="cr-about">{role.about}</p>

            <section className="cr-block cr-first">
              <h2>Your first months</h2>
              <ol>
                {role.firstMonths.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ol>
            </section>

            <Block title="What you will do" items={role.responsibilities} />
            <Block title="What we are looking for" items={role.requirements} />
            <Block title="Nice to have" items={role.niceToHave} />
            <Block title="What you get" items={role.offer} />

            <section className="cr-block">
              <h2>How we hire</h2>
              <ol className="cr-steps">
                {PROCESS[role.track].map((s) => (
                  <li key={s.step}>
                    <strong>{s.step}</strong>
                    <span>{s.detail}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="cr-block cr-company">
              <h2>About Parry</h2>
              <p>{COMPANY_LINE}</p>
            </section>
          </article>

          <aside id="apply" className="cr-apply" aria-label={`Apply for ${role.title}`}>
            <ApplyForm roleTitle={role.title} roleId={role.id} question={role.question} />
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
