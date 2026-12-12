/**
 * syllabus.js — Silabus Lengkap Kalkulus (Dasar → Lanjut)
 * Dilengkapi contoh terapan Geometri, Ekonomi/Finansial, & Teknik,
 * definisi sederhana (spoiler), soal bolak-balik (spoiler), serta kuis ber-clue.
 */

export const SYLLABUS = [
    {
        id: 'calc-1-limit',
        stage: 1,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Limit & Kekontinuan',
        subtitle: 'Memahami perilaku fungsi saat mendekati suatu titik batas',
        duration: '25 Menit',
        labId: 'lab-calc-limit',
        labTitle: 'Simulator Limit Fungsi (Mendekat dari Kiri & Kanan)',
        labDesc: 'Geser nilai x mendekati titik target a=2 untuk melihat bagaimana nilai f(x) = (x² - 4)/(x - 2) mendekati 4 meski berlubang tepat di x=2.',
        summary: 'Limit adalah fondasi seluruh kalkulus: bagaimana kita memprediksi nilai yang dituju sebuah proses ketika mendekati suatu titik kritis tanpa harus menyentuhnya.',
        sections: [
            {
                heading: '1. Intuisi Limit & Kekontinuan',
                body: `
                    <p><strong>Limit</strong> $\\lim_{x \\to a} f(x) = L$ artinya: ketika $x$ bergerak makin dekat ke $a$ (baik dari kiri maupun kanan), nilai $f(x)$ makin dekat ke $L$. Sebuah fungsi disebut <strong>kontinu</strong> jika grafiknya tersambung mulus tanpa lompatan atau lubang.</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh penerapan Limit di Geometri, Ekonomi, &amp; Teknik</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>Geometri:</strong> Mengapa luas lingkaran $\\pi r^2$? Bayangkan segi-$n$ beraturan di dalam lingkaran: saat jumlah sisi $n \\to \\infty$, bentuknya mendekati lingkaran sempurna!</li>
                                <li><strong>Ekonomi/Finansial:</strong> Bunga majemuk kontinu $PV \\cdot e^{rt}$ adalah limit saat frekuensi bunga $n \\to \\infty$ dari $(1 + r/n)^{nt}$.</li>
                                <li><strong>Teknik:</strong> Kecepatan sesaat mobil di spidometer adalah limit kecepatan rata-rata saat selang waktu $\\Delta t \\to 0$.</li>
                            </ul>
                        </div>
                    </details>
                    <div class="formula-box">
                        $$\\lim_{x \\to a} f(x) = L, \\qquad \\lim_{n \\to \\infty} \\left(1 + \\frac{r}{n}\\right)^n = e^r$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Limit (bolak-balik: faktorisasi aljabar &amp; cari konstanta $k$ agar kontinu)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Menghitung Limit Bentuk $0/0$ (Faktorisasi):</strong><br>
                                Hitung $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$. Jika langsung dimasukkan $x=3$, hasilnya $0/0$.<br>
                                Faktorkan: $\\frac{(x-3)(x+3)}{x-3} = x + 3$. Maka saat $x \\to 3$, nilainya $= 3 + 3 = \\mathbf{6}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Nilai $k$ agar Fungsi Kontinu (Teknik Kontrol):</strong><br>
                                Agar sinyal $f(x) = \\begin{cases} 2x + k, & x < 2 \\\\ x^2 + 3, & x \\ge 2 \\end{cases}$ tidak putus di $x=2$, limit kiri harus sama dengan nilai kanan:<br>
                                $2(2) + k = 2^2 + 3 \\Rightarrow 4 + k = 7 \\Rightarrow k = \\mathbf{3}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Berapakah nilai dari lim (x → 2) untuk (x² - 4) / (x - 2)?',
                clue: 'Faktorkan pembilang $x^2 - 4$ menjadi $(x - 2)(x + 2)$, lalu coret $(x - 2)$ sebelum memasukkan $x = 2$.',
                options: ['0', '2', '4', 'Tidak terdefinisi'],
                correctIndex: 2,
                explanation: '(x² - 4)/(x - 2) = (x - 2)(x + 2)/(x - 2) = x + 2. Saat x → 2, nilainya menjadi 2 + 2 = 4.'
            },
            {
                question: 'Dalam keuangan, ketika frekuensi komponding bunga (n) dibuat mendekati tak hingga (n → ∞), rumus (1 + r/n)ⁿ konvergen menuju...',
                clue: 'Limit klasik ini menghasilkan bilangan Euler $e$.',
                options: ['r', 'e^r', '1 + r', 'r²'],
                correctIndex: 1,
                explanation: 'lim (n → ∞) (1 + r/n)ⁿ = eʳ (bunga majemuk kontinu).'
            },
            {
                question: 'Agar fungsi f(x) = { 3x + c untuk x < 1; 5 untuk x ≥ 1 } kontinu di x = 1, berapakah nilai c?',
                clue: 'Samakan limit kiri $3(1) + c$ dengan nilai kanan $5$.',
                options: ['1', '2', '3', '5'],
                correctIndex: 1,
                explanation: '3(1) + c = 5 ⇒ c = 2.'
            }
        ]
    },
    {
        id: 'calc-2-deriv',
        stage: 2,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Turunan (Diferensial) & Laju Perubahan',
        subtitle: 'Kemiringan garis singgung, Marginal Cost/Revenue, & Kecepatan Teknik',
        duration: '30 Menit',
        labId: 'lab-calc-deriv',
        labTitle: 'Simulator Garis Singgung Turunan f\'(x)',
        labDesc: 'Geser posisi titik x di sepanjang kurva parabola untuk melihat bagaimana kemiringan garis singgung (turunan f\'(x)) berubah dari negatif, nol, hingga positif.',
        summary: 'Turunan mengukur seberapa cepat suatu besaran berubah pada satu titik waktu atau posisi tertentu.',
        sections: [
            {
                heading: '1. Definisi & Aturan Dasar Turunan',
                body: `
                    <p><strong>Turunan ($f'(x)$ atau $\\frac{dy}{dx}$)</strong> adalah kemiringan garis singgung pada kurva di titik $x$. Secara praktis, ia menjawab: <em>"Jika input naik sedikit saja, seberapa cepat output berubah?"</em></p>
                    <div class="formula-box">
                        $$\\frac{d}{dx}(x^n) = n x^{n-1}, \\qquad \\frac{d}{dx}(e^{kx}) = k e^{kx}, \\qquad \\frac{d}{dx}(\\ln x) = \\frac{1}{x}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh terapan Turunan di Geometri, Ekonomi, &amp; Teknik</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Geometri (Garis Singgung Lingkaran/Kurva):</strong><br>
                                Kurva $y = x^2$. Kemiringan garis singgung di $x = 3$ adalah $y'(3) = 2(3) = \\mathbf{6}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Ekonomi (Biaya Marginal / Marginal Cost):</strong><br>
                                Total biaya produksi $q$ unit barang adalah $C(q) = 500 + 20q + 0{,}5q^2$.<br>
                                Biaya tambahan untuk memproduksi 1 unit ekstra (<em>Marginal Cost</em>) adalah turunannya: $MC = C'(q) = 20 + q$. Di produksi $q = 30$, $MC = 20 + 30 = \\mathbf{50}$.
                            </div>
                            <div class="example-item">
                                <strong>3. Teknik (Kecepatan &amp; Percepatan):</strong><br>
                                Posisi roket $s(t) = 5t^2 + 10t$. Kecepatannya adalah $v(t) = s'(t) = 10t + 10$, dan percepatannya $a(t) = v'(t) = \\mathbf{10 \\text{ m/s}^2}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Diketahui fungsi biaya produksi C(q) = 1000 + 50q + 2q². Berapakah Biaya Marginal (C\'(q)) saat produksi q = 10 unit?',
                clue: 'Turunkan $C(q)$ terhadap $q$ terlebih dahulu ($C\'(q) = 50 + 4q$), lalu masukkan $q = 10$.',
                options: ['50', '70', '90', '120'],
                correctIndex: 2,
                explanation: 'C\'(q) = 50 + 4q. Pada q = 10, C\'(10) = 50 + 4(10) = 90.'
            },
            {
                question: 'Jika posisi benda bergerak mengikuti s(t) = 3t³ - 2t, berapakah kecepatannya pada t = 2 detik?',
                clue: 'Kecepatan adalah turunan pertama posisi: $v(t) = s\'(t) = 9t^2 - 2$.',
                options: ['34', '16', '18', '36'],
                correctIndex: 0,
                explanation: 'v(t) = s\'(t) = 9t² - 2. Pada t = 2: v(2) = 9(4) - 2 = 34.'
            },
            {
                question: 'Berapakah turunan pertama dari f(x) = e^(3x)?',
                clue: 'Gunakan aturan rantai: turunan $e^{kx}$ adalah $k \\cdot e^{kx}$.',
                options: ['e^(3x)', '3e^(3x)', '3x·e^(3x-1)', 'e^(3x)/3'],
                correctIndex: 1,
                explanation: 'd/dx(e^(3x)) = 3e^(3x).'
            }
        ]
    },
    {
        id: 'calc-3-opt',
        stage: 3,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Aplikasi Turunan: Optimasi (Maksimum & Minimum)',
        subtitle: 'Memaksimalkan laba, luas lahan, & efisiensi desain teknik',
        duration: '30 Menit',
        labId: 'lab-calc-opt',
        labTitle: 'Simulator Optimasi Laba & Luas Maksimum',
        labDesc: 'Geser jumlah produksi q pada kurva laba π(q) untuk melihat bagaimana laba mencapai puncak tepat saat turunan pertamanya nol (MR = MC).',
        summary: 'Di puncak bukit atau dasar lembah, garis singgungnya mendatar (f\'(x) = 0). Prinsip sederhana inilah yang dipakai untuk mencari keuntungan maksimal dan biaya minimal.',
        sections: [
            {
                heading: '1. Syarat Puncak & Lembah (f\'(x) = 0)',
                body: `
                    <p>Untuk mencari nilai maksimum atau minimum fungsi $f(x)$: cari titik kritis di mana <strong>$f'(x) = 0$</strong>, lalu cek turunan kedua $f''(x)$ (jika $f''(x) < 0$ berarti Maksimum, jika $f''(x) > 0$ berarti Minimum).</p>
                    <details class="spoiler">
                        <summary>Klik untuk 3 contoh soal Optimasi (Geometri, Ekonomi, &amp; Teknik)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Geometri (Memaksimalkan Luas Pagar):</strong><br>
                                Anda punya pagar sepanjang <strong>100 meter</strong> untuk memagari kebun persegi panjang. Panjang $x$, lebar $y = 50 - x$. Luas $L(x) = x(50 - x) = 50x - x^2$.<br>
                                $L'(x) = 50 - 2x = 0 \\Rightarrow x = \\mathbf{25 \\text{ m}}$ dan $y = \\mathbf{25 \\text{ m}}$ (luas maks $625\\text{ m}^2$).
                            </div>
                            <div class="example-item">
                                <strong>2. Ekonomi (Memaksimalkan Laba $\\pi(q)$):</strong><br>
                                Pendapatan $R(q) = 100q - q^2$ dan biaya $C(q) = 20q + 50$. Laba $\\pi(q) = R(q) - C(q) = 80q - q^2 - 50$.<br>
                                $\\pi'(q) = 80 - 2q = 0 \\Rightarrow q = \\mathbf{40 \\text{ unit}}$ (saat $MR = MC$!).
                            </div>
                            <div class="example-item">
                                <strong>3. Teknik (Meminimalkan Bahan Kaleng Silinder):</strong><br>
                                Dalam desain kaleng bervolume tetap $V$, luas permukaan aluminium $A(r) = 2\\pi r^2 + \\frac{2V}{r}$ mencapai minimum saat $A'(r) = 0$, yang menghasilkan tinggi kaleng tepat sama dengan diameternya ($h = 2r$).
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Fungsi keuntungan perusahaan adalah π(q) = 120q - 3q² - 200. Pada jumlah produksi q berapakah keuntungan mencapai maksimum?',
                clue: 'Turunkan $\\pi(q)$ terhadap $q$ dan samakan dengan nol: $120 - 6q = 0$.',
                options: ['10 unit', '20 unit', '40 unit', '60 unit'],
                correctIndex: 1,
                explanation: 'π\'(q) = 120 - 6q = 0 ⇒ 6q = 120 ⇒ q = 20 unit (dan π\'\'(q) = -6 < 0, maka maksimum).'
            },
            {
                question: 'Dengan kawat sepanjang 40 meter, berapakah luas persegi panjang terbesar yang dapat dibentuk?',
                clue: 'Keliling $2(x+y) = 40 \\Rightarrow y = 20 - x$. Maksimalkan $L(x) = x(20 - x)$.',
                options: ['80 m²', '100 m²', '120 m²', '400 m²'],
                correctIndex: 1,
                explanation: 'L\'(x) = 20 - 2x = 0 ⇒ x = 10, y = 10. Luas maksimum = 10 × 10 = 100 m².'
            },
            {
                question: 'Jika f\'(c) = 0 dan turunan keduanya f\'\'(c) > 0, maka titik c adalah...',
                clue: 'Bayangkan kurva tersenyum (cekung ke atas, $f\'\' > 0$): titik datarnya berada di puncak atau dasar lembah?',
                options: ['Titik Maksimum Lokal', 'Titik Minimum Lokal', 'Titik Putus', 'Asimtot'],
                correctIndex: 1,
                explanation: 'f\'\'(c) > 0 berarti kurva cekung ke atas, sehingga titik stasioner c merupakan minimum lokal.'
            }
        ]
    },
    {
        id: 'calc-4-integral',
        stage: 4,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Integral Tak Tentu & Integral Tentu (Luas Riemann)',
        subtitle: 'Kebalikan turunan & menjumlahkan irisan kecil menjadi total luas',
        duration: '30 Menit',
        labId: 'lab-calc-integral',
        labTitle: 'Simulator Penjumlahan Riemann (Luas di Bawah Kurva)',
        labDesc: 'Geser jumlah batang persegi panjang (N = 4 sampai 60) untuk melihat bagaimana jumlah luas batang makin persis sama dengan nilai integral tentu.',
        summary: 'Jika turunan memotong perubahan menjadi bagian kecil, integral menyatukan kembali perubahan-perubahan kecil itu menjadi total akumulasi.',
        sections: [
            {
                heading: '1. Anti-Turunan & Teorema Dasar Kalkulus',
                body: `
                    <p><strong>Integral</strong> adalah kebalikan dari turunan. Untuk menghitung luas di bawah kurva $f(x)$ dari $a$ sampai $b$, kita cukup mencari anti-turunan $F(x)$ lalu menghitung selisihnya:</p>
                    <div class="formula-box">
                        $$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\; (n \\neq -1), \\qquad \\int_{a}^{b} f(x)\\,dx = F(b) - F(a)$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh terapan Integral di Geometri, Ekonomi, &amp; Teknik</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Geometri (Luas di Bawah Parabola):</strong><br>
                                Luas di bawah $y = x^2$ dari $x = 0$ sampai $x = 3$:<br>
                                $\\int_0^3 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^3 = \\frac{27}{3} - 0 = \\mathbf{9 \\text{ satuan luas}}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Ekonomi (Total Biaya dari Biaya Marginal):</strong><br>
                                Jika biaya marginal $MC(q) = 10 + 2q$ dan biaya tetap $= 50$, maka fungsi total biaya adalah integralnya: $C(q) = \\int (10 + 2q)\\,dq = 10q + q^2 + \\mathbf{50}$.
                            </div>
                            <div class="example-item">
                                <strong>3. Teknik (Total Jarak dari Kecepatan):</strong><br>
                                Jika kecepatan mobil $v(t) = 4t$ m/s, maka jarak tempuh dari $t=0$ sampai $t=5$ detik adalah $\\int_0^5 4t\\,dt = [2t^2]_0^5 = \\mathbf{50 \\text{ meter}}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Berapakah hasil dari integral tentu ∫₀² 3x² dx?',
                clue: 'Anti-turunan dari $3x^2$ adalah $x^3$. Evaluasikan dari $0$ sampai $2$: $2^3 - 0^3$.',
                options: ['4', '6', '8', '12'],
                correctIndex: 2,
                explanation: '∫ 3x² dx = x³. Dari 0 ke 2 nilainya = 2³ - 0³ = 8.'
            },
            {
                question: 'Dalam fisika & teknik, jika kita mengintegralkan fungsi kecepatan v(t) terhadap waktu t dari t₁ sampai t₂, kita memperoleh...',
                clue: 'Kebalikan dari turunan: kecepatan adalah turunan posisi, maka integral kecepatan adalah...',
                options: ['Percepatan', 'Perubahan posisi / jarak tempuh', 'Gaya dorong', 'Massa benda'],
                correctIndex: 1,
                explanation: 'Karena v(t) = ds/dt, maka integral ∫ v(t) dt menghasilkan perpindahan/jarak tempuh.'
            },
            {
                question: 'Jika biaya marginal produksi adalah MC(q) = 6q + 4 dan biaya tetap (q=0) adalah 100, berapakah fungsi total biaya C(q)?',
                clue: 'Integralkan $6q + 4$ terhadap $q$ menjadi $3q^2 + 4q + C$, lalu ganti konstanta $C$ dengan biaya tetap 100.',
                options: ['6q² + 4q + 100', '3q² + 4q + 100', '3q² + 4', '6 + 100q'],
                correctIndex: 1,
                explanation: 'C(q) = ∫(6q + 4) dq = 3q² + 4q + 100.'
            }
        ]
    },
    {
        id: 'calc-5-apps',
        stage: 5,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Aplikasi Integral: Luas, Volume, Surplus Ekonomi, & Kerja Teknik',
        subtitle: 'Menghitung volume tangki, surplus konsumen, & energi mekanik',
        duration: '30 Menit',
        labId: 'lab-calc-tech',
        labTitle: 'Simulator Luas Antara Dua Kurva (Surplus Konsumen & Produsen)',
        labDesc: 'Ubah kemiringan kurva permintaan & penawaran untuk melihat titik keseimbangan pasar serta luas area Surplus Konsumen dan Surplus Produsen.',
        summary: 'Integral tentu bukan sekadar luas di kertas: ia menghitung volume benda putar teknik, keuntungan sosial pasar (Surplus Ekonomi), hingga kerja pegas.',
        sections: [
            {
                heading: '1. Tiga Aplikasi Besar Integral Tentu',
                body: `
                    <ul>
                        <li><strong>Geometri (Volume Benda Putar):</strong> Memutar kurva $y = f(x)$ mengelilingi sumbu-$x$ menghasilkan volume $V = \\pi \\int_a^b [f(x)]^2\\,dx$.</li>
                        <li><strong>Ekonomi (Surplus Konsumen):</strong> Selisih antara harga maksimal yang rela dibayar pembeli ($D(q)$) dengan harga pasar ($p^*$): $\\text{CS} = \\int_0^{q^*} [D(q) - p^*]\\,dq$.</li>
                        <li><strong>Teknik (Kerja Gaya / Work):</strong> Usaha untuk menarik pegas sejauh $x$ dengan gaya $F(x) = kx$ adalah $W = \\int_0^x kx\\,dx = \\frac{1}{2}kx^2$.</li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Surplus Konsumen &amp; Kerja Pegas (bolak-balik)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Ekonomi — Menghitung Surplus Konsumen (CS):</strong><br>
                                Kurva permintaan $P = 100 - 2q$ dan harga pasar $p^* = 40$ (sehingga $q^* = 30$).<br>
                                $\\text{CS} = \\int_0^{30} (100 - 2q - 40)\\,dq = \\int_0^{30} (60 - 2q)\\,dq = [60q - q^2]_0^{30} = 1.800 - 900 = \\mathbf{900}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Teknik — Mencari Konstanta Pegas ($k$) dari Kerja ($W$):</strong><br>
                                Dibutuhkan usaha $W = 18$ Joule untuk meregangkan pegas sejauh $x = 3$ meter. Berapa konstanta pegas $k$?<br>
                                $W = \\frac{1}{2} k (3)^2 = 18 \\Rightarrow 4{,}5 k = 18 \\Rightarrow k = \\mathbf{4 \\text{ N/m}}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Kurva y = 2 diputar 360° mengelilingi sumbu-x dari x = 0 sampai x = 5 (membentuk tabung). Berapakah volumenya menggunakan rumus V = π ∫₀⁵ [f(x)]² dx?',
                clue: 'Masukkan $f(x) = 2$ sehingga $[f(x)]^2 = 4$, lalu integralkan $4$ dari $0$ sampai $5$.',
                options: ['10π', '20π', '4π', '25π'],
                correctIndex: 1,
                explanation: 'V = π ∫₀⁵ 2² dx = π [4x]₀⁵ = 20π.'
            },
            {
                question: 'Dalam ekonomi mikro, luas daerah di bawah kurva permintaan dan di atas garis harga pasar p* disebut...',
                clue: 'Pembeli mendapat manfaat lebih karena membayar lebih murah daripada harga maksimal yang rela mereka bayar.',
                options: ['Biaya Tetap', 'Surplus Konsumen', 'Inflasi', 'Defisit'],
                correctIndex: 1,
                explanation: 'Surplus Konsumen adalah selisih antara kesediaan membayar konsumen (kurva permintaan) dan harga pasar aktual.'
            },
            {
                question: 'Berapa usaha (Work) yang diperlukan untuk meregangkan pegas dengan konstanta k = 10 N/m sejauh x = 2 meter?',
                clue: 'Gunakan rumus $W = \\int_0^x k t \\, dt = \\frac{1}{2} k x^2$.',
                options: ['10 Joule', '20 Joule', '40 Joule', '5 Joule'],
                correctIndex: 1,
                explanation: 'W = (1/2) × 10 × 2² = 5 × 4 = 20 Joule.'
            }
        ]
    },
    {
        id: 'calc-6-series',
        stage: 6,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Deret Tak Hingga & Konvergensi',
        subtitle: 'Deret Geometri tak hingga, valuasi aset, & uji konvergensi',
        duration: '30 Menit',
        labId: 'lab-calc-series',
        labTitle: 'Simulator Konvergensi Deret Geometri Tak Hingga',
        labDesc: 'Geser rasio r (-0,9 sampai +1,1) untuk melihat kapan jumlah deret konvergen ke satu angka tetap a/(1-r) dan kapan ia meledak (divergen).',
        summary: 'Bagaimana penjumlahan suku yang jumlahnya tak terhingga bisa menghasilkan satu angka pasti? Kunci utamanya ada pada rasio konvergensi.',
        sections: [
            {
                heading: '1. Deret Geometri Tak Hingga & Aplikasi Finansial',
                body: `
                    <p>Deret geometri $a + ar + ar^2 + ar^3 + \\dots$ akan <strong>konvergen</strong> (berhenti di satu angka pasti) jika dan hanya jika <strong>$|r| < 1$</strong>:</p>
                    <div class="formula-box">
                        $$S_{\\infty} = \\sum_{n=0}^{\\infty} a r^n = \\frac{a}{1 - r} \\qquad (|r| < 1)$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh Deret Tak Hingga di Geometri, Ekonomi (Perpetuitas), &amp; Teknik</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Ekonomi (Nilai Wajar Dividen Selamanya):</strong><br>
                                Saham membayar dividen tahun depan $a = \\text{Rp1.000}$ dengan tingkat diskonto $10\\%$ ($r = \\frac{1}{1{,}1}$). Total nilai sekarangnya adalah deret tak hingga: $PV = \\frac{1.000 / 1{,}1}{1 - 1/1{,}1} = \\frac{1.000}{0{,}1} = \\mathbf{Rp10.000}$!
                            </div>
                            <div class="example-item">
                                <strong>2. Geometri (Bola Memantul):</strong><br>
                                Bola dijatuhkan dari ketinggian 10 m, dan selalu memantul kembali $60\\%$ ($r=0{,}6$) dari tinggi sebelumnya. Total jarak pantulan naiknya = $\\frac{6}{1 - 0{,}6} = \\mathbf{15 \\text{ m}}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Syarat mutlak agar deret geometri tak hingga Σ a·rⁿ konvergen ke angka S = a / (1 - r) adalah...',
                clue: 'Suku-sukunya harus mengecil menuju nol seiring bertambahnya $n$.',
                options: ['|r| < 1', 'r > 1', 'r = 1', 'a > 1'],
                correctIndex: 0,
                explanation: 'Deret geometri tak hingga hanya konvergen jika nilai mutlak rasionya kurang dari 1 (|r| < 1).'
            },
            {
                question: 'Berapakah hasil penjumlahan tak hingga dari 8 + 4 + 2 + 1 + 0,5 + ... ?',
                clue: 'Suku pertama $a = 8$ dan rasio $r = 4/8 = 0{,}5$. Gunakan $S = a / (1 - r)$.',
                options: ['12', '15', '16', 'Tak hingga'],
                correctIndex: 2,
                explanation: 'S = 8 / (1 - 0,5) = 8 / 0,5 = 16.'
            },
            {
                question: 'Dalam analisis sinyal teknik, jika sebuah deret memiliki rasio r = 1,05, apakah deret tersebut konvergen atau divergen?',
                clue: 'Bandingkan $|1{,}05|$ dengan $1$.',
                options: ['Konvergen ke 20', 'Konvergen ke 0', 'Divergen (nilainya membesar tanpa batas)', 'Konvergen ke 1,05'],
                correctIndex: 2,
                explanation: 'Karena |r| = 1,05 ≥ 1, suku-sukunya terus membesar sehingga deret divergen.'
            }
        ]
    },
    {
        id: 'calc-7-multi',
        stage: 7,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Kalkulus Multivariabel & Persamaan Diferensial',
        subtitle: 'Turunan Parsial, Vektor Gradien, & Model Pertumbuhan/Peluruhan',
        duration: '35 Menit',
        labId: 'lab-calc-multi',
        labTitle: 'Simulator Peta Kontur f(x,y) & Vektor Gradien',
        labDesc: 'Geser koordinat (x, y) pada permukaan 2D f(x, y) = x² + y² untuk melihat arah Vektor Gradien ∇f yang selalu menunjuk ke arah tanjakan tercuram.',
        summary: 'Dunia nyata jarang hanya punya 1 variabel. Pelajari cara menurunkan fungsi banyak variabel (Turunan Parsial) serta memodelkan sistem dinamis dengan Persamaan Diferensial.',
        sections: [
            {
                heading: '1. Turunan Parsial & Vektor Gradien (∇f)',
                body: `
                    <p>Untuk fungsi dua variabel $f(x, y)$, <strong>Turunan Parsial</strong> $\\frac{\\partial f}{\\partial x}$ dihitung dengan menurunkan terhadap $x$ sambil menganggap $y$ sebagai angka tetap (konstanta). Kumpulan turunan parsial membentuk <strong>Gradien</strong> $\\nabla f = \\left(\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}\\right)$ yang menunjuk ke arah kenaikan tercepat (dasar <em>Gradient Descent</em> di Machine Learning!).</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Turunan Parsial (Ekonomi Fungsi Produksi Cobb-Douglas)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                Misal output pabrik bergantung pada modal $K$ dan tenaga kerja $L$: $f(K, L) = 10 K^2 L$.<br>
                                • Produktivitas Marginal Modal ($K$ berubah, $L$ tetap): $\\frac{\\partial f}{\\partial K} = \\mathbf{20 K L}$.<br>
                                • Produktivitas Marginal Tenaga Kerja ($L$ berubah, $K$ tetap): $\\frac{\\partial f}{\\partial L} = \\mathbf{10 K^2}$.
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Pengantar Persamaan Diferensial Biasa (ODE)',
                body: `
                    <p>Banyak hukum alam, teknik, dan keuangan menyatakan bahwa <em>laju perubahan sebanding dengan jumlah saat ini</em>: $\\frac{dy}{dt} = k y$. Solusi umumnya adalah fungsi eksponensial:</p>
                    <div class="formula-box">
                        $$\\frac{dy}{dt} = k y \\quad \\Longrightarrow \\quad y(t) = y_0 \\, e^{k t}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh ODE di Teknik &amp; Keuangan</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>Keuangan:</strong> Pertumbuhan modal bunga kontinu ($\\frac{dV}{dt} = rV \\Rightarrow V(t) = V_0 e^{rt}$).</li>
                                <li><strong>Teknik/Fisika:</strong> Peluruhan radioaktif atau pendinginan suhu mesin ($k < 0$).</li>
                            </ul>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Diketahui f(x, y) = 3x²y + 5y. Berapakah turunan parsial terhadap x (∂f / ∂x)?',
                clue: 'Anggap $y$ sebagai konstanta biasa saat menurunkan terhadap $x$. Ingat turunan konstanta $5y$ terhadap $x$ adalah $0$.',
                options: ['6xy + 5', '6xy', '3x² + 5', '6x + 5y'],
                correctIndex: 1,
                explanation: 'Turunan 3x²y terhadap x (dengan y konstan) adalah 6xy, sedangkan turunan 5y terhadap x adalah 0.'
            },
            {
                question: 'Ke arah manakah Vektor Gradien ∇f(x, y) selalu menunjuk?',
                clue: 'Dalam optimasi & Machine Learning, untuk mencari puncak kita bergerak searah gradien, sedangkan untuk mencari lembah (minimum) kita bergerak berlawanan (-∇f).',
                options: [
                    'Arah kenaikan fungsi yang paling curam',
                    'Arah penurunan fungsi yang paling curam',
                    'Selalu sejajar sumbu-x',
                    'Selalu menuju titik asal (0,0)'
                ],
                correctIndex: 0,
                explanation: 'Vektor gradien ∇f selalu menunjuk ke arah laju kenaikan fungsi paling cepat (steepest ascent).'
            },
            {
                question: 'Jika laju pertumbuhan populasi bakteri mengikuti dy/dt = 0,2y dengan jumlah awal y(0) = 100, berapakah persamaannya y(t)?',
                clue: 'Gunakan solusi umum persamaan diferensial $dy/dt = ky \\Rightarrow y(t) = y_0 e^{kt}$.',
                options: ['100 + 0,2t', '100 · e^(0,2t)', '0,2 · e^(100t)', '100 · t^(0,2)'],
                correctIndex: 1,
                explanation: 'Solusi dy/dt = ky adalah y(t) = y₀ e^(kt) = 100 e^(0,2t).'
            }
        ]
    }
];
