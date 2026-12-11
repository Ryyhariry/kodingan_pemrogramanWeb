
$(document).ready(function() {

    // 1. Cek Kelulusan Mahasiswa
    $("#cekNilai").click(function() {
        let nilai = Number($("#nilai").val());

        if ($("#nilai").val() === "" || nilai < 0 || nilai > 100) {
            $("#hasil").text("Masukkan nilai antara 0-100")
                      .removeClass("lulus")
                      .addClass("tidak-lulus");
        } 
        else if (nilai >= 60) {
            $("#hasil").text("Selamat, Anda Lulus!")
                      .removeClass("tidak-lulus")
                      .addClass("lulus");
        } 
        else {
            $("#hasil").text("Maaf, Anda Tidak Lulus")
                      .removeClass("lulus")
                      .addClass("tidak-lulus");
        }
    });

    // 2. Perulangan EACH
    $("#ubahWarna").click(function() {
        $("#matkul li").each(function(index) {
            let warna = ["red", "blue", "green", "orange"];
            $(this).css("color", warna[index]);
        });
    });

    // 3. Cek Stok Barang
    $("#cekStok").click(function() {
        $("#barang li").each(function() {
            let stok = Number($(this).data("stok"));

            if (stok > 0) {
                $(this).append(" - Barang Tersedia")
                       .removeClass("habis")
                       .addClass("tersedia");
            } 
            else {
                $(this).append(" - Stok Habis")
                       .removeClass("tersedia")
                       .addClass("habis");
            }
        });
    });

});
