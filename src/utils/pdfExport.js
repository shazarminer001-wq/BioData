import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Mobile-Safe PDF Exporter
 * Generates high-quality A4 PDFs that work on Web, Android APKs, and iOS.
 */
export async function exportToPDF(element, filename = 'biodata') {
  if (!element) throw new Error('No element provided');

  // Wait for fonts to be perfectly rendered
  await document.fonts.ready;
  await new Promise(resolve => setTimeout(resolve, 300));

  // Snapshot the element in ultra-high quality (Scale 3 for crisp text)
  const canvas = await html2canvas(element, {
    scale: 3, 
    useCORS: true,
    allowTaint: true,
    backgroundColor: '#ffffff',
    windowWidth: 793,
    windowHeight: 1122,
    onclone: (clonedDoc) => {
      // Critical Fix: Remove the CSS transform from the cloned document
      // otherwise html2canvas calculates a 0x0 bounding box and crashes jsPDF
      const wrapper = clonedDoc.querySelector('.preview-scale-wrapper');
      if (wrapper) wrapper.style.transform = 'none';
    }
  });

  const imgData = canvas.toDataURL('image/jpeg', 0.95);
  
  if (!imgData || imgData === 'data:,') {
    throw new Error('Canvas snapshot failed (empty image returned).');
  }
  
  // Create A4 PDF (210mm x 297mm)
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  // Add the crisp image to the PDF and save it
  pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
  pdf.save(filename);
}
