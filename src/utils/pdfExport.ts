import { useLanguage } from "@/contexts/LanguageContext";

export function generatePrintableContent(
  title: string,
  content: string,
  currency: string
): void {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow pop-ups to download PDF');
    return;
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${title} - Nisab.ai</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: 'Segoe UI', system-ui, sans-serif; 
          padding: 40px; 
          color: #1a1a1a;
          line-height: 1.6;
        }
        .header { 
          display: flex; 
          justify-content: space-between; 
          align-items: center; 
          margin-bottom: 32px;
          padding-bottom: 20px;
          border-bottom: 2px solid #10b981;
        }
        .logo { 
          font-size: 24px; 
          font-weight: bold; 
        }
        .logo span { color: #10b981; }
        .date { 
          color: #666; 
          font-size: 14px; 
        }
        .title { 
          font-size: 28px; 
          font-weight: bold; 
          margin-bottom: 24px;
          color: #1a1a1a;
        }
        .content { 
          margin-bottom: 32px;
        }
        .row { 
          display: flex; 
          justify-content: space-between; 
          padding: 12px 0;
          border-bottom: 1px solid #e5e5e5;
        }
        .row:last-child { border-bottom: none; }
        .label { color: #666; }
        .value { font-weight: 600; }
        .value.highlight { color: #10b981; font-size: 1.2em; }
        .section { 
          background: #f9fafb; 
          padding: 20px; 
          border-radius: 8px;
          margin-bottom: 20px;
        }
        .section-title {
          font-weight: 600;
          margin-bottom: 12px;
          color: #374151;
        }
        .disclaimer { 
          margin-top: 40px;
          padding: 16px;
          background: #fef3c7;
          border-radius: 8px;
          font-size: 12px;
          color: #92400e;
        }
        .footer { 
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid #e5e5e5;
          text-align: center;
          font-size: 12px;
          color: #666;
        }
        .privacy-badge {
          display: inline-block;
          background: #10b981;
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          margin-top: 8px;
        }
        @media print {
          body { padding: 20px; }
          .no-print { display: none; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="logo">Nisab<span>.ai</span></div>
        <div class="date">Generated: ${new Date().toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}</div>
      </div>
      
      <h1 class="title">${title}</h1>
      
      ${content}
      
      <div class="disclaimer">
        <strong>Disclaimer:</strong> This calculation is for educational and informational purposes only. 
        It should not be considered as a religious ruling (fatwa). Please consult with a qualified Islamic 
        scholar for specific questions about your financial obligations.
      </div>
      
      <div class="footer">
        <p>© ${new Date().getFullYear()} Nisab.ai - Islamic Finance Tools</p>
        <div class="privacy-badge">🔒 Local Privacy - No data stored on servers</div>
      </div>
    </body>
    </html>
  `;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
  
  // Wait for content to load then print
  printWindow.onload = () => {
    printWindow.print();
  };
}

export function formatPdfRow(label: string, value: string, isHighlight = false): string {
  return `<div class="row"><span class="label">${label}</span><span class="value${isHighlight ? ' highlight' : ''}">${value}</span></div>`;
}

export function formatPdfSection(title: string, rows: string): string {
  return `<div class="section"><div class="section-title">${title}</div>${rows}</div>`;
}
