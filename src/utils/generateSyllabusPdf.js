import { courses } from "../data/coursesData.js";

const academyBlue = [29, 78, 216];
const ink = [15, 23, 42];
const muted = [100, 116, 139];
const line = [226, 232, 240];
const pageBottom = 276;

export async function generateSyllabusPdf(course) {
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 20;

  const drawPageHeader = () => {
    pdf.setFillColor(...academyBlue);
    pdf.rect(0, 0, pageWidth, 3, "F");
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8);
    pdf.setTextColor(...academyBlue);
    pdf.text("WEBENGINECREATION", margin, 12);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(...muted);
    pdf.text("COURSE SYLLABUS", pageWidth - margin, 12, { align: "right" });
    y = 20;
  };

  const addPage = () => {
    pdf.addPage();
    drawPageHeader();
  };

  const ensureSpace = (height) => {
    if (y + height > pageBottom) addPage();
  };

  const writeText = (
    text,
    {
      x = margin,
      maxWidth = contentWidth,
      fontSize = 9,
      color = ink,
      bold = false,
      bullet = false,
      lineHeight = fontSize * 0.3528 * 1.4,
      after = 0,
    } = {},
  ) => {
    pdf.setFont("helvetica", bold ? "bold" : "normal");
    pdf.setFontSize(fontSize);
    pdf.setTextColor(...color);
    const textX = x + (bullet ? 4.5 : 0);
    const lines = pdf.splitTextToSize(String(text), maxWidth - (bullet ? 4.5 : 0));

    lines.forEach((textLine, index) => {
      ensureSpace(lineHeight);
      if (bullet && index === 0) {
        pdf.setFillColor(...academyBlue);
        pdf.circle(x + 1.1, y - 1, 0.65, "F");
      }
      pdf.text(textLine, textX, y);
      y += lineHeight;
    });
    y += after;
  };

  const sectionHeading = (title) => {
    ensureSpace(14);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);
    pdf.setTextColor(...academyBlue);
    pdf.text(title, margin, y);
    y += 7;
  };

  const drawSummaryHeader = () => {
    const columns = [
      { title: "Module #", width: 15 },
      { title: "Title", width: 78 },
      { title: "Hours / Days & Weeks Pacing", width: 55 },
      { title: "Status", width: 30 },
    ];
    const headerHeight = 9;
    ensureSpace(headerHeight);
    pdf.setFillColor(...academyBlue);
    pdf.rect(margin, y, contentWidth, headerHeight, "F");
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(7.5);
    pdf.setTextColor(255, 255, 255);
    let x = margin;
    columns.forEach((column) => {
      pdf.text(column.title, x + 2, y + 5.8);
      x += column.width;
    });
    y += headerHeight;
    return columns;
  };

  const writeSummaryTable = (modules) => {
    const columns = drawSummaryHeader();
    const lineHeight = 3.8;

    modules.forEach((module, index) => {
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(7.5);
      const values = [
        module.number,
        module.title,
        [module.duration, module.pacing].filter(Boolean).join(" | "),
        module.status || "",
      ];
      const wrapped = values.map((value, columnIndex) =>
        pdf.splitTextToSize(String(value), columns[columnIndex].width - 4),
      );
      const rowHeight = Math.max(8, ...wrapped.map((lines) => lines.length * lineHeight + 3));
      if (y + rowHeight > pageBottom) {
        addPage();
        drawSummaryHeader();
      }

      pdf.setFillColor(...(index % 2 === 0 ? [248, 250, 252] : [255, 255, 255]));
      pdf.setDrawColor(...line);
      pdf.rect(margin, y, contentWidth, rowHeight, "FD");
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(7.5);
      let x = margin;
      wrapped.forEach((lines, columnIndex) => {
        pdf.setTextColor(...(columnIndex === 0 ? academyBlue : ink));
        pdf.text(lines, x + 2, y + 4.8);
        x += columns[columnIndex].width;
      });
      y += rowHeight;
    });
    y += 5;
  };

  const addCourse = (item) => {
    ensureSpace(30);
    writeText(item.name, { fontSize: 17, color: ink, bold: true, lineHeight: 7.5, after: 2 });
    writeText(item.subtitle, { fontSize: 9, color: muted, lineHeight: 4.4, after: 2 });
    writeText(item.duration, { fontSize: 9, color: academyBlue, bold: true, after: 4 });

    sectionHeading("Program highlight points");
    item.highlights.forEach((highlight) =>
      writeText(highlight, { fontSize: 8.7, bullet: true, lineHeight: 4, after: 1 }),
    );

    sectionHeading("Module overview");
    writeSummaryTable(item.modules);

    sectionHeading("Module-by-module syllabus outline");
    item.modules.forEach((module) => {
      ensureSpace(18);
      writeText(`Module ${module.number}: ${module.title}`, {
        fontSize: 10,
        color: ink,
        bold: true,
        lineHeight: 4.8,
        after: 1,
      });
      writeText(
        [module.duration, module.pacing, module.status].filter(Boolean).join(" | "),
        { fontSize: 8, color: muted, after: 2 },
      );
      module.points.forEach((point) =>
        writeText(point, { fontSize: 8.4, color: ink, bullet: true, lineHeight: 3.8, after: 1 }),
      );
      module.projects?.forEach((project) =>
        writeText(project, {
          x: margin + 3,
          maxWidth: contentWidth - 3,
          fontSize: 8.4,
          color: academyBlue,
          bullet: true,
          lineHeight: 3.8,
          after: 1,
        }),
      );
      y += 3;
    });
  };

  drawPageHeader();
  if (course) {
    addCourse(course);
  } else {
    writeText("Complete Academy Brochure", {
      fontSize: 20,
      color: ink,
      bold: true,
      lineHeight: 8,
      after: 7,
    });
    courses.forEach((item, index) => {
      if (index > 0) {
        addPage();
      }
      addCourse(item);
    });
  }

  const pageCount = pdf.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    pdf.setPage(page);
    pdf.setDrawColor(...line);
    pdf.line(margin, 284, pageWidth - margin, 284);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.setTextColor(...muted);
    pdf.text("WebEngineCreation", margin, 290);
    pdf.text(`${page} / ${pageCount}`, pageWidth - margin, 290, { align: "right" });
  }

  const fileName = course
    ? `webenginecreation-${course.id}-brochure.pdf`
    : "webenginecreation-academy-complete-brochure.pdf";
  pdf.save(fileName);
}
