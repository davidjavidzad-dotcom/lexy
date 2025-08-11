import type { FlowDef } from '../components/FlowEngine'

export const EntityFormation: FlowDef = {
  id: 'entity-formation',
  title: 'Entity Formation',
  intro: 'We’ll collect structure, founders, roles, EIN, and get you to matched counsel.',
  start: 'gate-regulated',
  nodes: {
    'gate-regulated': { kind:'yesno', field:'regulatedProf', label:'Are you opening a legal/medical/accounting business?', next:{ Yes:'handoff-find-lawyer', No:'ca-required' } },
    'ca-required': { kind:'yesno', field:'mustBeCA', label:'Any reason to form in California?', next:{ Yes:'choose-entity', No:'choose-entity' } },
    'choose-entity': { kind:'select', field:'entityType', label:'What are you forming?', options:['C Corporation','LLC','Subsidiary'], next:(p:any)=> p.entityType==='C Corporation'?'c-name': p.entityType==='LLC'?'llc-name':'sub-name' },
    'c-name': { kind:'text', field:'businessName', label:'C-Corp Name', next:'c-ending' },
    'c-ending': { kind:'select', field:'nameEnding', label:'Name ending', options:[', Inc.','Incorporated','Corp.','Ltd.'], next:'c-desc' },
    'c-desc': { kind:'text', field:'companyDescription', label:'Company description', next:'c-founders' },
    'c-founders': { kind:'text', field:'foundersRaw', label:'Founders (Name|DOB|Address; …)', next:'doc-q' },

    'llc-name': { kind:'text', field:'businessName', label:'LLC Name', next:'doc-q' },
    'sub-name': { kind:'text', field:'businessName', label:'Subsidiary Name', next:'doc-q' },

    'doc-q': { kind:'yesno', field:'needsOrgDocs', label:'Need organizational documents prepared?', next:{ Yes:'doc-db', No:'sign-ack' } },
    'doc-db': { kind:'select', field:'docTemplate', label:'Choose a starting document', options:[ 'CA LLC Operating Agreement (Generic)','CA LLC Operating Agreement (RE SPE)','CA Inc. Bylaws (Generic)','DE Inc. Bylaws (Generic)','DE LLC Operating Agreement (Generic)' ], next:'doc-import' },
    'doc-import': { kind:'summary', label:'We’ll import founders/partners into the template.', next:'doc-preview' },
    'doc-preview': { kind:'goodread', label:'Goodread preview', next:'find-lawyer' },
    'sign-ack': { kind:'summary', label:'Signature & Payment placeholder', next:'find-lawyer' },
    'find-lawyer': { kind:'summary', label:'Great — let’s find your lawyer.', next:'handoff-find-lawyer' },

    'handoff-find-lawyer': { kind:'summary', label:'We’ll connect you now.' }
  }
}

export const PersonalInjury: FlowDef = {
  id: 'personal-injury',
  title: 'Personal Injury Intake',
  intro: 'Tell us what happened; we’ll assemble a clean summary for the right attorney.',
  start: 'pi-type',
  nodes: {
    'pi-type': { kind:'select', field:'injuryType', label:'What type of incident?', options:['Car accident','Slip & fall','Medical malpractice','Other'], next:(p:any)=> p.injuryType==='Car accident'?'car-name': p.injuryType==='Slip & fall'?'sf-when': p.injuryType==='Medical malpractice'?'mm-date':'brief' },

    'car-name': { kind:'text', field:'pi_name', label:'Full Name', next:'car-date' },
    'car-date': { kind:'date', field:'accidentDate', label:'When did the incident occur?', next:'car-where' },
    'car-where': { kind:'text', field:'injuryLocation', label:'Where did it occur? (Address/City/State)', next:'car-inj' },
    'car-inj': { kind:'text', field:'injuries', label:'What injuries did you sustain?', next:'car-ack' },
    'car-ack': { kind:'yesno', field:'ack', label:'I certify accuracy and understand this does not create an attorney-client relationship.', next:'submit-sum' },

    'sf-when': { kind:'date', field:'sf_date', label:'Date of incident', next:'sf-where' },
    'sf-where': { kind:'text', field:'sf_where', label:'Location (Business/Private/Public + details)', next:'submit-sum' },

    'mm-date': { kind:'date', field:'mm_date', label:'Date of the incident', next:'mm-provider' },
    'mm-provider': { kind:'text', field:'mm_provider', label:'Provider/Facility & Location', next:'submit-sum' },

    'brief': { kind:'text', field:'pi_generic', label:'Briefly describe what happened', next:'submit-sum' },

    'submit-sum': { kind:'summary', label:'Summary — submit to lawyer', next:'handoff-find-lawyer' },
    'handoff-find-lawyer': { kind:'summary', label:'We’ll connect you now.' }
  }
}

// Trademark / name reservation (stub)
export const NameTrademark: FlowDef = {
  id: 'name-trademark',
  title: 'Name & Trademark',
  intro: 'Search DBA, entity availability, trademark class hints, and domains.',
  start: 'ask-state',
  nodes: {
    'ask-state': { kind:'select', field:'state', label:'Where are you registering?', options:['CA','DE','NY','TX','FL'], next:'name' },
    'name': { kind:'text', field:'proposed', label:'Proposed business/mark name', next:'usage' },
    'usage': { kind:'select', field:'usage', label:'Intended usage', options:['DBA','Entity name','Trademark','All of the above'], next:'summary' },
    'summary': { kind:'summary', label:'We’ll run searches and show results.', next:'handoff' },
    'handoff': { kind:'summary', label:'We’ll connect you now.' }
  }
}

// Governance docs only (Goodread)
export const GovernanceDocs: FlowDef = {
  id: 'governance-docs',
  title: 'Governance Documents',
  intro: 'Prepare bylaws/operating agreements with tailored provisions.',
  start: 'choose-doc',
  nodes: {
    'choose-doc': { kind:'select', field:'doc', label:'Choose a document', options:['CA LLC Operating Agreement','DE LLC Operating Agreement','CA Inc. Bylaws','DE Inc. Bylaws'], next:'doc-preview' },
    'doc-preview': { kind:'goodread', label:'Goodread preview', next:'handoff' },
    'handoff': { kind:'summary', label:'We’ll connect you now.' }
  }
}

export const FLOWS: Record<string, FlowDef> = {
  [EntityFormation.id]: EntityFormation,
  [PersonalInjury.id]: PersonalInjury,
  [NameTrademark.id]: NameTrademark,
  [GovernanceDocs.id]: GovernanceDocs,
}