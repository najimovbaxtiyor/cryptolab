# CryptoLab 2.1

O‘zbek, rus va ingliz tillaridagi interaktiv kriptografiya laboratoriyasi. **17 klassik shifr, 6 Web Crypto moduli, 12 matematika vositasi, 12 menyu.** API, backend yoki hisob talab qilinmaydi. Asosiy interfeys responsive, Dark/Light rejimlari bor. Neon-ko‘k va yashil 3D qalqonli bosh sahifa, jonli CSS orbita va animatsiyani to‘xtatish boshqaruvi qo‘shilgan. Harakatni kamaytirish (prefers-reduced-motion) sozlamasi hisobga olinadi.

## Ishga tushirish

```sh
npm test
npm start
# http://localhost:8080/
```

ES modullari va Web Crypto uchun localhost yoki HTTPS ishlating. Vercel konfiguratsiyasi statik saytni repozitoriy ildizidan taqdim etadi.

## Klassik algoritmlar

Sezar, Atbash, Vigenère, Affine, Substitution, Rail Fence, Columnar, Playfair, Hill (2×2), Bifid (davr 5), Scytale, ROT13, Autokey, Beaufort, Gronsfeld, ADFGX va Four-square.
A–Z alifbosi ishlatiladi. Siljitish va transpozitsiya registr, bo‘sh joy va tinish belgilarini saqlaydi; 5×5 kvadratli algoritmlar I/J ni birlashtiradi, Hill va Four-square X bilan juft uzunlikka keltiradi. Playfair takroriy juftlikda X/Q ishlatadi. X/Q ni ko‘r-ko‘rona o‘chirmaymiz. Shu sessiyada bir xil kirish/kalit bilan shifrlab darhol qayta deshifrlashda aniq moslik bo‘lsa asl matnni metadata bilan tiklaymiz; tashqi shifrmatndan yo‘qotilgan registr/paddingni aniqlash mumkin emas. ADFGX kaliti: square-key/column-key, Four-square: key1/key2.

## Kriptotahlil

Chastota va IoC; Caesar 26, Affine 312, Rail Fence va Scytale 2–20 qator sinovi; Vigenère 1–16 uzunlik uchun IoC va inglizcha chi-square asosida kalit taxmini; Kasiski uchliklar va masofa bo‘luvchilari; barcha 17 klassik algoritm uchun nomzod kalit va ixtiyoriy ma’lum ochiq matnni tekshirish. Transpozitsiya taxmini inglizcha n-gram bo‘yicha; taxminlar haqiqiy kalitni kafolatlamaydi. CSV eksport mavjud. Zamonaviy SHA/HMAC/ECDSA uchun haqiqiy verify; AES-GCM yaxlitlikni tekshiradi.

## Matematik vositalar

mod, GCD, modular inverse, Euler φ, Legendre, 2×2 Hill inversi; RSA, Diffie–Hellman, ElGamal, diskret logarifm, Fermat/Pollard rho, elliptik egri chiziq nuqtalarini qo‘shish/ikkilantirish. Chegaralangan kichik sonlar, toy/demo — maxfiy ma’lumot uchun emas.

## Zamonaviy kriptografiya

Web Crypto API: AES-256-GCM (random 96-bit IV, 128-bit tag, random 128-bit salt, PBKDF2-SHA256 600000 iteratsiya), SHA-256, SHA-512, HMAC-SHA-256, PBKDF2 va ECDSA P-256. Hash deshifrlanmaydi. ECDSA har imzolashda yangi demo juftlik yaratadi, ochiq kalit va imzoni JSON qaytaradi. Kalit egasi identifikatsiyasini isbotlash uchun alohida ishonchli kalit tarqatish kerak. PBKDF2 natijasi maxfiy kalit; demo natijani ochiq tarqatmang. Dastur xavfsizlik auditi o‘tkazilgan mahsulot emas.

## Tuzilma

- index.html / style.css / design.js — yangi responsive neon dizayn, dashboard va CSS animatsiya.
- assets/cyber-shield.webp — original ImageGen 3D illyustratsiya, WebP formatida.
- app.js / catalog.js — menyular, lokalizatsiya, darslar, testlar va tarix.
- ciphers/classical.js, math.js, modern.js, analysis.js — mustaqil hisoblash modullari.
- tests/core.test.js — avtomatik testlar.
- vercel.json — statik deployment.

## Maxfiylik

Matnlar va kalitlar localStorage ga yozilmaydi. Faqat ixtiyoriy operatsiya metama’lumotlari, til, mavzu, animatsiya sozlamasi va o‘quv statistikasi saqlanadi. Tarixni tozalash mumkin.

## Manba

Original loyiha: https://github.com/Ali-Baxti/kryptografiya-loyiha
11 algoritmli foydalanuvchi arxivi va mavjud https://github.com/najimovbaxtiyor/cryptolab asosida rivojlantirildi.
