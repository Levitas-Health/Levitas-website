import type { WorkflowVideo } from "./components/WorkflowVideos"

export const providerVideos = [
  {
    id: "cortex-provider-registration",
    title: "Register and schedule a patient",
    description: "Register a synthetic patient, locate the chart, and book an outpatient visit in the schedule.",
    duration: 31,
    chapters: [
      {
        at: 0,
        title: "Register a patient",
        detail: "Start from the workspace and enter a synthetic name and date of birth to create a chart."
      },
      {
        at: 8.5,
        title: "Find the chart",
        detail: "Search the patient directory and open the matching chart."
      },
      {
        at: 14,
        title: "Book an outpatient visit",
        detail: "Open the schedule, choose a calendar slot, and create an ambulatory visit for the registered patient."
      },
      {
        at: 23.5,
        title: "Check in a patient",
        detail: "Mark the planned visit as arrived, then move it to in progress when the clinician is ready."
      }
    ]
  },
  {
    id: "cortex-provider-visit",
    title: "Document and sign a visit",
    description: "Open a patient chart, capture vitals, document the encounter, and sign the completed note.",
    duration: 34,
    chapters: [
      {
        at: 0,
        title: "Open the visit",
        detail: "The workspace shows today’s appointments. Open Morgan’s visit to review the chart and visit note."
      },
      {
        at: 5.6,
        title: "Record vital signs",
        detail: "Open the visit vitals form, enter two synthetic measurements, and save them to the encounter."
      },
      {
        at: 20,
        title: "Document the encounter",
        detail: "Enter and save the synthetic visit narrative in the visit note."
      },
      {
        at: 25.5,
        title: "Finish and sign the note",
        detail: "Finish the visit, then sign and lock the saved version of the note."
      }
    ]
  },
  {
    id: "cortex-provider-orders",
    title: "Manage labs, medications, and referrals",
    description: "Record an internal lab order and final result, update patient-reported medication history, and track a referral.",
    duration: 35,
    chapters: [
      {
        at: 0,
        title: "Record an internal lab order",
        detail: "Create and review a lab order in Cortex. This recording uses an internal order with no vendor transmission."
      },
      {
        at: 8.3,
        title: "Enter and review a result",
        detail: "Record the synthetic result, confirm it has been verified, and review the completed report."
      },
      {
        at: 13.9,
        title: "Reconcile medication history",
        detail: "Record patient-reported medication use in the chart’s medication history."
      },
      {
        at: 21.9,
        title: "Track a referral",
        detail: "Save a draft, activate it after review, and create a follow-up task."
      }
    ]
  },
  {
    id: "cortex-provider-worklists",
    title: "Coordinate care and follow-up",
    description: "Create and complete a patient task, review an inbox thread, and see available practice connections.",
    duration: 36,
    chapters: [
      {
        at: 0,
        title: "Create a follow-up task",
        detail: "Open the team worklist and add a follow-up task for a synthetic patient."
      },
      {
        at: 11.2,
        title: "Complete work from the queue",
        detail: "Review the task details, add a progress note, and mark the work complete."
      },
      {
        at: 16.8,
        title: "Review messages",
        detail: "Open the workspace inbox and review the thread list or start a new conversation."
      },
      {
        at: 26.1,
        title: "Review practice integrations",
        detail: "The integration catalog shows connections available to configure for a practice."
      }
    ]
  },
  {
    id: "cortex-provider-records",
    title: "Manage documents, exports, and coverage",
    description: "Upload a synthetic chart document, export the patient’s FHIR record, and review visit billing and coverage tools.",
    duration: 24,
    chapters: [
      {
        at: 0,
        title: "Upload a chart document",
        detail: "Attach a demonstration file to the chart, describe it, and review the saved document."
      },
      {
        at: 8.6,
        title: "Export the patient record",
        detail: "Request a FHIR export from the chart. Cortex also offers summary and C-CDA formats."
      },
      {
        at: 14.2,
        title: "Review billing and coverage",
        detail: "The encounter holds billing details and an eligibility workflow. This visit uses a synthetic practice without a connected payer."
      }
    ]
  }
] as const satisfies readonly [WorkflowVideo, ...WorkflowVideo[]]

