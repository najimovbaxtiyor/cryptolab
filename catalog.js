export const loc=(a,b,c)=>[a,b,c]; const L=loc;
export const classicalItems=[
['caesar','Sezar / Caesar','3',L('Siljitish','Сдвиг','Shift'),'C = (P+k) mod 26'],
['atbash','Atbash','',L('Teskari alifbo','Обратный алфавит','Reverse alphabet'),'C = 25−P'],
['vigenere','Vigenère','KALIT',L('Takrorlanuvchi kalit','Повторяющийся ключ','Repeating key'),'Cᵢ = (Pᵢ+Kᵢ) mod 26'],
['affine','Affine','5,8',L('Modul va teskari element','Модуль и обратный элемент','Modular inverse'),'C = (aP+b) mod 26'],
['substitution','Substitution','QWERTYUIOPASDFGHJKLZXCVBNM',L('Alifbo permutatsiyasi','Перестановка алфавита','Alphabet permutation'),'C = π(P)'],
['railfence','Rail Fence','3',L('Zigzag qatorlar','Зигзаг','Zigzag rows'),'P → zigzag → C'],
['columnar','Columnar','ZEBRA',L('Kalit bo‘yicha ustunlar','Столбцы по ключу','Key-sorted columns'),'P → columns → C'],
['playfair','Playfair','MONARCHY',L('5×5 juftliklar; I/J birlashadi, X/Q to‘ldiradi','Пары 5×5; I/J, заполнение X/Q','5×5 digraphs; I/J, X/Q padding'),'5×5 · digraph'],
['hill','Hill','3,3,2,5',L('2×2 matritsa; toq uzunlikka X','Матрица 2×2; X при нечётной длине','2×2 matrix; X for odd length'),'C = KP mod 26'],
['bifid','Bifid','CRYPTO',L('Polibiya koordinatalari; I/J, davr 5','Координаты Полибия; I/J, период 5','Polybius coordinates; I/J, period 5'),'rows + columns'],
['scytale','Scytale','3',L('O‘ram jadvali','Таблица скиталы','Scytale grid'),'P → rows → columns'],
['rot13','ROT13','',L('13 pozitsiyali siljitish','Сдвиг на 13','13-letter shift'),'C = (P+13) mod 26'],
['autokey','Autokey','QUEEN',L('Kalit ochiq matn bilan uzayadi','Ключ расширяется открытым текстом','Key extended with plaintext'),'K = key || P'],
['beaufort','Beaufort','FORT',L('Kalitdan matnni ayirish','Вычитание текста из ключа','Subtract plaintext from key'),'C = (K−P) mod 26'],
['gronsfeld','Gronsfeld','314',L('Raqamli kalit','Цифровой ключ','Numeric key'),'Cᵢ = (Pᵢ+Kᵢ) mod 26'],
['adfgx','ADFGX','CRYPTO/ZEBRA',L('Polibiya + ustunlar; kalit1/kalit2','Полибий + столбцы; ключ1/ключ2','Polybius + columns; key1/key2'),'A D F G X'],
['foursquare','Four-square','EXAMPLE/KEYWORD',L('To‘rt kvadrat; I/J va X','Четыре квадрата; I/J и X','Four squares; I/J and X'),'4 × 5×5']
];
export const mathItems=[
['mod','Modulo','29,26',L('a,m','a,m','a,m'),'a mod m'],['gcd','EKUB / GCD','84,30',L('a,b','a,b','a,b'),'gcd(a,b)'],['inverse','Modular inverse','5,26',L('a,m','a,m','a,m'),'a·a⁻¹ ≡ 1'],['phi','Euler φ','26',L('n','n','n'),'φ(n)'],['legendre','Legendre','3,7',L('a,p','a,p','a,p'),'(a/p)'],['matrix','Hill matrix inverse','3,3,2,5',L('a,b,c,d','a,b,c,d','a,b,c,d'),'K⁻¹ mod 26'],
['rsa','RSA','61,53,17,65',L('p,q,e,m — kichik sonlar','p,q,e,m — малые числа','p,q,e,m — small numbers'),'C = Mᵉ mod n'],
['dh','Diffie–Hellman','23,5,6,15',L('p,g,a,b','p,g,a,b','p,g,a,b'),'K = gᵃᵇ mod p'],
['elgamal','ElGamal','23,5,6,3,10',L('p,g,x,y,m','p,g,x,y,m','p,g,x,y,m'),'c₂ = M·hʸ'],
['dlog','Discrete logarithm','23,5,8',L('p,g,h','p,g,h','p,g,h'),'gˣ ≡ h mod p'],
['factor','Fermat / Pollard ρ','8051',L('n — faktorlash','n — факторизация','n — factorization'),'n = p·q'],
['ec','Elliptic curve','17,2,2,5,1,6,3',L('p,a,b,x₁,y₁,x₂,y₂','p,a,b,x₁,y₁,x₂,y₂','p,a,b,x₁,y₁,x₂,y₂'),'y² = x³+ax+b']
];
export const modernItems=[
['aes','AES-256-GCM','',L('Autentifikatsiyalangan shifrlash; parol','Аутентифицированное шифрование; пароль','Authenticated encryption; passphrase'),'AES-GCM + PBKDF2'],
['sha256','SHA-256','',L('256 bit xesh','256-битный хеш','256-bit digest'),'H(M)'],
['sha512','SHA-512','',L('512 bit xesh','512-битный хеш','512-bit digest'),'H(M)'],
['hmac','HMAC-SHA-256','',L('Kalitli autentifikatsiya','Код аутентификации с ключом','Keyed authentication'),'H(K⊕opad || H(K⊕ipad || M))'],
['pbkdf2','PBKDF2','',L('Paroldan kalit olish; ixtiyoriy Base64 salt','Вывод ключа; необязательная соль Base64','Key derivation; optional Base64 salt'),'PBKDF2-HMAC-SHA256'],
['ecdsa','ECDSA P-256','',L('Raqamli imzo va tekshirish','Цифровая подпись и проверка','Digital signature and verification'),'Sign(sk,M); Verify(pk,M,sig)']
];
export const pages=[
['dashboard','⌂',L('Bosh sahifa','Главная','Overview')],['lab','⌘',L('Shifrlash laboratoriyasi','Лаборатория шифрования','Cipher laboratory')],['library','▤',L('Algoritmlar kutubxonasi','Библиотека алгоритмов','Algorithm library')],['analysis','⌕',L('Kriptotahlil','Криптоанализ','Cryptanalysis')],['compare','▥',L('Taqqoslash','Сравнение','Comparison')],['math','∑',L('Matematik laboratoriya','Математическая лаборатория','Math laboratory')],['lessons','◷',L('Interaktiv darslar','Интерактивные уроки','Interactive lessons')],['quiz','✓',L('Test va mashqlar','Тесты и упражнения','Quizzes & exercises')],['progress','◉',L('Natijalarim','Мои результаты','My progress')],['history','↺',L('Amallar tarixi','История операций','Operation history')],['settings','⚙',L('Sozlamalar','Настройки','Settings')],['about','ⓘ',L('Loyiha haqida','О проекте','About')]
];
