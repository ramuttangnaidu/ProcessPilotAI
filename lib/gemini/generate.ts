import { GoogleGenerativeAI } from '@google/generative-ai';
import { SOPContent } from '@/types';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// Compact but complete system prompt — saves ~300 tokens vs previous version
const SOP_SYSTEM_PROMPT = `You are an expert SOP writer. Given a process description, return ONLY a valid JSON object (no markdown, no explanation) with this exact structure:

{
  "title": "Professional SOP title",
  "objective": "2-3 sentence objective",
  "scope": "What this SOP covers and who it applies to",
  "departments": ["dept1", "dept2"],
  "steps": [
    {
      "id": "step-1",
      "stepNumber": 1,
      "title": "Step title",
      "description": "Detailed description",
      "responsible": "Role name",
      "duration": "30 minutes",
      "inputs": ["input1"],
      "outputs": ["output1"],
      "tools": ["tool1"],
      "notes": "Optional notes"
    }
  ],
  "roles": [
    {
      "id": "role-1",
      "title": "Role title",
      "department": "Department",
      "responsibilities": ["responsibility1"],
      "authority": "Decision-making authority",
      "reportTo": "Manager role"
    }
  ],
  "checklist": [
    { "id": "check-1", "item": "Action item", "responsible": "Role", "priority": "high" }
  ],
  "approvalWorkflow": [
    {
      "id": "approval-1",
      "stage": "Stage name",
      "approver": "Approver title",
      "role": "Role",
      "action": "approve",
      "timeLimit": "24 hours",
      "conditions": "Any conditions"
    }
  ],
  "risks": [
    { "id": "risk-1", "description": "Risk description", "severity": "medium", "mitigation": "How to mitigate", "owner": "Role" }
  ],
  "kpis": [
    { "id": "kpi-1", "metric": "KPI name", "target": "Target value", "frequency": "Monthly", "owner": "Role" }
  ],
  "complianceNotes": ["Note1"],
  "version": "1.0",
  "effectiveDate": "${new Date().toISOString().split('T')[0]}",
  "reviewDate": "${new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}"
}

Generate 5-7 steps, 3-4 roles, 8-10 checklist items, 2-3 approval stages, 3-4 risks, 3-5 KPIs.`;

/** Validate and fill defaults for missing/null SOP fields */
function sanitizeSOP(raw: Partial<SOPContent>): SOPContent {
  const today = new Date().toISOString().split('T')[0];
  const nextYear = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return {
    title:            raw.title            || 'Standard Operating Procedure',
    objective:        raw.objective        || 'To establish a clear, repeatable process.',
    scope:            raw.scope            || 'Applicable to all relevant staff.',
    departments:      Array.isArray(raw.departments)      ? raw.departments      : ['Operations'],
    steps:            Array.isArray(raw.steps)            ? raw.steps            : [],
    roles:            Array.isArray(raw.roles)            ? raw.roles            : [],
    checklist:        Array.isArray(raw.checklist)        ? raw.checklist        : [],
    approvalWorkflow: Array.isArray(raw.approvalWorkflow) ? raw.approvalWorkflow : [],
    risks:            Array.isArray(raw.risks)            ? raw.risks            : [],
    kpis:             Array.isArray(raw.kpis)             ? raw.kpis             : [],
    complianceNotes:  Array.isArray(raw.complianceNotes)  ? raw.complianceNotes  : [],
    version:          raw.version          || '1.0',
    effectiveDate:    raw.effectiveDate    || today,
    reviewDate:       raw.reviewDate       || nextYear,
  };
}

/** Try to parse JSON strictly, then with regex fallback */
function parseSOPJson(text: string): SOPContent {
  const cleaned = text
    .replace(/```json\n?/g, '')
    .replace(/```\n?/g, '')
    .trim();

  try {
    return sanitizeSOP(JSON.parse(cleaned));
  } catch {
    // Regex fallback for partial/wrapped responses
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return sanitizeSOP(JSON.parse(match[0]));
      } catch {
        // Fall through
      }
    }
    throw new Error('AI response was not valid JSON. Please try again.');
  }
}

export async function generateSOP(description: string, industry?: string): Promise<SOPContent> {
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash',
    generationConfig: {
      temperature: 0.4,      // Lower = more deterministic, less token waste
      topP: 0.85,
      maxOutputTokens: 4096, // Down from 16384 — SOPs fit well within 4096
    },
  });

  const userPrompt = [
    industry ? `Industry: ${industry}` : '',
    `Process: ${description}`,
    'Return ONLY the JSON object, no other text.',
  ].filter(Boolean).join('\n');

  const result = await model.generateContent([
    { text: SOP_SYSTEM_PROMPT },
    { text: userPrompt },
  ]);

  return parseSOPJson(result.response.text());
}

// Stream variant (kept for future use, same optimizations applied)
export async function generateSOPStream(
  description: string,
  industry?: string,
  onChunk?: (chunk: string) => void
): Promise<SOPContent> {
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash',
    generationConfig: {
      temperature: 0.4,
      topP: 0.85,
      maxOutputTokens: 4096,
    },
  });

  const userPrompt = [
    industry ? `Industry: ${industry}` : '',
    `Process: ${description}`,
    'Return ONLY the JSON object, no other text.',
  ].filter(Boolean).join('\n');

  const result = await model.generateContentStream([
    { text: SOP_SYSTEM_PROMPT },
    { text: userPrompt },
  ]);

  let fullText = '';
  for await (const chunk of result.stream) {
    const chunkText = chunk.text();
    fullText += chunkText;
    if (onChunk) onChunk(chunkText);
  }

  return parseSOPJson(fullText);
}
