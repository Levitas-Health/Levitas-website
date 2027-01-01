export type WorkflowVideo = {
  id: string
  title: string
  description: string
  duration: number
  chapters: readonly { at: number; title: string; detail: string }[]
}

export function formatVideoTime(seconds: number) {
  const wholeSeconds = Math.floor(seconds)
  return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, "0")}`
}

export function selectWorkflowVideos<const Catalog extends readonly WorkflowVideo[]>(
  catalog: Catalog,
  ...ids: NoInfer<Catalog[number]["id"]>[]
): readonly WorkflowVideo[] {
  return ids.map((id) => {
    const video = catalog.find((item) => item.id === id)
    if (!video) throw new Error(`Workflow recording not found: ${id}`)
    return video
  })
}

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
  },
  {
    id: "cortex-provider-addendum",
    title: "Review a signed note and add an addendum",
    description: "Reopen a completed visit, review the signed version, and attach a separately attributed addendum.",
    duration: 14,
    chapters: [
      {
        at: 0,
        title: "Reopen a completed visit",
        detail: "Open a completed visit from the synthetic patient’s chart."
      },
      {
        at: 3.6,
        title: "Read the signed version",
        detail: "Open the signed text and confirm the original note is locked."
      },
      {
        at: 7.2,
        title: "Attach a dated addendum",
        detail: "Add a separately attributed clarification and reload the chart to verify it was saved."
      }
    ]
  },
  {
    id: "cortex-provider-duplicate-review",
    title: "Review a possible duplicate chart",
    description: "Use the duplicate review step during patient registration and reopen the matching chart.",
    duration: 11,
    chapters: [
      {
        at: 0,
        title: "Start a registration",
        detail: "Enter the identifying details for a patient already in the test clinic."
      },
      {
        at: 5.1,
        title: "Review the potential match",
        detail: "Compare the patient name and date of birth before deciding which chart to use."
      },
      {
        at: 7,
        title: "Reopen the matching chart",
        detail: "Select the existing patient record to continue care without duplicating the chart."
      }
    ]
  },
  {
    id: "cortex-provider-eprescribing",
    title: "Check prescribing access and prepare a plan",
    description: "Find e-prescribing in the chart, check whether enrollment is available, and save a sample medication plan to the care-team worklist.",
    duration: 15,
    chapters: [
      {
        at: 0,
        title: "Open e-prescribing in the patient chart",
        detail: "Open Medications and check whether the account is enrolled with a prescribing service."
      },
      {
        at: 4.3,
        title: "Prepare a chart-only medication plan",
        detail: "Enter a fictional medication and proposed instructions. This creates a review task."
      },
      {
        at: 9.8,
        title: "Open the saved task",
        detail: "Verify that the plan is in the care-team task list and awaits clinician review."
      }
    ]
  }
] as const satisfies readonly [WorkflowVideo, ...WorkflowVideo[]]

export const adminVideos = [
  {
    id: "cortex-admin-record-history",
    title: "Find a record and compare versions",
    description: "Search the workspace, open a patient record, and compare entries from its version history.",
    duration: 24,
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
        title: "Compare versions and return to the chart",
        detail: "Move between saved versions, then return to the current record details."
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
    id: "cortex-admin-form-builder",
    title: "Design and preview patient intake",
    description: "Create a draft questionnaire, edit a question in the visual builder, and preview the patient form.",
    duration: 29,
    chapters: [
      {
        at: 0,
        title: "Create a draft questionnaire",
        detail: "Fill in the form title and add a required visit question in the editor."
      },
      {
        at: 13,
        title: "Edit the form in the builder",
        detail: "Change a question in the visual builder and save the draft."
      },
      {
        at: 21,
        title: "Preview the patient form",
        detail: "Open the preview and enter a sample answer to check how the form reads."
      }
    ]
  },
  {
    id: "cortex-admin-policy-import",
    title: "Configure access and review an import",
    description: "Create a read-only policy, find registered clients, and review the results of a sample FHIR file import.",
    duration: 24,
    chapters: [
      {
        at: 0,
        title: "Create a read-only access policy",
        detail: "Use the record form to grant read-only access to sample appointment records."
      },
      {
        at: 11,
        title: "Review registered applications",
        detail: "Find the clinic’s registered applications without displaying their credentials."
      },
      {
        at: 15,
        title: "Import a FHIR file",
        detail: "Upload a sample bundle of clinic departments and verify the result in the status table."
      },
      {
        at: 18,
        title: "Review a partial result",
        detail: "One item succeeded and one needs attention. Read the status and details for each item."
      }
    ]
  },
  {
    id: "cortex-admin-clinic-directory",
    title: "Create and update a clinic directory entry",
    description: "Add a sample organization, correct its display name, and review the saved history.",
    duration: 20,
    chapters: [
      {
        at: 0,
        title: "Create a clinic directory entry",
        detail: "Enter a sample clinic department and save it in the organization directory."
      },
      {
        at: 7,
        title: "Update the directory name",
        detail: "Open the structured edit form and save a correction."
      },
      {
        at: 13,
        title: "Review who changed the record",
        detail: "Open History and inspect the saved versions of the directory entry."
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
    id: "cortex-portal-smart-check-in",
    title: "Check in with a SMART test wallet",
    description: "Review synthetic screening answers and send the check-in to the practice.",
    duration: 11,
    chapters: [
      {
        at: 0,
        title: "Find the testing wallet in visit check-in",
        detail: "Open the check-in workspace and choose the synthetic SMART test wallet."
      },
      {
        at: 4.44,
        title: "Review the information the wallet returned",
        detail: "Read the synthetic screening responses in the check-in review before sending them."
      },
      {
        at: 8.24,
        title: "Send check-in and confirm delivery",
        detail: "The confirmation tells you that your care team can review the information you sent."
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
    id: "cortex-portal-smart-link",
    title: "Create and verify a SMART Health Link",
    description: "Create a time-limited link and check access to the shared records.",
    duration: 11,
    chapters: [
      {
        at: 0,
        title: "Set up a time-limited share link",
        detail: "Open SMART Health Links and enter a recipient name so you can check access before sharing."
      },
      {
        at: 2.44,
        title: "Generate the share link",
        detail: "Create a time-limited link and review its expiry. The link stays private when you use the Copy action."
      },
      {
        at: 5.9,
        title: "Check access and verify shared records",
        detail: "Run both checks and read the patient-friendly confirmation before sharing."
      }
    ]
  },
  {
    id: "cortex-portal-renewal-message",
    title: "Ask your care team about a medication renewal",
    description: "Open a medication in your shared record and send a secure renewal question to the practice.",
    duration: 21,
    chapters: [
      {
        at: 0,
        title: "Open a medication in your record",
        detail: "Open a medication from the health record and read the refill information."
      },
      {
        at: 5.03,
        title: "Start a secure renewal message",
        detail: "Choose the secure message link and select a member of the care team."
      },
      {
        at: 13.72,
        title: "Send and confirm the request",
        detail: "Send a renewal question for the practice to review and verify it in the thread."
      }
    ]
  },
  {
    id: "cortex-portal-inbox-reply",
    title: "Reply to a secure message and browse the inbox",
    description: "Open an ongoing discussion, reply, return to the inbox, and find completed conversations.",
    duration: 13,
    chapters: [
      {
        at: 0,
        title: "Find an ongoing conversation",
        detail: "Open Messages and select an existing thread to review its previous message."
      },
      {
        at: 3.85,
        title: "Reply to the care team",
        detail: "Add a reply to the existing conversation. The portal keeps the new message with the original thread."
      },
      {
        at: 7.52,
        title: "Return to the inbox and review completed threads",
        detail: "Use the back link to move between threads on a narrow screen. The Completed tab shows conversations the team has closed."
      }
    ]
  },
  {
    id: "cortex-portal-account",
    title: "Update your profile and review your care team",
    description: "Review and update your profile, find the care team, check insurance information, and sign out.",
    duration: 21,
    chapters: [
      {
        at: 0,
        title: "Find your profile and contact details",
        detail: "Open Account settings to review the profile and contact information saved with your portal account."
      },
      {
        at: 2.33,
        title: "Update a mailing address",
        detail: "Edit the address and save the new contact details. The portal confirms a successful update."
      },
      {
        at: 9.96,
        title: "Find your primary care provider",
        detail: "Open Provider to see the assigned clinician and find the link to message the care team."
      },
      {
        at: 13.7,
        title: "Review insurance coverage",
        detail: "Check the payer, subscriber identifier, and relationship on the insurance record."
      },
      {
        at: 17.41,
        title: "End the portal session",
        detail: "Use Sign out when you are finished. The public portal returns without showing the patient record."
      }
    ]
  },
  {
    id: "cortex-portal-appointment-retry",
    title: "Review appointments and choose another time",
    description: "Review confirmed and requested visits, check another month for availability, and return to the available times without requesting the selected slot.",
    duration: 17,
    chapters: [
      {
        at: 0,
        title: "Review requested and confirmed visits",
        detail: "The list distinguishes confirmed appointments from requests your care team still needs to review."
      },
      {
        at: 2.58,
        title: "Check another month for available times",
        detail: "When the current month has no available times, check the next month or use the link to message your care team."
      },
      {
        at: 9.02,
        title: "Review a time, then change it",
        detail: "Check the time zone and appointment details. Choose Change time if you want to return to the list without requesting that slot."
      }
    ]
  },
  {
    id: "cortex-portal-access",
    title: "Sign in and find password recovery",
    description: "Find the recovery form and sign in with a test account. No credentials are shown.",
    duration: 14,
    chapters: [
      {
        at: 0,
        title: "Find the portal sign-in",
        detail: "Start at the practice’s portal sign-in page. Use the account your care team provided."
      },
      {
        at: 3.43,
        title: "Find password recovery",
        detail: "Choose Reset Password if you need help. The practice must have email delivery configured to complete recovery."
      },
      {
        at: 8.81,
        title: "Sign in with your portal account",
        detail: "Enter the private sign-in details and continue to your dashboard. The recording hides all account credentials."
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
  },
  {
    id: "ambient-dictionary",
    title: "Set a preferred spelling in Ambient",
    description: "Open Documentation tools to manage your personal dictionary. Add a correction in the demo workspace and verify the saved entry.",
    duration: 14,
    chapters: [
      {
        at: 0,
        title: "Open the documentation tools",
        detail: "Open the Documentation tools workspace."
      },
      {
        at: 3,
        title: "Find the personal dictionary",
        detail: "Choose Personal dictionary in the defaults section."
      },
      {
        at: 6,
        title: "Save a preferred spelling",
        detail: "Enter a misspelling and the preferred text, then select Add."
      },
      {
        at: 12,
        title: "Verify the saved entry",
        detail: "Locate the spelling correction in your saved entries."
      }
    ]
  },
  {
    id: "ambient-microphone",
    title: "Resolve a blocked microphone before recording",
    description: "See the consent check and the troubleshooting guidance shown when the browser blocks microphone access.",
    duration: 11,
    chapters: [
      {
        at: 0,
        title: "Check consent before recording",
        detail: "Enter visit details. Recording stays disabled until you confirm consent."
      },
      {
        at: 4,
        title: "Confirm consent and start",
        detail: "Confirm patient consent and select Start recording."
      },
      {
        at: 8,
        title: "Recognize a blocked microphone",
        detail: "Read the in-app browser permission guidance and return once access is enabled."
      }
    ]
  },
  {
    id: "ambient-note-history",
    title: "Find and reopen a note in Ambient",
    description: "Use Note history to search by patient name, narrow the results, and reopen a saved encounter note.",
    duration: 11,
    chapters: [
      {
        at: 0,
        title: "Open Note history",
        detail: "Open Note history to see recent encounters."
      },
      {
        at: 1,
        title: "Find a patient’s past notes",
        detail: "Search by patient name and check the filtered results."
      },
      {
        at: 6,
        title: "Reopen a saved note",
        detail: "Select the matching encounter to reopen its saved note."
      }
    ]
  }
] as const satisfies readonly [WorkflowVideo, ...WorkflowVideo[]]
