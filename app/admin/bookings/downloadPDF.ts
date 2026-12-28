import type { jsPDF } from 'jspdf'

/** Renders an on-screen A4 element into a (multi-page) PDF document. */
export async function renderPDF(element: HTMLElement): Promise<jsPDF> {
    const html2canvas = (await import('html2canvas')).default
    const { jsPDF: JsPDF } = await import('jspdf')

    const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight,
    })

    const imgData = canvas.toDataURL('image/jpeg', 0.92)
    const pdf = new JsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true })

    const pageW = pdf.internal.pageSize.getWidth()   // 210
    const pageH = pdf.internal.pageSize.getHeight()  // 297
    const imgH = (canvas.height * pageW) / canvas.width

    let remaining = imgH
    let offset = 0

    pdf.addImage(imgData, 'JPEG', 0, offset, pageW, imgH)
    remaining -= pageH

    // Ignore a sliver of overflow (rounding) so we don't add a blank page.
    while (remaining > 1) {
        offset -= pageH
        pdf.addPage()
        pdf.addImage(imgData, 'JPEG', 0, offset, pageW, imgH)
        remaining -= pageH
    }

    return pdf
}

export async function downloadPDF(element: HTMLElement, filename: string): Promise<void> {
    const pdf = await renderPDF(element)
    pdf.save(filename)
}

/** Base64 (no data: prefix) for sending a PDF as an email attachment. */
export function pdfToBase64(pdf: jsPDF): string {
    return pdf.output('datauristring').split(',')[1] ?? ''
}
