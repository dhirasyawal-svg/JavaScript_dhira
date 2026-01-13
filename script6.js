let dataString = "data string";
console.log(dataString);

// 1. escaping string
let data1 = 'yongbbok "ada yang mau brownie"';
console.log(data1);
let data2 = "wonwoo berkata \"testy\"";
console.log(data2);
let data3 = "yonngbbok sedang membuat brownie"
console.log(data3);

// 2. literal string (temple literal srting)
let namaDepan = "jeon";
let namaBelakang = "wonwoo";
let umur = 29;
let namaLengkap = umur + " " + namaDepan + " " + namaBelakang;
console.log(namaLengkap);

// lebih elehan supaya ini tidak bikin eror
let biodata = `${namaDepan} ${namaBelakang} dengan umur ${umur}`;
console.log(biodata);