export const adminVideos = [
  {
    id: "cortex-admin-records",
    title: "Find and review a record",
    description: "Search the workspace, open the patient record, and inspect its version history and FHIR data.",
    duration: 23,
    chapters: [
      {
        at: 0,
        title: "Find a patient record",
        detail: "Open workspace search and locate a chart by medical record number."
      },
      {
        at: 7,
        title: "Review the selected chart",
        detail: "Open the demographics and structured fields on the record."
      },
      {
        at: 10,
        title: "Inspect version history",
        detail: "Open a specific version of the record and review its metadata."
      },
      {
        at: 15,
        title: "Read the FHIR resource",
        detail: "Return to the record and view its structured JSON."
      }
    ]
  },
  {
    id: "cortex-admin-members",
    title: "Manage staff and review security",
    description: "Create a project-scoped membership, inspect the assigned access policy, and review the project security check.",
    duration: 35,
    chapters: [
      {
        at: 0,
        title: "Open project administration",
        detail: "Manage the clinic’s workspace and move to the project users list."
      },
      {
        at: 5,
        title: "Create a staff membership",
        detail: "Choose a role and create a project-scoped staff membership in the demo workspace."
      },
      {
        at: 19,
        title: "Inspect the staff account",
        detail: "Find the new user and review their membership, role and access policy."
      },
      {
        at: 26,
        title: "Review the workspace security check",
        detail: "See findings and inspect the client and administrator lists."
      }
    ]
  },
  {
    id: "cortex-admin-intake",
    title: "Design and preview patient intake",
    description: "Create a draft questionnaire, edit a question in the visual builder, and preview the patient form.",
    duration: 20,
    chapters: [
      {
        at: 0,
        title: "Create a draft questionnaire",
        detail: "Start a sample intake form with a required question and optional notes."
      },
      {
        at: 4,
        title: "Edit the form in the builder",
        detail: "Change a question in the visual builder and save the draft."
      },
      {
        at: 12,
        title: "Preview the patient form",
        detail: "Open the preview and enter a sample answer to check how the form reads."
      }
    ]
  },
  {
    id: "cortex-admin-configuration",
    title: "Configure access and import data",
    description: "Create a sample access policy, review registered clients, and submit a synthetic FHIR bundle.",
    duration: 24,
    chapters: [
      {
        at: 0,
        title: "Define an access policy",
        detail: "Create a sample policy that permits read-only access to appointment and schedule resources."
      },
      {
        at: 7,
        title: "Review registered applications",
        detail: "Open the list of registered clients for this project."
      },
      {
        at: 12,
        title: "Import a sample FHIR bundle",
        detail: "Use the batch utility to create a demo department and verify that the transaction succeeded."
      }
    ]
  }
] as const satisfies readonly [WorkflowVideo, ...WorkflowVideo[]]

