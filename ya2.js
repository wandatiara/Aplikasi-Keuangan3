let tab = 0, keb = 0;
let sisaTab = 0, sisaKeb = 0;

function rupiah(x){
    return "Rp " + x.toLocaleString("id-ID");
}

// LOAD DATA SAAT DIBUKA
window.onload = function(){
    if(localStorage.getItem("tab")){
        tab = parseFloat(localStorage.getItem("tab"));
        keb = parseFloat(localStorage.getItem("keb"));
        sisaTab = parseFloat(localStorage.getItem("sisaTab"));
        sisaKeb = parseFloat(localStorage.getItem("sisaKeb"));

        document.getElementById("history").innerHTML =
            localStorage.getItem("history");

        updateTotal();
    }
}

// HITUNG ALOKASI
function hitung(){

    let pemasukan = parseInt(document.getElementById("pemasukan").value);
    let pTab = parseInt(document.getElementById("tab").value);
    let pKeb = parseInt(document.getElementById("keb").value);

    if(!pemasukan || !pTab || !pKeb){
        alert("Isi semua data!");
        return;
    }

    if(pTab + pKeb != 100){
        alert("Persentase harus 100%");
        return;
    }

    tab = pemasukan * pTab / 100;
    keb = pemasukan * pKeb / 100;

    sisaTab = tab;
    sisaKeb = keb;

    document.getElementById("history").innerHTML =
        "=== ALOKASI AWAL ===<br>" +
        "Tabungan: " + rupiah(tab) + "<br>" +
        "Kebutuhan: " + rupiah(keb) + "<br><br>";

    document.getElementById("laporan").innerHTML = "";

    saveData();
    updateTotal();
}

// PROSES PENGELUARAN
function proses(){

    let pakai = parseInt(document.getElementById("pakai").value);
    let kategori = document.getElementById("kategori").value;

    if(!pakai){
        alert("Masukkan nominal!");
        return;
    }

    let sisa;

    if(kategori == "Tabungan"){
        sisaTab -= pakai;
        sisa = sisaTab;
    } else {
        sisaKeb -= pakai;
        sisa = sisaKeb;
    }

    document.getElementById("history").innerHTML +=
        kategori + " | Pakai: " + rupiah(pakai) +
        " | Sisa: " + rupiah(sisa) + "<br>";

    document.getElementById("pakai").value = "";

    saveData();
    updateTotal();
}

// UPDATE TOTAL
function updateTotal(){
    let totalAwal = tab + keb;
    let totalSisa = sisaTab + sisaKeb;
    let totalPakai = totalAwal - totalSisa;

    if(totalAwal == 0) return;

    let persenPakai = (totalPakai / totalAwal) * 100;
    let persenSisa = 100 - persenPakai;

    document.getElementById("totalPakai").innerText =
        rupiah(totalPakai) + " (" + persenPakai.toFixed(2) + "%)";

    document.getElementById("totalSisa").innerText =
        rupiah(totalSisa) + " (" + persenSisa.toFixed(2) + "%)";
}

// SIMPAN DATA
function saveData(){
    localStorage.setItem("tab", tab);
    localStorage.setItem("keb", keb);
    localStorage.setItem("sisaTab", sisaTab);
    localStorage.setItem("sisaKeb", sisaKeb);
    localStorage.setItem("history", document.getElementById("history").innerHTML);
}

// RESET BULANAN
function resetData(){
    if(confirm("Yakin reset data bulan ini?")){
        localStorage.clear();
        location.reload();
    }
}

// LAPORAN
function laporanBulanan(){

    let totalAwal = tab + keb;
    let totalSisa = sisaTab + sisaKeb;
    let totalPakai = totalAwal - totalSisa;

    let pakaiTab = tab - sisaTab;
    let pakaiKeb = keb - sisaKeb;

    document.getElementById("laporan").innerHTML =
        "<h3>📊 Laporan Bulanan</h3>" +
        "<b>Total Pakai:</b> " + rupiah(totalPakai) + "<br>" +
        "<b>Total Sisa:</b> " + rupiah(totalSisa) + "<br><br>" +
        "<b>Tabungan</b><br>" +
        "Pakai: " + rupiah(pakaiTab) + "<br>" +
        "Sisa: " + rupiah(sisaTab) + "<br><br>" +
        "<b>Kebutuhan</b><br>" +
        "Pakai: " + rupiah(pakaiKeb) + "<br>" +
        "Sisa: " + rupiah(sisaKeb);
}