import React from 'react';

export default function ExportPDF() {
  const handleExport = async () => {
    try {
      const response = await fetch('/api/cv/export-pdf', {
        method: 'GET',
      });
      
      if (!response.ok) throw new Error('Failed to generate PDF');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'YourName_CV_2025.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert('PDF export failed. Please try again.');
    }
  };

  return (
    <button 
      onClick={handleExport}
      className="pdf-export-btn"
      style={{
        padding: '12px 24px',
        background: '#2563eb',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '500'
      }}
    >
      📄 Download CV PDF
    </button>
  );
}
