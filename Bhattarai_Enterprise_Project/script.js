function printOrder() {
    const service = document.getElementById("service").value;
    const paper = document.getElementById("paper").value;
    const pcs = document.getElementById("pcs").value;

    const summaryDiv = document.getElementById("summary");
    summaryDiv.innerHTML = `
        <h3>Order Summary</h3>
        <p>Service: <b>${service}</b></p>
        <p>Paper Type: <b>${paper}</b></p>
        <p>Number of pcs: <b>${pcs}</b></p>
    `;

    // Trigger print dialog
    const printContent = summaryDiv.innerHTML;
    const newWin = window.open("", "", "width=600,height=400");
    newWin.document.write("<html><head><title>Print Order</title></head><body>");
    newWin.document.write("<h2>Bhattarai Enterprise</h2>");
    newWin.document.write("<p>YANGANG BAZAR, PTC ROAD</p>");
    newWin.document.write("<p>WhatsApp: 8101481610</p>");
    newWin.document.write(printContent);
    newWin.document.write("</body></html>");
    newWin.document.close();
    newWin.print();
}