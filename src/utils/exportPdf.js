import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generatePDF = async (elementId, filename = 'report.pdf') => {
  const element = document.getElementById(elementId);
  
  if (!element) {
    const errorMsg = `Element with id "${elementId}" not found.`;
    console.error(errorMsg);
    throw new Error(errorMsg);
  }

  try {
    // Capture the HTML element as a canvas
    const canvas = await html2canvas(element, {
      scale: 2, // Increases the resolution of the screenshot
      useCORS: true, // Allows loading external images (like the map)
      backgroundColor: '#f8f9ff' // Matches your dashboard background
    });

    const imgData = canvas.toDataURL('image/png');
    
    // Calculate PDF dimensions (A4 paper size)
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    // Inject the image and download
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(filename);
    
  } catch (error) {
    console.error('Failed to generate PDF:', error);
    throw error;
  }
};