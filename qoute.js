// ======================================
// Generate Quote
// ======================================

const generateBtn = document.getElementById("generateQuote");

generateBtn.addEventListener("click", () => {

    alert(
        "Quotation Generated Successfully!\n\nThank you for using Interior3D."
    );

});

// ======================================
// Print Quote
// ======================================

const printBtn = document.getElementById("printQuote");

printBtn.addEventListener("click", () => {

    window.print();

});