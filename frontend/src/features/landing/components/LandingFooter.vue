<script setup>
import { RouterLink } from 'vue-router'
import { Instagram, Facebook, Twitter, MessageCircle } from 'lucide-vue-next'
</script>

<template>
  <footer class="bg-white border-t border-slate-100 pt-24 pb-12">
    <div class="max-w-[1280px] mx-auto px-6 md:px-12">
      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20 text-left">
        <!-- Brand Column -->
        <div class="col-span-2 lg:col-span-2">
          <RouterLink to="/" class="flex items-center gap-2.5 mb-6">
            <div class="flex items-end gap-1 pb-0.5">
              <div class="w-2 h-3 bg-signature-coral rounded-sm"></div>
              <div class="w-2 h-5 bg-primary rounded-sm"></div>
              <div class="w-2 h-2 bg-amber-500 rounded-sm"></div>
            </div>
            <span class="text-ink font-bold text-xl tracking-tight">Warung Daeng</span>
          </RouterLink>
          <p class="text-slate-500 text-sm leading-relaxed max-w-xs mb-8">
            Solusi digital terlengkap untuk modernisasi warung tradisional di Indonesia. Kelola stok, kasir, dan laporan keuangan dalam satu aplikasi cerdas.
          </p>
          <div class="flex items-center gap-4">
            <a href="#" class="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm">
              <Instagram class="w-5 h-5" />
            </a>
            <a href="#" class="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm">
              <Facebook class="w-5 h-5" />
            </a>
            <a href="#" class="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm">
              <Twitter class="w-5 h-5" />
            </a>
            <a href="#" class="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm">
              <MessageCircle class="w-5 h-5" />
            </a>
          </div>
        </div>

        <!-- Links Column 1 -->
        <div>
          <h4 class="font-bold text-ink mb-6">Produk</h4>
          <ul class="space-y-4 text-sm font-medium">
            <li><a href="#fitur" class="text-slate-500 hover:text-primary transition-colors">Fitur Utama</a></li>
            <li><a href="#" class="text-slate-500 hover:text-primary transition-colors">Manajemen Stok</a></li>
            <li><a href="#" class="text-slate-500 hover:text-primary transition-colors">Aplikasi Kasir</a></li>
            <li><a href="#" class="text-slate-500 hover:text-primary transition-colors">Laporan Keuangan</a></li>
          </ul>
        </div>

        <!-- Links Column 2 -->
        <div>
          <h4 class="font-bold text-ink mb-6">Perusahaan</h4>
          <ul class="space-y-4 text-sm font-medium">
            <li><a href="#" class="text-slate-500 hover:text-primary transition-colors">Tentang Kami</a></li>
            <li><a href="#" class="text-slate-500 hover:text-primary transition-colors">Blog</a></li>
            <li><a href="#" class="text-slate-500 hover:text-primary transition-colors">Partner</a></li>
          </ul>
        </div>

        <!-- Links Column 3 -->
        <div>
          <h4 class="font-bold text-ink mb-6">Dukungan</h4>
          <ul class="space-y-4 text-sm font-medium">
            <li><a href="#" class="text-slate-500 hover:text-primary transition-colors">Pusat Bantuan</a></li>
            <li><a href="#" class="text-slate-500 hover:text-primary transition-colors">Kontak Kami</a></li>
            <li><a href="#" class="text-slate-500 hover:text-primary transition-colors">FAQ</a></li>
            <li><a href="#" class="text-slate-500 hover:text-primary transition-colors">Komunitas</a></li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-sm font-medium text-slate-400">
        <div class="flex flex-wrap justify-center gap-x-8 gap-y-2">
          <a href="#" class="hover:text-primary transition-colors">Privasi</a>
          <a href="#" class="hover:text-primary transition-colors">Ketentuan Layanan</a>
          <a href="#" class="hover:text-primary transition-colors">Kebijakan Cookie</a>
        </div>
        <span>© 2026 Warung Daeng Inc. Hak Cipta Dilindungi.</span>
      </div>
    </div>
  </footer>
</template>
