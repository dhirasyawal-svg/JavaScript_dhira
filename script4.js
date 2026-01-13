// jadi ini adalah komen, jadi babas aja

// 1. variabel denagn let
console.log("testy");
let nama = "lee felix";

// tampilkan data
console.log(nama);

// kita ubah nilai variabel nama
nama = "jeon wonwoo";
console.log(nama);

// 2. variabel dengan var
var namaDepan ="lee";
console.log(namaDepan);
namaDepan = "jeon";
console.log(namaDepan);

// kelakuan dari var
let namaBelakang = "felix";
{
        let namaBelakang = "wonwoo";
        console.log(namaBelakang);
}
console.log(namaBelakang);

// kelakuan dari var
var namaTengah = "keren";
{
        var namaTengah = "ganteng"
        console.log(namaTengah);
}
console.log(namaTengah);

// kaus khusus tanpa keyword akan jadi var
gorengan = "pisang goreng";
{
        gorengan = "combro";
}
console.log(gorengan);

// 3. const

const TTL = "15 september 2029";
console.log(TTL); 


