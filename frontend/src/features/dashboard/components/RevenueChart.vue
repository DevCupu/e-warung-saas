<script setup>
// Placeholder for future chart integration (e.g., Chart.js or ApexCharts)
</script>

<template>
  <div class="lg:col-span-2 bg-white p-6 rounded-2xl border border-hairline shadow-sm min-h-[400px] flex flex-col">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-lg font-bold text-ink">Grafik Pendapatan</h2>
      <select class="text-sm border-slate-200 rounded-md bg-slate-50 text-ink outline-none px-3 py-1.5 focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer hover:border-slate-300 transition-colors">
        <option>7 Hari Terakhir</option>
        <option>30 Hari Terakhir</option>
        <option>Tahun Ini</option>
      </select>
    </div>
    <div class="flex-1 bg-slate-50 rounded-xl border border-slate-100 border-dashed flex flex-col items-center justify-center text-slate-400 relative overflow-hidden group">
      <div class="absolute inset-0 bg-gradient-to-b from-transparent to-slate-100/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div class="z-10 flex flex-col items-center">
        <div class="w-12 h-12 rounded-full bg-slate-200/50 flex items-center justify-center mb-3">
          <svg class="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <p class="font-medium">Area Grafik Pendapatan</p>
        <p class="text-xs mt-1">Data akan tampil di sini</p>
      </div>
    </div>
  </div>
</template>
