// ==UserScript==
// @name         [Google Drive] Download protected PDF
// @namespace    https://pablodavila.eu
// @version      2025-11-06
// @description  Download protected PDF from Google Drive
// @author       Pablo Dávila Herrero
// @match        https://drive.google.com/file/d/*/view
// @icon         https://www.google.com/s2/favicons?sz=64&domain=google.com
// ==/UserScript==

function run_userscript() {

    function printPdf() {
        let jspdf = document.createElement("script");
        jspdf.onload = function () {
            const pdfImagesToFile = () => {
                const { jsPDF } = window.jspdf;
                let elements = document.getElementsByTagName("img");

                // We'll only create the PDF once we know at least one valid image exists
                let pdf = null;

                for (let i = 0; i < elements.length; i++) {
                    let img = elements[i];

                    if (!/^blob:/.test(img.src)) {
                        console.log("Skipping non-blob image:", img.src);
                        continue;
                    }

                    let can = document.createElement("canvas");
                    let con = can.getContext("2d");
                    can.width = img.naturalWidth;
                    can.height = img.naturalHeight;
                    con.drawImage(img, 0, 0, can.width, can.height);
                    let imgData = can.toDataURL("image/jpeg", 1.0);

                    // Convert px to mm (jsPDF default unit is mm)
                    const pxToMm = (px) => px * 0.264583; // 1px = 0.264583 mm
                    const pageWidth = pxToMm(can.width);
                    const pageHeight = pxToMm(can.height);

                    if (!pdf) {
                        pdf = new jsPDF({
                            orientation: pageWidth > pageHeight ? "l" : "p",
                            unit: "mm",
                            format: [pageWidth, pageHeight]
                        });
                    } else {
                        pdf.addPage([pageWidth, pageHeight], pageWidth > pageHeight ? "l" : "p");
                    }

                    pdf.addImage(imgData, "JPEG", 0, 0, pageWidth, pageHeight);
                }

                if (pdf) {
                    pdf.save("Exported_File.pdf");
                } else {
                    console.warn("No valid blob images found.");
                }
            };

            pdfImagesToFile();
        };
        jspdf.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
        document.body.appendChild(jspdf);
    };

    document.addEventListener("keydown", function (event) {
        if (event.shiftKey && event.key === " ") {
            console.log("Ctrl+Space detected");
            printPdf();
        }
    });
}


setTimeout(run_userscript, 3000);
