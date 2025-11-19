import { DocumentTemplate } from './types';

// Declare the global html2pdf variable loaded via script tag
declare var html2pdf: any;

export const downloadHtmlAsDoc = (htmlContent: string, filename: string) => {
  const preHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset='utf-8'>
      <title>${filename}</title>
      <style>
        body { font-family: 'Times New Roman', serif; font-size: 12pt; }
        table { border-collapse: collapse; width: 100%; }
        td, th { border: 1px solid #000; padding: 8px; }
      </style>
    </head>
    <body>
  `;
  const postHtml = "</body></html>";
  const fullHtml = preHtml + htmlContent + postHtml;

  const blob = new Blob(['\ufeff', fullHtml], {
      type: 'application/msword'
  });
  
  const url = URL.createObjectURL(blob);
  const downloadLink = document.createElement("a");
  document.body.appendChild(downloadLink);
  
  const finalFilename = `${filename.replace(/[^a-z0-9]/gi, '_')}.doc`;
  
  downloadLink.href = url;
  downloadLink.download = finalFilename;
  downloadLink.click();
  
  document.body.removeChild(downloadLink);
  URL.revokeObjectURL(url);
};

export const downloadPdf = (htmlContent: string, filename: string) => {
  if (typeof html2pdf === 'undefined') {
    alert('PDF Generation library is still loading. Please try again in a few seconds.');
    return;
  }

  // Create a container that exactly mimics the A4 page visual for the PDF renderer
  const element = document.createElement('div');
  element.innerHTML = htmlContent;
  
  // Apply explicit styles to ensure it renders correctly in the hidden canvas
  element.style.width = '210mm'; 
  element.style.padding = '20mm';
  element.style.backgroundColor = 'white';
  element.style.color = 'black';
  // Use system font stack or specific font to ensure text renders
  element.style.fontFamily = "'Times New Roman', serif";
  element.style.lineHeight = "1.5";
  
  // Position off-screen but renderable
  element.style.position = 'fixed';
  element.style.top = '0';
  element.style.left = '-9999px';
  element.style.zIndex = '-1';
  
  document.body.appendChild(element);

  const opt = {
    margin: 0, // We handle margin via padding in the element
    filename: `${filename}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  // Use the Promise-based API
  html2pdf().set(opt).from(element).save().then(() => {
    document.body.removeChild(element);
  }).catch((err: any) => {
    console.error('PDF generation error:', err);
    document.body.removeChild(element);
    alert('Failed to generate PDF. Please try printing instead.');
  });
};

export const printHtml = (htmlContent: string) => {
  // Use window.open approach which is more reliable than iframe for print dialogs
  const printWindow = window.open('', '_blank', 'width=800,height=600');
  if (!printWindow) {
    alert("Pop-up blocked! Please allow pop-ups for this site to print documents.");
    return;
  }

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Print Document</title>
        <style>
          @page { size: A4; margin: 0; }
          body { margin: 0; padding: 0; background: #fff; font-family: sans-serif; }
          .a4-page {
            width: 210mm;
            min-height: 297mm;
            padding: 20mm;
            margin: 0 auto;
            background: white;
            box-sizing: border-box;
          }
          @media print {
            body { -webkit-print-color-adjust: exact; }
            .no-print { display: none; }
          }
          /* Basic Resets */
          * { box-sizing: border-box; }
          img { max-width: 100%; }
          table { width: 100%; border-collapse: collapse; }
        </style>
      </head>
      <body>
        <div class="a4-page">
          ${htmlContent}
        </div>
        <script>
          window.onload = function() {
             // Small delay to ensure rendering
             setTimeout(function() {
                window.focus();
                window.print();
                // Note: We cannot reliably close the window automatically after print 
                // across all browsers, so we leave it open or user closes it.
             }, 500);
          };
        </script>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close(); 
};

export const fillTemplate = (template: DocumentTemplate, data: Record<string, string>): string => {
    let html = template.content;
    template.variables.forEach(v => {
      // If data is missing, keep a placeholder text like [Label]
      const value = data[v.key] || `[${v.label}]`;
      const regex = new RegExp(`\\$\\{${v.key}\\}`, 'g'); 
      html = html.replace(regex, value);
    });
    return html;
};