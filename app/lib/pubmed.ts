/**
 * Wrapper minimalista de NCBI E-utilities para PubMed.
 * Docs: https://www.ncbi.nlm.nih.gov/books/NBK25500/
 *
 * Sin auth funciona con rate limit de 3 req/seg.
 * Con NCBI_API_KEY, sube a 10 req/seg.
 */

const BASE = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils";
const API_KEY = process.env.NCBI_API_KEY;
const EMAIL = process.env.NCBI_EMAIL || "anonymous@example.com";

function withAuth(url: URL): URL {
  url.searchParams.set("email", EMAIL);
  url.searchParams.set("tool", "nutricion-studio");
  if (API_KEY) url.searchParams.set("api_key", API_KEY);
  return url;
}

export interface PubMedSearchOptions {
  query: string;
  maxResults?: number;
  publicationTypes?: string[]; // ej. ["Systematic Review", "Meta-Analysis"]
  yearsBack?: number;
  humansOnly?: boolean;
}

export interface PubMedArticle {
  pmid: string;
  title: string;
  abstract: string;
  authors: string[];
  journal: string;
  year: number | null;
  doi: string | null;
  publicationType: string[];
  url: string;
}

/**
 * Busca artículos en PubMed y devuelve los PMIDs.
 */
export async function searchPubMed(
  opts: PubMedSearchOptions,
): Promise<string[]> {
  const { query, maxResults = 10, publicationTypes, yearsBack, humansOnly } =
    opts;

  let term = query;
  if (publicationTypes && publicationTypes.length > 0) {
    const types = publicationTypes.map((t) => `"${t}"[Publication Type]`).join(" OR ");
    term += ` AND (${types})`;
  }
  if (yearsBack) {
    const fromYear = new Date().getFullYear() - yearsBack;
    term += ` AND ("${fromYear}"[Date - Publication] : "3000"[Date - Publication])`;
  }
  if (humansOnly) {
    term += ` AND "humans"[MeSH Terms]`;
  }

  const url = new URL(`${BASE}/esearch.fcgi`);
  url.searchParams.set("db", "pubmed");
  url.searchParams.set("term", term);
  url.searchParams.set("retmax", String(maxResults));
  url.searchParams.set("retmode", "json");
  withAuth(url);

  const res = await fetch(url);
  if (!res.ok) throw new Error(`PubMed search failed: ${res.status}`);
  const data = await res.json();

  return data.esearchresult?.idlist || [];
}

/**
 * Trae los detalles (title, abstract, etc) de una lista de PMIDs.
 */
export async function fetchPubMedDetails(
  pmids: string[],
): Promise<PubMedArticle[]> {
  if (pmids.length === 0) return [];

  const url = new URL(`${BASE}/efetch.fcgi`);
  url.searchParams.set("db", "pubmed");
  url.searchParams.set("id", pmids.join(","));
  url.searchParams.set("retmode", "xml");
  withAuth(url);

  const res = await fetch(url);
  if (!res.ok) throw new Error(`PubMed fetch failed: ${res.status}`);
  const xml = await res.text();

  return parsePubMedXML(xml);
}

/**
 * Parser básico del XML de PubMed.
 * Para producción seria, considerar usar fast-xml-parser.
 * Esto es suficiente para extraer campos clave.
 */
function parsePubMedXML(xml: string): PubMedArticle[] {
  const articles: PubMedArticle[] = [];
  const articleBlocks = xml.match(/<PubmedArticle>[\s\S]*?<\/PubmedArticle>/g) || [];

  for (const block of articleBlocks) {
    const pmid = block.match(/<PMID[^>]*>(\d+)<\/PMID>/)?.[1] || "";
    const title = decodeXml(
      block.match(/<ArticleTitle>([\s\S]*?)<\/ArticleTitle>/)?.[1] || "",
    );
    const abstract = decodeXml(
      (block.match(/<AbstractText[^>]*>([\s\S]*?)<\/AbstractText>/g) || [])
        .map((m) => m.replace(/<[^>]+>/g, ""))
        .join(" "),
    );
    const journal = decodeXml(
      block.match(/<Journal>[\s\S]*?<Title>([\s\S]*?)<\/Title>/)?.[1] || "",
    );
    const year = parseInt(
      block.match(/<PubDate>[\s\S]*?<Year>(\d{4})<\/Year>/)?.[1] || "0",
      10,
    ) || null;

    const authors: string[] = [];
    const authorBlocks = block.match(/<Author[^>]*>[\s\S]*?<\/Author>/g) || [];
    for (const a of authorBlocks) {
      const last = a.match(/<LastName>([^<]+)<\/LastName>/)?.[1];
      const initials = a.match(/<Initials>([^<]+)<\/Initials>/)?.[1];
      if (last) authors.push(initials ? `${last} ${initials}` : last);
    }

    const doi = block.match(
      /<ArticleId IdType="doi">([^<]+)<\/ArticleId>/,
    )?.[1] || null;

    const publicationType = (
      block.match(/<PublicationType[^>]*>([^<]+)<\/PublicationType>/g) || []
    ).map((m) => m.replace(/<[^>]+>/g, ""));

    articles.push({
      pmid,
      title,
      abstract,
      authors,
      journal,
      year,
      doi,
      publicationType,
      url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
    });
  }

  return articles;
}

function decodeXml(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

/**
 * Helper: búsqueda completa en un solo call.
 */
export async function pubmedSearch(
  opts: PubMedSearchOptions,
): Promise<PubMedArticle[]> {
  const pmids = await searchPubMed(opts);
  return fetchPubMedDetails(pmids);
}
