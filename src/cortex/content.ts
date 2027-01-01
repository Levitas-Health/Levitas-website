import { CONTACT_EMAIL } from "../content.ts"

export const CORTEX_PATH = "/cortex"
export const CORTEX_WORKFLOWS_PATH = "/cortex/workflows"
export const CORTEX_PORTAL_PATH = "/cortex/patient-portal"
export const CORTEX_MARK_URL = "/cortex/mark.svg?v=2"
const CORTEX_ICON_URL = "/cortex/app-icon.svg"

export const CORTEX_PROVIDER_URL = "https://provider.cortex.levitas.health/signin"
export const CORTEX_PATIENT_URL = "https://patient.cortex.levitas.health/"
export const CORTEX_ADMIN_URL = "https://cortex.levitas.health/"
export const CORTEX_DEMO_URL = `mailto:${CONTACT_EMAIL}?subject=Cortex%20EHR%20demo%20and%20pricing`

export const CORTEX_CLINIC_PRICE = 500
export const CORTEX_PROVIDER_PRICE = 200

export const cortexPages = {
  [CORTEX_PATH]: {
    title: "Cortex | Next-generation outpatient EHR by Levitas Health",
    description: "Meet Cortex, the AI-enabled outpatient EHR for scheduling, charting, follow-up, and patient access. Pricing starts at $500 per clinic and $200 per provider.",
    image: "/cortex/outpatient-visit.webp",
    icon: CORTEX_ICON_URL,
  },
  [CORTEX_WORKFLOWS_PATH]: {
    title: "Clinical and practice workflows | Cortex EHR",
    description: "Explore Cortex workflows for patient registration, scheduling, visit documentation, labs, referrals, and practice administration.",
    image: "/cortex/provider-workflow.webp",
    icon: CORTEX_ICON_URL,
  },
  [CORTEX_PORTAL_PATH]: {
    title: "Cortex Patient Portal | Levitas Health",
    description: "Sign in to the Cortex Patient Portal to request appointments, check in, message your care team, and see the records your practice shares.",
    image: "/cortex/portal-home.webp",
    icon: CORTEX_ICON_URL,
  },
} as const
