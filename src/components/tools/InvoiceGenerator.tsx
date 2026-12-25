"use client";

import { InvoiceProvider, useInvoice } from './invoice/InvoiceContext';
import { InvoiceEditor } from './invoice/InvoiceEditor';
import { InvoicePreview } from './invoice/InvoicePreview';
import { Button } from '@/components/ui/button';
import { Download, Loader2, ZoomIn, ZoomOut, Maximize2, Minimize2, Image as ImageIcon, Mail, MessageCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

function InvoiceBuilderApp() {
  const { data, subtotal, taxAmount, discountAmount, total } = useInvoice();
  const containerRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  
  const [fitWidthScale, setFitWidthScale] = useState(1);
  const [fitPageScale, setFitPageScale] = useState(0.5);
  const [currentScale, setCurrentScale] = useState(1);
  const [viewMode, setViewMode] = useState<'fit-width' | 'fit-page' | 'custom'>('fit-width');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const [isSharingWhatsApp, setIsSharingWhatsApp] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const containerWidth = entry.contentRect.width;
        const containerHeight = entry.contentRect.height;
        
        const newFitWidth = Math.max(0.2, (containerWidth - 40) / 816);
        const newFitPage = Math.max(0.2, (containerHeight - 40) / 1056);
        
        setFitWidthScale(newFitWidth);
        setFitPageScale(newFitPage);
        
        if (viewMode === 'fit-width') setCurrentScale(newFitWidth);
        else if (viewMode === 'fit-page') setCurrentScale(newFitPage);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [viewMode]);

  const handleZoomIn = () => {
    setViewMode('custom');
    setCurrentScale(prev => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setViewMode('custom');
    setCurrentScale(prev => Math.max(prev - 0.2, 0.3));
  };

  const handleFitWidth = () => {
    setViewMode('fit-width');
    setCurrentScale(fitWidthScale);
  };

  const handleFitPage = () => {
    setViewMode('fit-page');
    setCurrentScale(fitPageScale);
  };

  const handleDownloadPDF = async () => {
    setIsGeneratingPdf(true);
    try {
      const [{ pdf }, { InvoiceDocument }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('./invoice/InvoicePDF'),
      ]);
      const blob = await pdf(
        <InvoiceDocument
          data={data}
          subtotal={subtotal}
          taxAmount={taxAmount}
          discountAmount={discountAmount}
          total={total}
        />
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Invoice-${data.invoiceNumber || 'draft'}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error(err);
      alert('Failed to generate PDF.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const exportPNG = async () => {
    if (!previewRef.current) return;
    setIsExportingPng(true);
    try {
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = imgData;
      link.download = `Invoice-${data.invoiceNumber || 'draft'}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error(err);
      alert('Failed to export PNG.');
    } finally {
      setIsExportingPng(false);
    }
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(`Invoice ${data.invoiceNumber} from ${data.companyName}`);
    const body = encodeURIComponent(`Hi ${data.clientName},\n\nPlease find the attached invoice ${data.invoiceNumber} for ${data.currency}${total.toLocaleString(undefined, {minimumFractionDigits:2})}.\n\nDue Date: ${data.dueDate || 'Upon receipt'}\n\nThank you for your business!\n\nBest regards,\n${data.companyName}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const handleWhatsApp = async () => {
    setIsSharingWhatsApp(true);
    const text = `Hi ${data.clientName},\n\nHere is the summary for Invoice ${data.invoiceNumber} for *${data.currency}${(total || 0).toLocaleString(undefined, {minimumFractionDigits:2})}*.\n\nDue Date: ${data.dueDate || 'Upon receipt'}\n\nThank you for your business!\n\nBest regards,\n${data.companyName}`;
    
    try {
      if (typeof navigator !== 'undefined' && navigator.canShare) {
        const { pdf } = await import('@react-pdf/renderer');
        const { InvoiceDocument } = await import('./invoice/InvoicePDF');
        
        const blob = await pdf(<InvoiceDocument data={data} subtotal={subtotal} taxAmount={taxAmount} discountAmount={discountAmount} total={total} />).toBlob();
        const file = new File([blob], `Invoice-${data.invoiceNumber || 'draft'}.pdf`, { type: 'application/pdf' });
        
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: `Invoice ${data.invoiceNumber}`,
            text: text,
          });
          setIsSharingWhatsApp(false);
          return;
        }
      }
    } catch (err) {
      console.error('Error sharing PDF natively:', err);
    }
    
    // Fallback to text link
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/?text=${encodedText}`, '_blank');
    setIsSharingWhatsApp(false);
  };

  return (
    <div className="flex flex-col xl:grid xl:grid-cols-2 gap-8 relative">
      <div className="order-1 lg:order-1 space-y-6 print:hidden">
        <InvoiceEditor />
      </div>

      <div className="order-2 lg:order-2 xl:sticky xl:top-24 h-max space-y-4 z-10 min-w-0">
        
        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 bg-surface p-4 border border-border-section rounded-xl print:hidden">
          <Button type="button" className="w-full h-10 bg-accent hover:bg-accent/90 text-white whitespace-nowrap" onClick={handleDownloadPDF} disabled={isGeneratingPdf} aria-label="Download invoice as PDF">
            {isGeneratingPdf ? <Loader2 size={16} className="animate-spin mr-2" /> : <Download size={16} className="mr-2" />} {isGeneratingPdf ? 'Generating...' : 'Download PDF'}
          </Button>
          <Button type="button" variant="outline" className="w-full h-10 border-border-strong bg-base" onClick={exportPNG} disabled={isExportingPng} aria-label="Download invoice as PNG image">
            {isExportingPng ? <Loader2 size={16} className="animate-spin mr-2" /> : <ImageIcon size={16} className="mr-2" />} PNG
          </Button>
          <Button type="button" variant="outline" className="w-full h-10 border-border-strong bg-base" onClick={handleEmail} aria-label="Share invoice via email">
            <Mail size={16} className="mr-2" /> Email
          </Button>
          <Button type="button" variant="outline" className="w-full h-10 border-border-strong bg-base hover:bg-[#25D366] hover:text-white transition-colors" onClick={handleWhatsApp} disabled={isSharingWhatsApp} aria-label="Share invoice via WhatsApp">
            {isSharingWhatsApp ? <Loader2 size={16} className="animate-spin mr-2" /> : <MessageCircle size={16} className="mr-2" />} WhatsApp
          </Button>
        </div>
        
        <div className="border border-border-section rounded-xl overflow-hidden shadow-xl bg-gray-200 flex flex-col min-h-[420px] h-[75vh] xl:h-[calc(100vh-14rem)] print:border-0 print:rounded-none print:shadow-none print:bg-white print:h-auto print:min-h-0 print:overflow-visible">
           {/* Toolbar */}
           <div className="bg-surface border-b border-border-section p-2 flex flex-wrap items-center justify-between gap-2 shrink-0 print:hidden">
              <span className="text-xs font-medium text-text-muted ml-1">Zoom: {Math.round(currentScale * 100)}%</span>
              <div className="flex flex-wrap items-center gap-1">
                <Button type="button" size="sm" variant={viewMode === 'fit-page' ? 'default' : 'ghost'} onClick={handleFitPage} className="h-8 px-2" title="Fit Page" aria-label="Fit invoice to page" aria-pressed={viewMode === 'fit-page'}><Minimize2 size={14} className="mr-1" /> Fit Page</Button>
                <Button type="button" size="sm" variant={viewMode === 'fit-width' ? 'default' : 'ghost'} onClick={handleFitWidth} className="h-8 px-2" title="Fit Width" aria-label="Fit invoice to width" aria-pressed={viewMode === 'fit-width'}><Maximize2 size={14} className="mr-1" /> Fit Width</Button>
                <div className="w-px h-4 bg-border-section mx-1"></div>
                <Button type="button" size="icon" variant="ghost" onClick={handleZoomOut} className="h-8 w-8" title="Zoom Out" aria-label="Zoom out"><ZoomOut size={16} /></Button>
                <Button type="button" size="icon" variant="ghost" onClick={handleZoomIn} className="h-8 w-8" title="Zoom In" aria-label="Zoom in"><ZoomIn size={16} /></Button>
              </div>
           </div>

           {/* Preview Area */}
           <div ref={containerRef} className="w-full h-full relative bg-gray-300 overflow-auto flex justify-center py-6 print:p-0 print:bg-white print:overflow-visible print:block print:h-auto">
             <div 
               className="relative origin-top mx-auto print:!w-full print:!h-auto print:!m-0 print:!transform-none" 
               style={{ 
                 width: '816px', 
                 height: '1056px',
                 transform: `scale(${currentScale})`,
                 transformOrigin: 'top center',
                 marginBottom: `${1056 * (currentScale - 1)}px`
               }}
             >
                <div id="invoice-print-root" ref={previewRef} className="w-full h-full bg-white shadow-md absolute top-0 left-0 print:static print:h-auto print:shadow-none">
                  <InvoicePreview />
                </div>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
}

export default function InvoiceGenerator() {
  return (
    <InvoiceProvider>
      <InvoiceBuilderApp />
    </InvoiceProvider>
  );
}
