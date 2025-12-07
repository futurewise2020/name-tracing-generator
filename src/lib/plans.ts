export type Plan = 'FREE' | 'PERSONAL' | 'TEACHER'

export interface Feature {
  key: string
  label: string
}

export const PLAN_FEATURES: Feature[] = [
  { key: 'download_clean', label: 'Download PDF (Clean)' },
  { key: 'cursive_font', label: 'Cursive Font' },
  { key: 'custom_header_title', label: 'Custom Header Title' },
  { key: 'header_info', label: 'Header Info (Name/Date/Score)' },
  { key: 'school_logo', label: 'School Logo Upload' },
  { key: 'batch_mode', label: 'Whole Class (Batch)' },
  { key: 'export_merged', label: 'Export All (Merged PDF)' },
  { key: 'export_zip', label: 'Export Zip (All PDFs)' },
]

export const PLAN_SUPPORT: Record<Plan, Record<string, boolean>> = {
  FREE: {
    download_clean: false,
    cursive_font: false,
    custom_header_title: false,
    header_info: false,
    school_logo: false,
    batch_mode: false,
    export_merged: false,
    export_zip: false,
  },
  PERSONAL: {
    download_clean: true,
    cursive_font: true,
    custom_header_title: true,
    header_info: true,
    school_logo: false,
    batch_mode: false,
    export_merged: false,
    export_zip: false,
  },
  TEACHER: {
    download_clean: true,
    cursive_font: true,
    custom_header_title: true,
    header_info: true,
    school_logo: true,
    batch_mode: true,
    export_merged: true,
    export_zip: true,
  },
}
