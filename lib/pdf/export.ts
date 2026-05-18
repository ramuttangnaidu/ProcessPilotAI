import type { SOPContent } from '@/types';

export async function exportSOPToPDF(sop: SOPContent): Promise<void> {
  // Dynamic import to avoid SSR issues
  const jsPDF = (await import('jspdf')).default;

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const colors = {
    primary: [249, 115, 22] as [number, number, number],    // orange-500
    secondary: [245, 158, 11] as [number, number, number],  // amber-500
    text: [28, 25, 23] as [number, number, number],         // stone-900
    subtext: [120, 113, 108] as [number, number, number],   // stone-500
    lightBg: [255, 247, 237] as [number, number, number],   // orange-50
    border: [254, 215, 170] as [number, number, number],    // orange-200
  };

  const checkNewPage = (height: number) => {
    if (y + height > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const addTitle = (text: string, size = 22, color = colors.text) => {
    checkNewPage(14);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    doc.setFont('helvetica', 'bold');
    doc.text(text, margin, y);
    y += size * 0.5;
  };

  const addText = (text: string, size = 10, color = colors.text) => {
    const lines = doc.splitTextToSize(text, contentWidth);
    checkNewPage(lines.length * size * 0.5 + 4);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    doc.setFont('helvetica', 'normal');
    doc.text(lines, margin, y);
    y += lines.length * size * 0.5 + 2;
  };

  const addSectionHeader = (text: string) => {
    checkNewPage(16);
    y += 6;
    doc.setFillColor(...colors.primary);
    doc.roundedRect(margin, y - 4, contentWidth, 12, 2, 2, 'F');
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text(text.toUpperCase(), margin + 4, y + 4);
    y += 14;
  };

  const addDivider = () => {
    checkNewPage(6);
    y += 3;
    doc.setDrawColor(...colors.border);
    doc.line(margin, y, pageWidth - margin, y);
    y += 4;
  };

  // === HEADER ===
  // Purple header bar
  doc.setFillColor(...colors.primary);
  doc.rect(0, 0, pageWidth, 40, 'F');

  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('STANDARD OPERATING PROCEDURE', margin, 18);

  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(200, 185, 255);
  doc.text(`Version ${sop.version} · Effective: ${sop.effectiveDate} · Review: ${sop.reviewDate}`, margin, 30);

  y = 52;

  // === TITLE ===
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...colors.primary);
  const titleLines = doc.splitTextToSize(sop.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 12;

  addDivider();

  // === OBJECTIVE ===
  addSectionHeader('Objective');
  addText(sop.objective, 10, colors.text);

  // === SCOPE ===
  addSectionHeader('Scope');
  addText(sop.scope, 10, colors.text);

  // === DEPARTMENTS ===
  addSectionHeader('Departments Involved');
  const deptText = sop.departments?.join(' · ');
  addText(deptText, 10, colors.subtext);

  // === STEPS ===
  addSectionHeader('Step-by-Step Procedures');
  sop.steps?.forEach((step) => {
    checkNewPage(30);
    y += 4;

    // Step number box
    doc.setFillColor(...colors.lightBg);
    doc.roundedRect(margin, y - 3, contentWidth, 8, 1, 1, 'F');
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...colors.primary);
    doc.text(`STEP ${step.stepNumber}: ${step.title}`, margin + 3, y + 3);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...colors.subtext);
    doc.text(`Responsible: ${step.responsible} · Duration: ${step.duration}`, pageWidth - margin - 80, y + 3);
    y += 12;

    addText(step.description, 9.5, colors.text);

    if (step.notes) {
      checkNewPage(12);
      doc.setFontSize(9);
      doc.setTextColor(...colors.subtext);
      doc.setFont('helvetica', 'italic');
      doc.text(`Note: ${step.notes}`, margin + 2, y);
      y += 8;
    }
  });

  // === ROLES ===
  addSectionHeader('Roles & Responsibilities');
  sop.roles?.forEach((role) => {
    checkNewPage(25);
    y += 3;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...colors.secondary);
    doc.text(`${role.title} — ${role.department}`, margin, y);
    y += 6;

    role.responsibilities?.forEach((resp) => {
      checkNewPage(6);
      doc.setFontSize(9.5);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...colors.text);
      const lines = doc.splitTextToSize(`• ${resp}`, contentWidth - 4);
      doc.text(lines, margin + 4, y);
      y += lines.length * 5 + 1;
    });
    y += 3;
  });

  // === CHECKLIST ===
  addSectionHeader('Checklist');
  sop.checklist?.forEach((item) => {
    checkNewPage(8);
    doc.setFontSize(9.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...colors.text);
    doc.rect(margin, y - 3.5, 4, 4);
    const lines = doc.splitTextToSize(`${item.item} [${item.responsible} — ${item.priority.toUpperCase()}]`, contentWidth - 8);
    doc.text(lines, margin + 7, y);
    y += lines.length * 5 + 2;
  });

  // === APPROVAL WORKFLOW ===
  addSectionHeader('Approval Workflow');
  sop.approvalWorkflow?.forEach((node, index) => {
    checkNewPage(15);
    y += 2;
    doc.setFillColor(...colors.lightBg);
    doc.roundedRect(margin, y - 2, contentWidth, 12, 1, 1, 'F');
    doc.setFontSize(9.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...colors.primary);
    doc.text(`${index + 1}. ${node.stage}`, margin + 3, y + 5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...colors.subtext);
    doc.text(`${node.approver} (${node.role}) — ${node.action} — ${node.timeLimit}`, margin + 60, y + 5);
    y += 16;
  });

  // === RISKS ===
  addSectionHeader('Risks & Compliance');
  sop.risks?.forEach((risk) => {
    checkNewPage(14);
    y += 3;
    doc.setFontSize(9.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(239, 68, 68);
    doc.text(`[${risk.severity.toUpperCase()}] `, margin, y);
    doc.setTextColor(...colors.text);
    const riskLines = doc.splitTextToSize(risk.description, contentWidth - 20);
    doc.text(riskLines, margin + 20, y);
    y += riskLines.length * 5 + 2;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...colors.subtext);
    const mitLines = doc.splitTextToSize(`Mitigation: ${risk.mitigation}`, contentWidth - 4);
    doc.text(mitLines, margin + 4, y);
    y += mitLines.length * 5 + 3;
  });

  // === KPIS ===
  addSectionHeader('KPIs & Metrics');
  sop.kpis?.forEach((kpi) => {
    checkNewPage(10);
    doc.setFontSize(9.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...colors.secondary);
    doc.text(`${kpi.metric}:`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...colors.text);
    doc.text(` ${kpi.target} (${kpi.frequency}) — Owner: ${kpi.owner}`, margin + 40, y);
    y += 7;
  });

  // === COMPLIANCE NOTES ===
  if (sop.complianceNotes?.length) {
    addSectionHeader('Compliance Notes');
    sop.complianceNotes.forEach(note => {
      addText(`• ${note}`, 9.5, colors.subtext);
    });
  }

  // === FOOTER on last page ===
  const finalPage = doc.getNumberOfPages();
  for (let i = 1; i <= finalPage; i++) {
    doc.setPage(i);
    doc.setFillColor(...colors.primary);
    doc.rect(0, pageHeight - 12, pageWidth, 12, 'F');
    doc.setFontSize(8);
    doc.setTextColor(255, 240, 220);
    doc.setFont('helvetica', 'normal');
    doc.text('Generated by ProcessPilot AI · processpilot.ai', margin, pageHeight - 4);
    doc.text(`Page ${i} of ${finalPage}`, pageWidth - margin - 20, pageHeight - 4);
  }

  // Save
  const filename = sop.title.replace(/[^a-z0-9]/gi, '_').toLowerCase() + '_sop.pdf';
  doc.save(filename);
}
