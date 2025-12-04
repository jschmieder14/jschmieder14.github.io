export function generateCvHtml(data) {
  const {
    professional,
    education,
    work,
    research,
    skills,
    leadership,
    volunteering,
    teaching,
    honors,
    memberships
  } = data;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    @page {
      margin: 0.5in;
      size: A4;
    }

    body {
      font-family: 'Calibri', 'Arial', sans-serif;
      font-size: 11px;
      line-height: 1.15;
      color: #333;
      max-width: 8.5in;
    }

    /* Header Section */
    .header {
      text-align: center;
      margin-bottom: 6px;
    }

    .header h1 {
      font-size: 18px;
      font-weight: bold;
      margin-bottom: 2px;
      color: #000;
    }

    .header .subtitle {
      font-size: 11px;
      font-style: italic;
      margin-bottom: 4px;
      color: #555;
    }

    .header-info {
      font-size: 10px;
      line-height: 1.3;
      color: #666;
    }

    .divider {
      border-bottom: 1px solid #000;
      margin: 4px 0;
    }

    /* Section Styling */
    .section {
      margin-bottom: 8px;
      page-break-inside: avoid;
    }

    .section-title {
      font-size: 12px;
      font-weight: bold;
      color: #000;
      text-transform: uppercase;
      border-bottom: 1px solid #000;
      padding-bottom: 2px;
      margin-bottom: 6px;
      letter-spacing: 0.5px;
    }

    /* Entry Styling */
    .entry {
      margin-bottom: 8px;
      page-break-inside: avoid;
    }

    .entry-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 2px;
    }

    .entry-title {
      font-weight: bold;
      font-size: 11px;
      color: #000;
      flex: 1;
    }

    .entry-date {
      font-size: 10px;
      color: #555;
      margin-left: 12px;
      white-space: nowrap;
    }

    .entry-subtitle {
      font-size: 10px;
      font-style: italic;
      color: #555;
      margin-bottom: 2px;
    }

    .entry-location {
      font-size: 10px;
      color: #666;
      margin-bottom: 3px;
    }

    .entry-description {
      font-size: 10px;
      line-height: 1.3;
      margin-bottom: 2px;
      color: #333;
    }

    /* List Styling */
    ul {
      margin-left: 18px;
      margin-bottom: 4px;
      list-style-type: disc;
    }

    li {
      font-size: 10px;
      line-height: 1.3;
      margin-bottom: 2px;
      color: #333;
    }

    /* Skills Section */
    .skill-category {
      margin-bottom: 6px;
    }

    .skill-category-title {
      font-weight: bold;
      font-size: 11px;
      margin-bottom: 2px;
      color: #000;
    }

    .skill-items {
      font-size: 10px;
      line-height: 1.3;
      color: #333;
    }

    /* Publication/Citation Styling */
    .publication {
      font-size: 10px;
      line-height: 1.4;
      margin-bottom: 6px;
      color: #333;
    }

    .publication em {
      font-style: italic;
    }

    .publication strong {
      font-weight: bold;
    }

    /* Two Column for Honors/Memberships */
    .two-column {
      display: flex;
      gap: 20px;
    }

    .column {
      flex: 1;
    }

    /* Page Break Utility */
    .page-break {
      page-break-before: always;
      margin-top: 0;
    }

    /* Contact Info Grid */
    .contact-info {
      text-align: center;
      margin-bottom: 2px;
    }

    .contact-line {
      font-size: 10px;
      line-height: 1.2;
    }
  </style>
