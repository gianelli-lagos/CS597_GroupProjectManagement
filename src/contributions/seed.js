// sample data, restored by "Reset demo"
// contribution: { id, memberId, taskId (null = general work), description, date: "YYYY-MM-DD", proof: { label, url } | null }
const c = (id, memberId, taskId, date, description, proof = null) => ({ id, memberId, taskId, date, description, proof });
const p = (label, path) => ({ label, url: `https://example.com/${path}` });

export const seedContributions = [
  c("c1", "mary", "t2", "2026-09-12", "Created the initial presentation slides 1-5.", p("Slides 1-5 (Google Slides)", "slides")),
  c("c2", "mary", "t2", "2026-09-11", "Designed the slide layouts and formatting."),
  c("c3", "mary", "t3", "2026-09-10", "Added research information to the slides.", p("Research notes", "research")),
  c("c4", "mary", "t3", "2026-09-09", "Organized the presentation content."),
  c("c5", "mary", null, "2026-09-07", "Created the title and introduction slides."),
  c("c6", "mary", "t4", "2026-09-05", "Reviewed and corrected information on slides."),
  c("c7", "mary", "t4", "2026-09-04", "Finalized the presentation design."),
  c("c8", "jordan", "t1", "2026-09-09", "Found photos and added them to slides 2-3.", p("Photo folder", "photos")),
  c("c9", "jordan", "t1", "2026-09-06", "Completed all required project sketches.", p("Sketch scans (PDF)", "sketches")),
  c("c10", "jordan", null, "2026-09-05", "Printed photos needed for the project."),
  c("c11", "jordan", null, "2026-09-03", "Labeled and organized the printed photos."),
  c("c12", "jordan", "t6", "2026-09-02", "Helped arrange the sketches and photos for the presentation."),
  c("c13", "mike", "t2", "2026-09-08", "Conducted 2 of 5 required interviews."),
  c("c14", "mike", "t2", "2026-09-08", "Wrote interview notes and uploaded them to Google Drive.", p("Interview notes (Drive)", "interviews")),
];
