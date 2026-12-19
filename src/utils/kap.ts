export const kapDocsPath = "/work/kap/docs/";

export function kapArticleHref(id: string): string {
  return `${kapDocsPath}${id}/`;
}

interface KapGroup {
  label: string;
  overviewHeading: string;
  articles: { id: string; label: string }[];
}

// Keep sidebar and overview in the same order.
export const kapGroups: KapGroup[] = [
  {
    label: "Getting Started",
    overviewHeading: "Getting started",
    articles: [
      { id: "quick-start", label: "Quick Start" },
      { id: "install", label: "Install Kap" },
      { id: "recording-permissions", label: "Recording Permissions" },
    ],
  },
  {
    label: "Recording and Exporting",
    overviewHeading: "Recording and exporting",
    articles: [
      { id: "record", label: "Record Your Screen" },
      { id: "edit-and-export", label: "Edit and Export" },
    ],
  },
  {
    label: "Customization",
    overviewHeading: "Customization",
    articles: [
      { id: "preferences", label: "Recording Preferences" },
      { id: "plugins", label: "Manage Plugins" },
    ],
  },
  {
    label: "Troubleshooting",
    overviewHeading: "Troubleshooting",
    articles: [{ id: "troubleshoot", label: "Troubleshoot Kap" }],
  },
];

// Product validation is distinct from article publication and revision dates.
export const kapValidation = {
  version: "3.6.0",
  macOS: "27.2.1",
  architecture: "Apple silicon",
  date: "2026-12-18",
  dateLabel: "December 18, 2026",
};