</head>
<body>
  <!-- HEADER -->
  <div class="header">
    <h1>Jacob Schmieder</h1>
    <div class="subtitle">MD/Ph.D. Candidate</div>
    <div class="contact-info">
      <div class="contact-line">The University of Toledo • College of Medicine and Life Sciences</div>
      <div class="contact-line">3000 Arlington Ave. • Toledo, OH 43614</div>
      <div class="contact-line">(920) 450-3559 • jacob.schmieder@rockets.utoledo.edu</div>
    </div>
  </div>

  <div class="divider"></div>

  <!-- EDUCATION -->
  ${education && education.length > 0 ? `
  <div class="section">
    <div class="section-title">Education</div>
    ${education.map(edu => `
      <div class="entry">
        <div class="entry-header">
          <div class="entry-title">${edu.institution || ''}</div>
          <div class="entry-date">${edu.startDate || ''} - ${edu.endDate || ''}</div>
        </div>
        <div class="entry-subtitle">${edu.degree || ''}</div>
        ${edu.minor ? `<div class="entry-description"><strong>Minor:</strong> ${edu.minor}</div>` : ''}
        ${edu.gpa ? `<div class="entry-description"><strong>GPA:</strong> ${edu.gpa}</div>` : ''}
        ${edu.honors ? `<div class="entry-description"><strong>Honors:</strong> ${edu.honors}</div>` : ''}
        ${edu.additionalInfo ? `<div class="entry-description">${edu.additionalInfo}</div>` : ''}
      </div>
    `).join('')}
  </div>
  ` : ''}

  <!-- RESEARCH EXPERIENCE -->
  ${research && research.length > 0 ? `
  <div class="section">
    <div class="section-title">Research Experience</div>
    ${research.map(res => `
      <div class="entry">
        <div class="entry-header">
          <div class="entry-title">${res.institution || ''}, ${res.department || ''}</div>
        </div>
        <div class="entry-subtitle">${res.position || ''}</div>
        <div class="entry-date">${res.startDate || ''} - ${res.endDate || ''}</div>
        ${res.principalInvestigator ? `<div class="entry-location"><strong>P.I.:</strong> ${res.principalInvestigator}</div>` : ''}
        ${res.location ? `<div class="entry-location">${res.location}</div>` : ''}
        ${res.studyTitle ? `<div class="entry-description"><strong>Study:</strong> ${res.studyTitle}</div>` : ''}
        ${res.description ? `<div class="entry-description">${res.description}</div>` : ''}
        ${res.responsibilities && res.responsibilities.length ? `
          <ul>
            ${res.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    `).join('')}
  </div>
  ` : ''}

  <!-- WORK EXPERIENCE -->
  ${work && work.length > 0 ? `
  <div class="section">
    <div class="section-title">Work Experience</div>
    ${work.map(w => `
      <div class="entry">
        <div class="entry-header">
          <div class="entry-title">${w.employer || ''}</div>
          <div class="entry-date">${w.startDate || ''} - ${w.endDate || ''}</div>
        </div>
        <div class="entry-subtitle">${w.position || ''}</div>
        ${w.location ? `<div class="entry-location">${w.location}</div>` : ''}
        ${w.description ? `<div class="entry-description">${w.description}</div>` : ''}
        ${w.responsibilities && w.responsibilities.length ? `
          <ul>
            ${w.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    `).join('')}
  </div>
  ` : ''}

  <!-- TEACHING EXPERIENCE -->
  ${teaching && teaching.length > 0 ? `
  <div class="section">
    <div class="section-title">Teaching Experience</div>
    ${teaching.map(teach => `
      <div class="entry">
        <div class="entry-header">
          <div class="entry-title">${teach.courseNumber || ''}: ${teach.courseName || ''}</div>
          <div class="entry-date">${teach.term || ''}</div>
        </div>
        <div class="entry-subtitle">${teach.institution || ''}</div>
        <div class="entry-subtitle">${teach.role || ''}</div>
        ${teach.description ? `<div class="entry-description">${teach.description}</div>` : ''}
        ${teach.responsibilities && teach.responsibilities.length ? `
          <ul>
            ${teach.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    `).join('')}
  </div>
  ` : ''}

  <!-- LEADERSHIP EXPERIENCE -->
  ${leadership && leadership.length > 0 ? `
  <div class="section">
    <div class="section-title">Leadership Experience</div>
    ${leadership.map(lead => `
      <div class="entry">
        <div class="entry-header">
          <div class="entry-title">${lead.title || ''}</div>
          <div class="entry-date">${lead.startDate || ''} - ${lead.endDate || ''}</div>
        </div>
        <div class="entry-subtitle">${lead.organization || ''}</div>
        ${lead.location ? `<div class="entry-location">${lead.location}</div>` : ''}
        ${lead.description ? `<div class="entry-description">${lead.description}</div>` : ''}
        ${lead.responsibilities && lead.responsibilities.length ? `
          <ul>
            ${lead.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    `).join('')}
  </div>
  ` : ''}

  <!-- VOLUNTEERING -->
  ${volunteering && volunteering.length > 0 ? `
  <div class="section">
    <div class="section-title">Volunteer Experience</div>
    ${volunteering.map(vol => `
      <div class="entry">
        <div class="entry-header">
          <div class="entry-title">${vol.organization || ''}</div>
          <div class="entry-date">${vol.startDate || ''} - ${vol.endDate || ''}</div>
        </div>
        <div class="entry-subtitle">${vol.hours || ''}</div>
        ${vol.description ? `<div class="entry-description">${vol.description}</div>` : ''}
        ${vol.responsibilities && vol.responsibilities.length ? `
          <ul>
            ${vol.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    `).join('')}
  </div>
  ` : ''}

  <!-- SKILLS -->
  ${skills && skills.length > 0 ? `
  <div class="section">
    <div class="section-title">Skills</div>
    ${skills.map(skill => `
      <div class="skill-category">
        <div class="skill-category-title">${skill.category || ''}</div>
        <div class="skill-items">${skill.items || ''}</div>
      </div>
    `).join('')}
  </div>
  ` : ''}

  <!-- HONORS & MEMBERSHIPS (Side by Side if space) -->
  ${(honors && honors.length > 0) || (memberships && memberships.length > 0) ? `
  <div class="section">
    <div class="two-column">
      ${honors && honors.length > 0 ? `
      <div class="column">
        <div class="section-title">Honors</div>
        ${honors.map(honor => `
          <div class="entry-description">• ${honor.title || ''} ${honor.year ? `(${honor.year})` : ''}</div>
        `).join('')}
      </div>
      ` : ''}

      ${memberships && memberships.length > 0 ? `
      <div class="column">
        <div class="section-title">Memberships</div>
        ${memberships.map(member => `
          <div class="entry-description">• ${member.organization || ''} ${member.dateRange ? `(${member.dateRange})` : ''}</div>
        `).join('')}
      </div>
      ` : ''}
    </div>
  </div>
  ` : ''}

</body>
</html>
  `;
}
