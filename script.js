function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', { 
        style: 'currency', 
        currency: 'IDR',
        minimumFractionDigits: 0 
    }).format(angka);
}

function hitungPembayaran() {
    // Harga per item
    const hargaItems = {
        pensil: 5000,
        penghapus: 8000,
        pulpen: 2000,
        tipex: 5000,
        label: 7000
    };

    // Mengambil jumlah dari input
    const jumlah = {
        pensil: parseInt(document.getElementById('pensil').value) || 0,
        penghapus: parseInt(document.getElementById('penghapus').value) || 0,
        pulpen: parseInt(document.getElementById('pulpen').value) || 0,
        tipex: parseInt(document.getElementById('tipex').value) || 0,
        label: parseInt(document.getElementById('label').value) || 0
    };

    // Menghitung total pembayaran
    const totalPembayaran = Object.keys(hargaItems).reduce((sum, item) => 
        sum + (jumlah[item] * hargaItems[item]), 0
    );

    // Menghitung diskon
    let diskon = 0;
    if (totalPembayaran >= 10000) {
        diskon = totalPembayaran * 0.1;
    }
    const totalSetelahDiskon = totalPembayaran - diskon;

    // Menghitung bonus
    let bonus = "Tidak ada";
    if (jumlah.pensil > 5 && jumlah.penghapus === 0) {
        bonus = "1 Tipe-X gratis";
    } else if (jumlah.pensil > 5 && jumlah.penghapus > 5 && jumlah.label <= 5) {
        bonus = "3 Penghapus gratis";
    } else if (jumlah.label > 5 && jumlah.penghapus > 5) {
        bonus = "2 Pulpen & 2 Penghapus gratis";
    }

    // Menampilkan hasil dengan animasi
    const results = document.getElementById('results');
    const resetBtn = document.getElementById('resetBtn');
    
    document.getElementById('totalPembayaran').textContent = formatRupiah(totalPembayaran);
    document.getElementById('diskon').textContent = formatRupiah(diskon);
    document.getElementById('totalSetelahDiskon').textContent = formatRupiah(totalSetelahDiskon);
    document.getElementById('bonus').textContent = bonus;

    results.style.opacity = '1';
    results.style.transform = 'translateY(0)';
    resetBtn.style.display = 'flex';

    // Glow effect on highlight
    const highlight = document.querySelector('.result-item.highlight');
    highlight.style.animation = 'pulseGlow 1s ease-in-out';
    setTimeout(() => {
        highlight.style.animation = '';
    }, 1000);
}

function resetForm() {
    document.querySelectorAll('input[type="number"]').forEach(input => {
        input.value = 0;
    });
    const results = document.getElementById('results');
    document.getElementById('resetBtn').style.display = 'none';
    results.style.opacity = '0';
    
    // Reset values
    document.getElementById('totalPembayaran').textContent = 'Rp. 0';
    document.getElementById('diskon').textContent = 'Rp. 0';
    document.getElementById('totalSetelahDiskon').textContent = 'Rp. 0';
    document.getElementById('bonus').textContent = 'Tidak ada';
}
