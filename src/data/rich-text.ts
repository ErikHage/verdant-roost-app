/** A link that leaves the site, opened in a new tab */
export interface ExternalLink {
  text: string;
  url: string;
}

/** A link to a page of this site, followed by the router with no reload */
export interface InternalLink {
  text: string;
  to: string;
}

/** A run of plain text, or a link */
export type RichTextSegment = string | ExternalLink | InternalLink;

/** One paragraph: its segments run on, in order */
export type RichTextParagraph = RichTextSegment[];

/** A bulleted list: each item runs on like a paragraph */
export interface RichTextList {
  list: RichTextParagraph[];
}

/** A paragraph, or a list */
export type RichTextBlock = RichTextParagraph | RichTextList;

/**
 * Prose as data, for RichText to render with Fr* components, in place of the old site's HTML
 * strings. This keeps v-html out of the app
 */
export type RichText = RichTextBlock[];
