function normalize(value) {
  return value.normalize('NFKC').toLowerCase().replace(/(\d+)\s+ms\b/g, '$1ms');
}

const keywordsByRecord = new WeakMap();

export function matchesRhineQuery(record, query) {
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return true;
  let searchable = keywordsByRecord.get(record);
  if (!searchable) {
    searchable = normalize([
      record.id, record.title, record.en, record.department, record.category,
      record.date, record.lead, record.clearance, record.abstract, record.keywords,
      ...record.passages.map(passage => passage.text), ...record.headings.map(heading => heading.text),
    ].join(' '));
    keywordsByRecord.set(record, searchable);
  }
  return terms.every(term => searchable.includes(term));
}
