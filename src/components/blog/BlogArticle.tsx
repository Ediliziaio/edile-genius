import type { BlogSection } from "@/data/blogPosts";
import { TrendingUp, Lightbulb } from "lucide-react";
import BlogInline from "./BlogInline";

interface BlogArticleProps {
  sections: BlogSection[];
}

const StatsGrid = ({ stats }: { stats: { label: string; value: string }[] }) => (
  <div className="grid grid-cols-2 gap-4 my-6">
    {stats.map((s, i) => (
      <div
        key={i}
        className="bg-primary/5 border border-primary/10 rounded-xl p-5 text-center"
      >
        <div className="text-2xl md:text-3xl font-extrabold text-primary mb-1">{s.value}</div>
        <div className="text-xs md:text-sm text-muted-foreground font-medium">{s.label}</div>
      </div>
    ))}
  </div>
);

const CalloutBox = ({ text }: { text: string }) => (
  <div className="my-6 border-l-4 border-primary bg-primary/5 rounded-r-xl p-5 flex gap-3 items-start">
    <Lightbulb className="text-primary shrink-0 mt-0.5" size={20} />
    <p className="text-sm text-foreground leading-relaxed">{text}</p>
  </div>
);

const RenderParagraph = ({ text }: { text: string }) => (
  <p className="text-muted-foreground text-base leading-[1.8]">
    <BlogInline text={text} />
  </p>
);

const BlogArticle = ({ sections }: BlogArticleProps) => (
  <div className="mx-auto max-w-[68ch] space-y-14">
    {sections.map((s, i) => (
      <section key={i} id={`section-${i}`} className="scroll-mt-24">
        <h2 className="text-xl md:text-2xl font-bold text-foreground mb-5">{s.heading}</h2>

        {/* Section image */}
        {s.image && (
          <figure className="my-7">
            <img
              src={s.image}
              alt={s.imageAlt || s.heading}
              loading="lazy"
              className="mx-auto block h-auto w-full max-w-[640px] rounded-xl"
            />
            {s.imageCaption && <figcaption className="mt-3 text-center text-sm text-muted-foreground">{s.imageCaption}</figcaption>}
          </figure>
        )}

        {/* Content paragraphs */}
        <div className="space-y-5">
          {s.content.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).map((p, j) => (
            <RenderParagraph key={j} text={p} />
          ))}
        </div>

        {/* Stats grid */}
        {s.stats && s.stats.length > 0 && <StatsGrid stats={s.stats} />}

        {/* Callout box */}
        {s.callout && <CalloutBox text={s.callout} />}
      </section>
    ))}
  </div>
);

export default BlogArticle;
