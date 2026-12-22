import type { Metadata } from "next";
import { site, issueLabel, authorList, stripHtml } from "@/lib/content";
import ArticlesExplorer, { type Item } from "@/components/ArticlesExplorer";

export const metadata: Metadata = {
  title: "Articles",
};

export default function ArticlesPage() {
  const issueMap = new Map(site.issues.map((i) => [i.id, i]));

  const items: Item[] = [...site.articles, ...site.unassigned]
    .slice()
    .sort((a, b) => {
      const da = a.datePublished || "";
      const db = b.datePublished || "";
      return db.localeCompare(da);
    })
    .map((a) => {
      const issue = a.issueId ? issueMap.get(a.issueId) : undefined;
      const pdf = a.files.find(
        (f) => f.mimetype === "application/pdf" || f.url.endsWith(".pdf")
      );
      return {
        id: a.id,
        slug: a.slug,
        title: a.title,
        authors: authorList(a.authors),
        abstract: stripHtml(a.abstract),
        year: a.year,
        issueLabel: issue ? issueLabel(issue) : "",
        issueSlug: issue ? issue.slug : null,
        pdf: pdf ? pdf.url : null,
        pages: a.pages || "",
        issueId: issue ? issue.id : "",
      };
    });

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Articles</h1>
          <p>
            All articles published in {site.journal.name}. Use the search box to
            find articles by title, author or abstract.
          </p>
        </div>
      </div>
      <div className="container" style={{ paddingTop: 30, paddingBottom: 40 }}>
        <ArticlesExplorer items={items} />
      </div>
    </>
  );
}
