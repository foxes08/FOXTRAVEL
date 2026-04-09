export default function Tentang() {
  return (
    <div className="pt-32 min-h-screen">
      {/* Hero Section: Editorial Intro */}
      <section className="max-w-7xl mx-auto px-8 pb-16 pt-4 lg:pb-32 lg:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <h1 className="text-6xl lg:text-8xl font-headline font-extrabold text-on-surface leading-[1.1] tracking-tighter mb-8">
            Teman Setia <span className="text-primary italic">Perjalanan</span> Liburan Anda.
          </h1>
          <p className="text-xl text-on-surface-variant leading-relaxed max-w-2xl font-medium">
            Di FOX TRAVEL, kami mengerti bahwa waktu liburan sangatlah berharga. Kami menjamin setiap perjalanan keluarga dan rombongan Anda terasa aman, tenang, dan menyenangkan dari awal hingga akhir.
          </p>
        </div>
        <div className="lg:col-span-5 relative">
          <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPS31ypnaPTHXjEgrAP3dpOIi8z2zWCKuwGS9XJi_64tc8-lcm4LIkULBYChDRjp2b2qsq-z9yGZybFsHTiqEmd3TeEYlgLlgAGTZCf8S6oZf5QUngoTL_YJklqtZrJDyNTh_YxOehpQyosjOJsI61pEiGq5nDcqs6x8yCnOWbICE92er-rfIvz_0QVcFIxqW_Q9im0tATqrZt_CyMHEpLdUKQM7yGIan96X_B4xeEQtMeCkdRSp8qOQ-7t1fUWKlSyfQvSemAaqQ" />
          </div>
          <div className="absolute -bottom-10 -left-10 hidden lg:block bg-surface-container-lowest p-8 rounded-xl shadow-xl max-w-[280px]">
            <div className="text-primary font-black text-4xl font-headline mb-2">10+</div>
            <div className="text-sm text-on-surface-variant font-bold uppercase tracking-wider leading-tight">Tahun Melayani Ribuan Wisatawan</div>
          </div>
        </div>
      </section>

      {/* Mission & Values: Bento Grid */}
      <section className="bg-surface-container-low py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl lg:text-5xl font-headline font-extrabold tracking-tight text-on-surface mb-6">Prinsip Layanan Kami</h2>
              <p className="text-lg text-on-surface-variant">Kami mendedikasikan diri untuk memberikan pelayanan yang tulus, armada bersih, dan rasa aman bagi setiap pengguna layanan FOX TRAVEL.</p>
            </div>
            <div className="material-symbols-outlined text-primary text-6xl opacity-20" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>family_restroom</div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Value 1 */}
            <div className="bg-surface-container-lowest p-10 rounded-xl hover:translate-y-[-8px] transition-transform duration-300">
              <span className="material-symbols-outlined text-primary text-4xl mb-6">health_and_safety</span>
              <h3 className="text-xl font-headline font-extrabold mb-4">Keamanan Keluarga</h3>
              <p className="text-on-surface-variant leading-relaxed">Seluruh kendaraan kami rutin diservis secara berskala sebelum disewakan, memastikan liburan Anda bersama keluarga terbebas dari masalah di jalan.</p>
            </div>
            {/* Value 2 */}
            <div className="bg-surface-container-highest p-10 rounded-xl hover:translate-y-[-8px] transition-transform duration-300">
              <span className="material-symbols-outlined text-primary text-4xl mb-6">support_agent</span>
              <h3 className="text-xl font-headline font-extrabold mb-4">Ramah & Responsif</h3>
              <p className="text-on-secondary-fixed-variant leading-relaxed">Tim layanan pelanggan dan staf lapangan kami dididik untuk ramah dan suportif membantu segala kebutuhan perjalanan wisata Anda dari pagi hingga malam.</p>
            </div>
            {/* Value 3 */}
            <div className="bg-primary text-on-primary p-10 rounded-xl hover:translate-y-[-8px] transition-transform duration-300">
              <span className="material-symbols-outlined text-on-primary text-4xl mb-6">local_taxi</span>
              <h3 className="text-xl font-headline font-extrabold mb-4">Kenyamanan Ekstra</h3>
              <p className="text-on-primary/80 leading-relaxed">Menyediakan unit kendaraan liburan dengan kabin yang luas, wangi, bersih, dan AC yang dingin agar siapapun merasa santai saat wisata jarak jauh.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team & Culture: Asymmetric Layout */}
      <section className="py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 relative">
              {/* Asymmetric Image Stack */}
              <div className="relative z-10 w-4/5 aspect-square rounded-xl overflow-hidden shadow-2xl">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKam6R_AAcDFUbjqe6kKQXA_CB5jeduk_h2QI6qBe7XSXX3FeeZOBcKD2Egh8EuuiMRzOuGVfBgILoARxD5m4peqYNmYd-7R3WoLkpFhL8o5YH5NvTFj2RtQeyYrPlJmaDBEtkWn73dy2Akr4VACXMATpa5IzVkI8tqD6EKRwLJEFWnec_wLaoD4WBUmDLpCr9ajHFNWxVnuJsOLtJgW-Z5-2VASadaizsp1vtefpwqB5xF5E5RSKVG3givN_Hbm5ZZGdtbRklX6s" />
              </div>
              <div className="absolute -right-4 -bottom-16 z-20 w-3/5 aspect-[3/4] rounded-xl overflow-hidden shadow-2xl border-[12px] border-surface">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-5rNXz5TCCk8fqdypKUa2ahTfAViebFkcrOnuyB2lDXg2HWWEQtn9x7eUT2N9G7Zh28ysTm4QiOxZQEgcw9fR4Erj0AOfshZ5xC5MOhpIERI7Oaj-86vUf1H3PWOARzLeS-2SbgDyTekkxhP-1ejrlJdhEGVEQB04o0ijBNWZA8FSZ_PT_LJme59UwOCcHrjteLiwq54hBDnlRaI82Iu99KjjDJ2Zsp65GxQC64rFDsk9Aczl3x-JYfhl0w_ZalPT-mYlQYEJkLY" />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl lg:text-5xl font-headline font-extrabold tracking-tight text-on-surface mb-8">Dibalik Tim Operasional<br/><span className="text-primary">FOX TRAVEL</span></h2>
              <p className="text-lg text-on-surface-variant mb-6 leading-relaxed">
                Supir, pendamping wisata, dan staf mekanik kami bukanlah sekedar pekerja, melainkan kerabat yang akan memastikan liburan keluarga Anda di kota ini berjalan meriah tanpa masalah teknis di jalanan.
              </p>
              <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
                Seluruh pilar operasional kami bekerja berdampingan dengan dedikasi tinggi agar siap digerakkan mengantar, menjemput, atau mengeksplorasi destinasi rekreasi impian Anda ke mana pun tujuan kemudinya.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">Pusat Armada</h4>
                    <p className="text-sm text-on-surface-variant">Garasi Fox Travel, Jakarta Selatan</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">groups</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">Budaya Layanan</h4>
                    <p className="text-sm text-on-surface-variant">Kekeluargaan, Kenyamanan, dan Keselamatan Ke Nomor Satu</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / CTA */}
      <section className="max-w-7xl mx-auto px-8 mb-32">
        <div className="bg-zinc-900 rounded-3xl py-20 px-10 relative overflow-hidden flex flex-col items-center text-center shadow-2xl">
          
          <h2 className="text-4xl lg:text-6xl font-headline font-extrabold text-white mb-16 relative z-10 max-w-3xl leading-[1.15]">
            Siap Memulai<br/>Liburan <span className="text-primary">Keluarga</span><br/>Akhir Pekan Ini?
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-6 relative z-10">
            <button className="bg-primary hover:bg-primary-fixed text-white font-bold font-headline py-4 px-12 rounded-xl transition-all text-lg shadow-lg shadow-primary/20 hover:scale-105 active:scale-95">
              Lihat Armada
            </button>
            <button className="border border-white/20 text-white font-bold font-headline py-4 px-12 rounded-xl hover:bg-white/10 transition-all text-lg hover:scale-105 active:scale-95">
              Hubungi CS Kami
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
