import data from "./content.json";

export type Author = {
  id: string;
  givenName: string;
  familyName: string;
  fullName: string;
  affiliation: string;
  country: string;
  email?: string;
  orcid?: string;
  biography?: string;
};

export type ArticleFile = {
  label: string;
  url: string;
  mimetype: string;
};

export type Article = {
  id: string;
  submissionId: string;
  title: string;
  subtitle: string;
  prefix: string;
  abstract: string;
  pages: string;
  copyrightYear: string;
  copyrightHolder: string;
  datePublished: string;
  status: string;
  sectionId: string;
  issueId: string | null;
  authors: Author[];
  galleys: Array<{
    id: string;
    label: string;
    filePath: string | null;
    mimetype: string | null;
    name: string;
    exists?: boolean;
  }>;
  files: ArticleFile[];
  slug: string;
  year: string;
};

export type Issue = {
  id: string;
  volume: string;
  number: string;
  year: string;
  title: string;
  description: string;
  coverImage: string;
  coverUrl: string | null;
  datePublished: string;
  published: boolean;
  current: boolean;
  slug: string;
  articles: Article[];
};

export type Journal = {
  name: string;
  acronym: string;
  description: string;
  about: string;
  editorialTeam: string;
  openAccessPolicy: string;
  privacyStatement: string;
  authorInformation: string;
  readerInformation: string;
  librarianInformation: string;
  submissionChecklist: Array<{ order: number; content: string }>;
  contactName: string;
  contactEmail: string;
  contactAffiliation: string;
  contactPhone: string;
  supportName: string;
  supportEmail: string;
  onlineIssn: string;
  printIssn: string;
  publisherInstitution: string;
  keywords: string;
  logoUrl: string | null;
};

export type SiteData = {
  journal: Journal;
  sections: Array<{ id: string; title: string; abbrev: string; policy: string }>;
  issues: Issue[];
  articles: Article[];
  unassigned: Article[];
};

export const site: SiteData = data as unknown as SiteData;

export function getCurrentIssue(): Issue | null {
  return site.issues.find((i) => i.current) || site.issues[0] || null;
}

export function getIssueBySlug(slug: string): Issue | null {
  return site.issues.find((i) => i.slug === slug) || null;
}

export function getArticleBySlug(slug: string): Article | null {
  return (
    site.articles.find((a) => a.slug === slug) ||
    site.unassigned.find((a) => a.slug === slug) ||
    null
  );
}

export function issueLabel(issue: Issue): string {
  const parts: string[] = [];
  if (issue.volume) parts.push(`Vol. ${issue.volume}`);
  if (issue.number) parts.push(`No. ${issue.number}`);
  if (issue.year) parts.push(`(${issue.year})`);
  return parts.join(" ");
}

export function issueHeading(issue: Issue): string {
  const base = issueLabel(issue);
  return issue.title ? `${base} — ${issue.title}` : base;
}

export function authorList(authors: Author[]): string {
  return authors.map((a) => a.fullName || a.familyName).filter(Boolean).join(", ");
}

export function stripHtml(html: string): string {
  return (html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function allIssues(): Issue[] {
  return [...site.issues].sort((a, b) => {
    const ay = a.year || "";
    const by = b.year || "";
    if (ay !== by) return by.localeCompare(ay);
    const av = Number(a.volume || 0);
    const bv = Number(b.volume || 0);
    if (av !== bv) return bv - av;
    return Number(b.number || 0) - Number(a.number || 0);
  });
}
