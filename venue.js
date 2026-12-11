const TOP_VENUES = {
  ICLR: "ICLR", ICML: "ICML", NeurIPS: "NeurIPS", ACL: "ACL", EMNLP: "EMNLP",
  NAACL: "NAACL", CVPR: "CVPR", ICCV: "ICCV", ECCV: "ECCV", AAAI: "AAAI", IJCAI: "IJCAI",
};

function venueInfo(venue) {
  const label = String(venue || "发表场所未知");
  if (/\bworkshop\b/i.test(label)) return { kind: "workshop", label, conference: "" };
  if (/\bfindings\b/i.test(label)) return { kind: "findings", label, conference: "" };
  if (/arxiv/i.test(label)) return { kind: "preprint", label, conference: "" };
  for (const [pattern, conference] of Object.entries(TOP_VENUES)) {
    if (new RegExp(`\\b${pattern}\\b`, "i").test(label)) return { kind: "top", label, conference };
  }
  if (/\b(journal|transactions|proceedings of the ieee|nature|science)\b/i.test(label)) {
    return { kind: "journal", label, conference: "" };
  }
  return { kind: "other", label, conference: "" };
}
