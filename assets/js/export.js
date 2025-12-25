function exportPDF(){
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF();
  pdf.text("Social Analytics Report", 10, 10);
  pdf.save("report.pdf");
}
