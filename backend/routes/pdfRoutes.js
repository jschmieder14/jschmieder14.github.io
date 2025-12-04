import express from 'express';
import puppeteer from 'puppeteer';
import { getAllCvData } from '../services/pdfGenerator.js';
import { generateCvHtml } from '../templates/pdfTemplate.js';

const router = express.Router();

router.get('/export-pdf', async (req, res) => {
    let browser;
    try {
    // Fetch all CV data from MongoDB
    const cvData = await getAllCvData();
    
    // Generate HTML from template
    const htmlContent = generateCvHtml(cvData);
    
    // Launch Puppeteer and generate PDF
    browser = await puppeteer.launch({ 
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox'] 
    })
    
    const page = await browser.newPage();
    
    // Set viewport for better rendering
    await page.setViewport({ width: 1200, height: 800 });
    
    // Set content and wait for full page load
    await page.setContent(htmlContent, { 
      waitUntil: ['networkidle2', 'domcontentloaded']  // ← KEY FIX
    });
    
    // Wait for fonts and rendering to complete
    await page.evaluateHandle('document.fonts.ready');
    
    // Small delay to ensure everything is rendered
    await new Promise(r => setTimeout(r, 1000));

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '0.5in',
        right: '0.5in',
        bottom: '0.5in',
        left: '0.5in'
      }
    });
    
    await browser.close();
    
    // Send PDF to client
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Jacob_Schmieder_CV.pdf"',
      'Content-Length': pdf.length
    });
    
    res.send(pdf);
    console.log('PDF generated successfully');

  } catch (error) {
    console.error('PDF Generation Error:', error);
    res.status(500).json({ 
      error: 'PDF generation failed',
      details: error.message 
    });
  }
});

export default router;