import About from "../../components/About";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import Home, { Approach, Timeline, Ayurveda } from "../../components/Home";
import { Grid } from "../../components/Interactive";
import {
  site,
  nav,
  groups,
  conditions,
  papers,
  routes,
  Entry,
} from "../../data/portfolio";
type Props = { params: Promise<{ path?: string[] }> };
export function generateStaticParams() {
  return routes.map((r) => ({ path: r ? r.split("/") : [] }));
}
function lookup(key: string, slug: string) {
  return groups[key as keyof typeof groups]?.find((x) => x.slug === slug);
}
export async function generateMetadata({ params }: Props) {
  const [key, slug] = (await params).path || [];
  const detail = lookup(key, slug);
  return {
    title: (detail?.title || nav[key] || site.name) + " | Ayuswan",
    description: detail?.description || [nav[key], site.intro].join(" "),
  };
}
function Library({ entries }: { entries: Entry[] }) {
  const active = entries.filter((e) => !e.draft);
  return active.length ? (
    <div className="cards">
      {active.map((e) => (
        <article key={e.title}>
          {e.image && <Image src={e.image} width={450} height={240} alt="" />}
          <small>
            {[e.status, e.tags, e.date].filter(Boolean).join(" · ")}
          </small>
          <h3>{e.title}</h3>
          <p>{e.description}</p>
          {e.technology && <b>{e.technology}</b>}
          {e.url && <a href={e.url}>Open resource ↗</a>}
          {e.download && (
            <a href={e.download} download>
              Download
            </a>
          )}
        </article>
      ))}
    </div>
  ) : (
    <p>No videos published yet.</p>
  );
}
export default async function Page({ params }: Props) {
  const path = (await params).path || [];
  if (!routes.includes(path.join("/"))) notFound();
  const [key, slug] = path;
  if (!key)
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: site.name,
              sameAs: site.linkedin,
              hasCredential: ["BAMS", "MS (Ayu)"],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <Home />
      </>
    );
  const x = lookup(key, slug);
  if (x)
    return (
      <section className="reading">
        <a href={"/" + key}>← {nav[key]}</a>
        <h1>{x.title}</h1>
        {key !== "ayurveda" && (
          <small>{x.scope} {"date" in x && x.date}</small>
        )}
        <p>{"brief" in x ? x.brief : x.description}{" "}{ "plan" in x && x.plan}</p>
        {"url" in x && x.url && (
          <p><a href={x.url}>Read publication ↗</a></p>
        )}
      </section>
    );
  const body: Record<string, React.ReactNode> = {
    about: <About />,
    "womens-health": (
      <>
        <h2>What I treat</h2>
        <p>
          Explore how I approach common concerns across different stages of
          women’s health.{" "}
        </p>
        <Grid list={conditions} base={key} />
        <Approach />
      </>
    ),
    ayurveda: <Ayurveda />,
    experience: (
      <>
        <Timeline />
        <Link prefetch={false} href="/certifications">
          Courses and certifications →
        </Link>
      </>
    ),
    certifications: (
      <>
        <h2 className="sr-only">Training</h2>
        <Library entries={site.certifications} />
      </>
    ),
    research: (
      <>
        <h2 className="sr-only">Publications</h2>
        <Grid list={papers} base={key} />
      </>
    ),
    "ai-projects": (
      <>
        <h2>
          Ancient insights. <em>Intelligent possibilities.</em>
        </h2>
        <p>{site.certifications[0]?.description}</p>
        <p>
          My first priority is women’s health education, from menstrual
          wellbeing to postpartum recovery. A professional should check all
          health content. These concepts do not diagnose, prescribe or process
          patient records.
        </p>
        <Library entries={site.projects} />
      </>
    ),
    articles: site.articles.some((e) => !e.draft) ? (
      <Library entries={site.articles} />
    ) : (
      <p>My original writing will appear here when it’s published.</p>
    ),
    videos: <Library entries={site.videos} />,
    contact: (
      <>
        <h2>Consultation enquiries</h2>
        <p>
          {site.location} · +{site.phone}
        </p>
        <p>
          Call or message to confirm availability, fees and location. Please
          share scheduling questions only. Keep symptoms, reports and personal
          health information out of WhatsApp.
        </p>
        <div className="actions">
          <a className="btn" href={"tel:+" + site.phone}>
            Call now
          </a>
          <a className="outline" href={"https://wa.me/" + site.phone}>
            WhatsApp ↗
          </a>
          <a href={site.linkedin}>LinkedIn ↗</a>
        </div>
        <p>For medical emergencies, contact emergency services. </p>
      </>
    ),
    privacy: (
      <p>
        This site has no patient forms or advertising trackers. Hosting services
        may process IP addresses and request logs for security. WhatsApp,
        LinkedIn and other linked services apply their own privacy policies.
        Please call with privacy questions.
      </p>
    ),
    "medical-disclaimer": (
      <p>
        Information here is for education. Diagnosis and treatment require an
        individual evaluation. Do not delay care or change medication based on
        these pages. For emergencies, contact emergency services.
      </p>
    ),
    accessibility: (
      <p>
        Use Tab to move through links, Enter to follow them and Escape to close
        the menu. The site respects reduced motion preferences. Please call the
        consultation number to report a barrier or request another format.
      </p>
    ),
  };
  return (
    <section className={"inside " + key}>
      <small>Ayuswan / {site.location}</small>
      <h1>{key === "about" ? "Meet " + site.name : nav[key]}</h1>
      {body[key]}
      {key !== "contact" && (
        <Link prefetch={false} className="btn" href="/contact">
          Consultation information →
        </Link>
      )}
    </section>
  );
}
