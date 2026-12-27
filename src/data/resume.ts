import resumePdfUrl from "../../Jatin_Sharma_Resume.pdf";

// Vite fingerprints the imported PDF at build time, so the download button
// always serves the same resume exported in the repository root.
export const RESUME_PDF_URL = resumePdfUrl;
export const RESUME_PDF_FILENAME = "Jatin_Sharma_Resume.pdf";
