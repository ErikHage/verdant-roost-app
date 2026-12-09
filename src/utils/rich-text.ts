import type {
  ExternalLink,
  InternalLink,
  RichText,
  RichTextBlock,
  RichTextList,
  RichTextParagraph,
  RichTextSegment,
} from '@/data/rich-text';

/** Whether a block is a bulleted list rather than a paragraph */
export function isList(block: RichTextBlock): block is RichTextList {
  return !Array.isArray(block);
}

function paragraphText(paragraph: RichTextParagraph): string {
  return paragraph
    .map((segment) => (typeof segment === 'string' ? segment : segment.text))
    .join('');
}

/** The text as it reads, links included: one line per paragraph, and one per list item */
export function plainText(text: RichText): string[] {
  return text.flatMap((block) =>
    isList(block) ? block.list.map(paragraphText) : [paragraphText(block)],
  );
}

/** Every link in the text, in order, in lists too */
export function linksIn(text: RichText): (ExternalLink | InternalLink)[] {
  const segments: RichTextSegment[] = text.flatMap((block) =>
    isList(block) ? block.list.flat() : block,
  );
  return segments.filter((segment) => typeof segment !== 'string');
}
