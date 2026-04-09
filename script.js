let nomorTerakhir = 0;
let nomorSekarang = 0;
let dataPasien = [];

function formatNomor(n){
return "A" + String(n).padStart(3,"0");
}

function ambilAntrian(){

let nama = document.getElementById("nama").value;
let poli = document.getElementById("poli").value;

if(nama=="" || poli==""){
alert("Nama dan Poli harus diisi");
return;
}

nomorTerakhir++;

let nomor = formatNomor(nomorTerakhir);

let waktu = new Date().toLocaleTimeString();

dataPasien.push({
nomor:nomor,
nama:nama,
poli:poli
});

document.getElementById("last").innerText = nomor;

document.getElementById("infoPasien").innerHTML =
"Nomor : "+nomor+
"<br>Nama : "+nama+
"<br>Poli : "+poli+
"<br>Waktu : "+waktu;

let riwayat = document.getElementById("riwayatList");
let item = document.createElement("li");

item.innerText = nomor+" - "+nama+" ("+poli+")";

riwayat.appendChild(item);

document.getElementById("nama").value="";
document.getElementById("poli").value="";

}

function panggilAntrian(){

if(nomorSekarang < nomorTerakhir){

let pasien = dataPasien[nomorSekarang];

nomorSekarang++;

document.getElementById("current").innerText = pasien.nomor;

alert("Nomor "+pasien.nomor+" atas nama "+pasien.nama+" silakan menuju "+pasien.poli);

}

}

function resetAntrian(){

nomorTerakhir = 0;
nomorSekarang = 0;
dataPasien = [];

document.getElementById("current").innerText = "A000";
document.getElementById("last").innerText = "A000";
document.getElementById("infoPasien").innerHTML="";
document.getElementById("riwayatList").innerHTML="";

}