export const portalVideos = [
  {
    id: "cortex-portal-visits",
    title: "Request a visit and complete intake",
    description: "Request an available visit, open your pre-visit checklist, and submit intake and screening forms.",
    duration: 47,
    chapters: [
      {
        at: 0,
        title: "Patient dashboard",
        detail: "The patient dashboard brings visits, forms, messages, and records together."
      },
      {
        at: 3.82,
        title: "Find and request an appointment",
        detail: "Select an available time and submit a request for the care team to confirm."
      },
      {
        at: 16.72,
        title: "Open pre-visit check-in",
        detail: "Open Visit check-in to see the information the practice requested."
      },
      {
        at: 22.92,
        title: "Complete your intake form",
        detail: "Complete the intake questionnaire and find it under Submitted forms."
      },
      {
        at: 37.13,
        title: "Submit a health needs screening",
        detail: "Submit the practice’s health needs screening."
      }
    ]
  },
  {
    id: "cortex-portal-checkin",
    title: "Try SMART check-in with a testing wallet",
    description: "Authorize a SMART testing wallet, review the screening information it shares, and send it to the practice.",
    duration: 13,
    chapters: [
      {
        at: 0,
        title: "Start from the patient dashboard",
        detail: "Open visit check-in in the patient dashboard."
      },
      {
        at: 1.65,
        title: "Connect a SMART testing wallet",
        detail: "Connect a SMART testing wallet and choose which synthetic information to share."
      },
      {
        at: 3.84,
        title: "Review the shared screening response",
        detail: "Inspect the shared responses before sending them to the practice."
      },
      {
        at: 8.37,
        title: "Confirm that check-in was sent",
        detail: "Confirm that the preview check-in reached the care team."
      }
    ]
  },
  {
    id: "cortex-portal-care",
    title: "Message your care team and review your care plan",
    description: "Send a secure message, review a care plan action, and find your account settings.",
    duration: 29,
    chapters: [
      {
        at: 0,
        title: "Open secure messages",
        detail: "Open Messages to start a conversation with your care team."
      },
      {
        at: 10.38,
        title: "Send a message to your care team",
        detail: "Choose the practitioner, add a topic, and send a secure message."
      },
      {
        at: 17.92,
        title: "Review care plan actions",
        detail: "Open an action item to review the care plan."
      },
      {
        at: 23.83,
        title: "Find your account settings",
        detail: "Use the account menu to open your personal settings."
      }
    ]
  },
  {
    id: "cortex-portal-records",
    title: "Review and download your health record",
    description: "Find shared labs, medications, vaccines, vitals, and completed forms. Download a copy in FHIR format.",
    duration: 44,
    chapters: [
      {
        at: 0,
        title: "Your health record at a glance",
        detail: "The health record groups lab reports, medications, vitals, vaccines, and submitted forms."
      },
      {
        at: 4.23,
        title: "Open a lab report",
        detail: "Open a released lab report to see the result and its measurement."
      },
      {
        at: 11.39,
        title: "Review medication and vaccine history",
        detail: "Open documented medications and vaccine history."
      },
      {
        at: 22.68,
        title: "See vitals and a heart rate trend",
        detail: "Review vitals and see the heart rate trend."
      },
      {
        at: 31.03,
        title: "Revisit submitted forms",
        detail: "Reopen the questionnaire answers you previously submitted."
      },
      {
        at: 37.08,
        title: "Download a FHIR record",
        detail: "Download the FHIR record available to this portal account."
      }
    ]
  },
  {
    id: "cortex-portal-representative",
    title: "Open a patient record as an authorized representative",
    description: "Open the assigned record as an authorized representative, review its lab results, and download a copy.",
    duration: 10,
    chapters: [
      {
        at: 0,
        title: "Open the assigned record",
        detail: "An authorized representative opens a read-only view of their assigned patient’s record."
      },
      {
        at: 1.76,
        title: "Review finalized results",
        detail: "Review the finalized results released to this account."
      },
      {
        at: 4.72,
        title: "Save the authorized record",
        detail: "Save the FHIR record available to the representative account."
      }
    ]
  },
  {
    id: "cortex-portal-sharing",
    title: "Create and verify a SMART Health Link",
    description: "Create a time-limited SMART Health Link and verify that the receiving side can read the sample record.",
    duration: 13,
    chapters: [
      {
        at: 0,
        title: "Open SMART Health Links",
        detail: "Open SMART Health Links from the patient sidebar."
      },
      {
        at: 1.44,
        title: "Generate a short-lived sample link",
        detail: "Generate a short-lived share link. The sample link is hidden in the recording."
      },
      {
        at: 8.79,
        title: "Verify the sample link",
        detail: "Use server-side verification to confirm that the sample link resolves."
      }
    ]
  }
] as const satisfies readonly [WorkflowVideo, ...WorkflowVideo[]]

export const ambientVideos = [
  {
    id: "ambient-capture",
    title: "Record a visit in Levitas Ambient",
    description: "Set up an encounter, choose a SOAP template, document consent and record a synthetic conversation. Finish the recording and open Note history.",
    duration: 30,
    chapters: [
      {
        at: 0,
        title: "Set up a synthetic visit",
        detail: "Open New scribe and enter the demo patient name."
      },
      {
        at: 6,
        title: "Choose a note template",
        detail: "Choose a note template for the visit."
      },
      {
        at: 10,
        title: "Confirm consent to record",
        detail: "Confirm that the patient has agreed to recording."
      },
      {
        at: 14,
        title: "Record the synthetic conversation",
        detail: "Record the visit using the selected microphone. The middle of the recording is shortened here."
      },
      {
        at: 22,
        title: "Finish and submit the demo recording",
        detail: "Finish the recording and submit the audio to the demo environment."
      },
      {
        at: 25,
        title: "Open Note history",
        detail: "Open Note history to find the draft."
      }
    ]
  },
  {
    id: "ambient-review",
    title: "Review evidence and copy a note",
    description: "Open the draft, verify a statement against its linked transcript, make a clinician edit and copy the reviewed note.",
    duration: 25,
    chapters: [
      {
        at: 0,
        title: "Read the draft and its sections",
        detail: "Open the draft and read the note section by section."
      },
      {
        at: 3,
        title: "Inspect linked evidence",
        detail: "Open Linked evidence to see the source for a statement."
      },
      {
        at: 7,
        title: "Follow the evidence to the transcript",
        detail: "Follow the link to the exact transcript line."
      },
      {
        at: 13,
        title: "Make a clinician edit",
        detail: "Update the draft after reviewing the encounter and save the edit."
      },
      {
        at: 21,
        title: "Copy the reviewed note",
        detail: "Copy the reviewed note for use in the destination chart."
      }
    ]
  }
] as const satisfies readonly [WorkflowVideo, ...WorkflowVideo[]]
