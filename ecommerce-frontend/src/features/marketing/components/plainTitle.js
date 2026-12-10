/** A heading string without its *accent* marks, for labels read by screen readers. */
export const plainTitle = (text) => text.replaceAll('*', '');
