document.getElementById("kontakForm").addEventListener("submit", function(e){
    e.preventDefault();
    document.getElementById("pesan").innerText = "Pesan berhasil dikirim! Terimakasih.";
});
