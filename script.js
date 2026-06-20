function generateQR() {

    let qrText = document.getElementById("qrText").value.trim();
    let qrCode = document.getElementById("qrcode");
    let downloadBtn = document.getElementById("downloadBtn");

    // Check if input is empty
    if (qrText === "") {
        alert("⚠ Please enter a URL or text!");
        return;
    }

    // Clear previous QR
    qrCode.innerHTML = "";

    // Generate new QR
    new QRCode(qrCode, {
        text: qrText,
        width: 220,
        height: 220,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    // Show Download Button
    setTimeout(() => {

        let img = qrCode.querySelector("img");
        let canvas = qrCode.querySelector("canvas");

        if (img) {
            downloadBtn.href = img.src;
        } else if (canvas) {
            downloadBtn.href = canvas.toDataURL("image/png");
        }

        downloadBtn.style.display = "inline-block";

    }, 300);

}

function clearQR() {

    document.getElementById("qrText").value = "";

    document.getElementById("qrcode").innerHTML = "";

    document.getElementById("downloadBtn").style.display = "none";

}