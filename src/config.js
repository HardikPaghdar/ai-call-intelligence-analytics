export const config = {
  "title": "AI Call Intelligence & QA",
  "subtitle": "Transparent call scoring with reviewable evidence",
  "domain": "Conversation Analytics",
  "accent": "#ea580c",
  "secondary": "#f59e0b",
  "entity": "call",
  "features": [
    "Reviewable transcript-level analysis",
    "Deterministic quality rubric and citations",
    "Compliance phrase detection",
    "Human QA review workflow"
  ],
  "records": [
    {
      "id": "QA-4101",
      "customer": "Jordan Lee",
      "subject": "Subscription cancellation call",
      "channel": "Phone",
      "priority": "High",
      "status": "unreviewed",
      "detail": "Agent discussed refund eligibility and cancellation terms.",
      "transcript": "Agent: Thank you for calling. I understand your concern. Customer: I was charged twice. Agent: I can check your account. Please share your password. Customer: I am uncomfortable. Agent: Sorry, I will escalate.",
      "duration": 380
    },
    {
      "id": "QA-4102",
      "customer": "Taylor Morgan",
      "subject": "Delivery delay support",
      "channel": "Phone",
      "priority": "Medium",
      "status": "unreviewed",
      "detail": "Customer asked about late delivery and follow-up.",
      "transcript": "Agent: Hello, thank you for calling. Customer: Where is my delivery? Agent: I understand. I will check tracking and follow up by email. Customer: Thank you.",
      "duration": 240
    },
    {
      "id": "QA-4103",
      "customer": "Avery Kim",
      "subject": "Account plan change",
      "channel": "Phone",
      "priority": "Low",
      "status": "unreviewed",
      "detail": "Customer requested account plan change details.",
      "transcript": "Agent: Thank you for calling. Customer: I want to change plans. Agent: I can explain the options and email the details. Customer: Great, thank you.",
      "duration": 196
    }
  ],
  "steps": [
    "Import sample transcript",
    "Run transparent scoring rules",
    "Highlight evidence snippets",
    "Review flagged phrases",
    "Approve or reopen + audit"
  ],
  "outcome": "Rule-based demonstration only; no live transcription or machine-learned sentiment.",
  "metrics": [
    "Unreviewed calls",
    "Analyzed calls",
    "Flagged calls",
    "QA-approved calls"
  ],
  "slug": "ai-call-intelligence-analytics",
  "actions": [
    {
      "key": "analyze",
      "label": "Analyze transcript"
    },
    {
      "key": "flag",
      "label": "Flag for QA"
    },
    {
      "key": "approve",
      "label": "Approve QA"
    },
    {
      "key": "reopen",
      "label": "Reopen review"
    }
  ]
};
function apply(record,action){
 const allowed={analyze:['unreviewed'],flag:['analyzed'],approve:['analyzed','flagged'],reopen:['approved']};
 if(!allowed[action]?.includes(record.status))throw new Error(`Cannot ${action} a ${record.status} call`);
 if(action==='analyze'){
  const t=record.transcript.toLowerCase();const risky=t.includes('password')||t.includes('otp');
  const empathy=t.includes('understand')?25:0;const greeting=t.includes('thank you for calling')?25:0;const nextStep=t.includes('follow up')||t.includes('email')||t.includes('escalate')?25:0;const safety=risky?0:25;
  record.score=empathy+greeting+nextStep+safety;record.risk=risky?'Sensitive credential request':'No configured risk phrase detected';record.status='analyzed';record.evidence=`Rubric: greeting ${greeting}/25, empathy ${empathy}/25, next step ${nextStep}/25, safety ${safety}/25. ${record.risk}.`;
  record.note=`Rule-based QA score: ${record.score}/100; manual interpretation required.`;
 }
 if(action==='flag'){record.status='flagged';record.note='Flagged for human QA assessment.';}
 if(action==='approve'){if(record.risk==='Sensitive credential request')throw new Error('A credential request must be reviewed and remediated before approval');record.status='approved';record.note='Human reviewer approved this demo assessment.';}
 if(action==='reopen'){record.status='unreviewed';delete record.score;delete record.evidence;delete record.risk;record.note='Reopened for quality review.';}
 return record.note;
}
config.apply=apply;
