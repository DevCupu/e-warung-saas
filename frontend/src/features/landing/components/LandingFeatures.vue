<script setup>
import { Zap, Package, BookOpen } from 'lucide-vue-next'
</script>

<template>
  <section id="fitur" class="py-24 bg-white relative">
    <div class="max-w-[1280px] mx-auto px-6 md:px-12">
      <div class="text-center mb-16 max-w-2xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold text-ink mb-4 tracking-tight">Dirancang untuk kecepatan & akurasi</h2>
        <p class="text-lg text-slate-500">Kami mengerti operasional warung itu cepat. Oleh karena itu, aplikasi kami dibuat agar sangat responsif dan mudah digunakan.</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-slate-50 rounded-[2rem] p-8 border border-slate-100 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group">
          <div class="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Zap class="w-6 h-6 text-amber-500" />
          </div>
          <h3 class="text-xl font-bold text-ink mb-3">Kasir Super Cepat</h3>
          <p class="text-slate-500 leading-relaxed">Antarmuka transaksi bersih tanpa tombol rumit. Hitung total belanjaan pelanggan dalam hitungan detik tanpa kalkulator.</p>
        </div>
        
        <div class="bg-slate-50 rounded-[2rem] p-8 border border-slate-100 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group">
          <div class="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Package class="w-6 h-6 text-blue-500" />
          </div>
          <h3 class="text-xl font-bold text-ink mb-3">Kontrol Inventaris Real-time</h3>
          <p class="text-slate-500 leading-relaxed">Setiap barang yang terjual otomatis memotong stok. Jangan biarkan pelanggan kecewa lagi karena barang kosong tanpa sepengetahuan Anda.</p>
        </div>
        
        <div class="bg-slate-50 rounded-[2rem] p-8 border border-slate-100 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group">
          <div class="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <BookOpen class="w-6 h-6 text-signature-coral" />
          </div>
          <h3 class="text-xl font-bold text-ink mb-3">Buku Kasbon Digital</h3>
          <p class="text-slate-500 leading-relaxed">Catat hutang pelanggan dengan rapi. Lacak siapa saja yang belum bayar dan total piutang warung Anda dalam satu layar.</p>
        </div>
      </div>
    </div>
  </section>
</template>
