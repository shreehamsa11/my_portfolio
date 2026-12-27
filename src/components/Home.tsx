import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Flower2,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { site, conditions, therapies, career, papers } from "../data/portfolio";
import { Grid, Reveal } from "./Interactive";
export function Sprig() {
  return (
    <svg
      className="sprig"
      aria-hidden
      viewBox="0 0 200 350"
      fill="none"
      stroke="currentColor"
      strokeWidth=".85"
    >
      <defs>
        <g id="leaf">
          <path d="M0 0Q-29 -37 4 -86Q28 -31 0 0M0 0Q5 -48 4 -86" />
          {[10, 18, 26, 34, 42, 50, 58].map((n, i) => (
            <path
              key={n}
              d={
                "M3 -" +
                n +
                "l" +
                (9 - i * 0.7) +
                " -15 M2 -" +
                n +
                "l-" +
                (12 - i * 0.7) +
                " -15"
              }
            />
          ))}
        </g>
      </defs>
      <path d="M15 350Q145 215 97 75M63 288Q122 248 155 193M91 216Q68 188 51 136" />
      {[
        [98, 80, 3],
        [104, 116, -40],
        [105, 146, 40],
        [50, 140, -26],
        [93, 217, 30],
        [152, 200, 27],
        [69, 282, -43],
        [101, 256, 75],
        [36, 325, 66],
        [39, 320, -18],
      ].map(([x, y, r]) => (
        <use
          key={x}
          href="#leaf"
          transform={"translate(" + x + " " + y + ") rotate(" + r + ")"}
        />
      ))}
    </svg>
  );
}
export function Approach() {
  return (
    <section>
      <small>My individualised approach</small>
      <h2>Care begins with listening.</h2>
      <div className="steps">
        {["Listen", "Understand", "Assess", "Personalise", "Review"].map(
          (x, i) => (
            <div key={x}>
              <small>0{i + 1}</small>
              <h3>{x}</h3>
              <p>
                {
                  [
                    "Share your story, concerns and priorities.",
                    "Explore your routines, history and family context.",
                    "Discuss examinations, tests or referral when appropriate.",
                    "Weigh options and lifestyle changes together.",
                    "Agree on follow-up and revisit what works for you.",
                  ][i]
                }
              </p>
            </div>
          ),
        )}
      </div>
    </section>
  );
}
export function Timeline() {
  return (
    <div className="timeline">
      {career.map(([date, title, place, desc]) => (
        <Reveal key={date}>
          <small>{date}</small>
          <h3>{title}</h3>
          <b>{place}</b>
          <p>{desc}</p>
        </Reveal>
      ))}
    </div>
  );
}
export function Ayurveda() {
  return (
    <>
      <div className="split">
        <Image width={300} height={320} src="/images/lotus.png" alt="" />
        <div>
          <small>Traditional knowledge</small>
          <h2>Ayurvedic therapies</h2>
          <p>
            My training included local procedures and Panchakarma. These notes
            describe the traditional context of each approach.
          </p>
        </div>
      </div>
      <Grid list={therapies} base="ayurveda" />
    </>
  );
}
export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="copy">
          <small>
            <span /> Ayurveda &amp; Women’s Healthcare
          </small>
          <h1>
            {site.headline}
            <br />
            {site.focus.startsWith("Focused on ") ? (
              <>
                Focused on
                <br />
                <em>{site.focus.slice(11)}</em>
              </>
            ) : (
              <em>{site.focus}</em>
            )}
          </h1>
          <p>{site.intro}</p>
          <div className="actions">
            <Link prefetch={false} href="/womens-health" className="btn">
              Explore my work <ArrowRight size={18} />
            </Link>
            <Link prefetch={false} className="outline" href="/about">
              About me <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="art">
          <div className="rays" />
          <div className="arch">
            <Image
              priority
              src="/images/portrait.png"
              alt={site.name}
              fill
              sizes="(max-width:760px) 80vw, 36vw"
            />
          </div>
          <Sprig />
          <div className="caption">
            {site.name}
            <small>BAMS &nbsp; · &nbsp; MS (Ayu)</small>
          </div>
        </div>
      </div>
      <div className="band">
        <div>
          {[Flower2, Leaf, BookOpen, Sparkles].map((Icon, i) => (
            <a
              href={
                ["/womens-health", "/ayurveda", "/research", "/ai-projects"][i]
              }
              key={i}
            >
              <Icon strokeWidth={1.25} />
              {["Women’s Health", "Ayurveda", "Research", "AI & Innovation"][i]}
            </a>
          ))}
        </div>
      </div>
      <section>
        <small>Women’s health</small>
        <h2>What I treat</h2>
        <p>Explore my clinical background and educational guides.</p>
        <Grid list={conditions.slice(0, 3)} base="womens-health" />
        <Link prefetch={false} className="outline" href="/womens-health">
          All 13 guides <ArrowRight />
        </Link>
      </section>
      <div className="wash">
        <Approach />
      </div>
      <section>
        <Ayurveda />
      </section>
      <div className="wash">
        <section>
          <h2>Professional journey</h2>
          <Timeline />
        </section>
      </div>
      <section>
        <h2>Research &amp; publications</h2>
        <Grid list={papers} base="research" />
      </section>
      <div className="band">
        <section>
          <h2>
            Ancient insights. <em>Intelligent possibilities.</em>
          </h2>
          <Link prefetch={false} href="/ai-projects">
            Explore AI projects →
          </Link>
        </section>
      </div>
    </>
  );
}
