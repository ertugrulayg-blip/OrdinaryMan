# SIRADAN ADAM / ORDINARY MAN — Bölüm 1: TRUVA
## Yönetmen ve sanat yönetmeni notları (demo v2, 83 sn)

### Tek cümlelik pitch
Kadıköy'de bir kahvede TV belgeseline “On yıl mı? Ben o şehri bir haftada alırdım” diyen Ufuk, çayının girdabından
Truva'ya düşer; merdivenli parlak planı on beş saniyede çöker. Tarih 1, Ufuk 0.

### v2 güncellemesi: tek deneme yok, hızlı montaj var
İlk kurguda Ufuk merdivenden düşüp hemen pes ediyordu. Yeni kural: **Ufuk asla tek denemede vazgeçmez.**
Merdivenden sonra yedi plan daha, hızlı hızlı; her biri “yapacak… olmayacak” ritminde (bir saniye kurulum,
bir saniye felaket) ve sol üstte deneme sayacı (#2…#8):
1. Merdiven (asıl sahne) · 2. Mancınık: surun yüzüne yapışır · 3. Çay kaşığıyla tünel: yanlış taraftan çıkar ·
4. Tek kişilik koçbaşı: BONK · 5. Kapıyı çalar, “Hello? Delivery!”: kapak suratına kapanır ·
6. Mızrakla sırıkla atlama: surun dörtte biri · 7. Miğfer ve güneş gözlüğüyle kılık: nöbetçi yine sorar,
cevap yine “…Kadıköy.” (geri dönüş esprisi), oklar · 8. “Fine. I'll just climb.”: çıplak elle, hemen kayar.
Sonra pes: “…Okay. Two weeks.” Ve yeni **aydınlanma** sahnesi: yerde oturan Ufuk'un gözü önünde Akhalar tahta atı
kapıya sürer, kapı açılır, at içeri girer. Ufuk: “Ohh… a horse.” Tarih 1, Ufuk 0.
Her başarısızlığın gerçek bir sebebi var: surlar yüksek ve kalın, temeller kaya, kapı bronz kaplı, nöbetçi uyanık.
Truva'yı on yıl sonra düşüren güç değil, hileydi.

### Aldığım kararlar ve nedenleri

**1. İki dünya, iki görsel dil.**
Kahve sıcak, tam renkli, fırça dokulu modern çizgi film. Truva ise **Attika siyah figür vazo**: kil turuncusu zemin,
siyah figürler, kazınmış çizgiler, kırmızı/beyaz vurgular, kadrajın altında ve üstünde menderes bordürü.
Ufuk Truva'da bile **kendi renklerinde** kalır: o, vazonun üstüne yanlışlıkla düşmüş bir yabancı. Tek bakışta
“bu adam buraya ait değil” okunur; diyalog gerektirmez, global izleyici için birinci şart buydu.
Her bölümün dünyası kendi dönem sanatıyla çizilecek (Napolyon: ampir yağlı boya, Titanik: 1912 kartpostal, vb.).

**2. Tekrarlayan motif: ince belli çay bardağı.**
Portal o (girdap çayın yüzeyinden açılır), Ufuk'un elinden hiç düşmez, her felakette sağ kalır ve kapanış kartının
kahramanıdır. Seriye marka nesnesi + oyuncak/merch potansiyeli.

**3. Catchphrase “Emin misin?” her dilde Türkçe kalır.**
Garson Rıza'nın tek repliği; İngilizce versiyonda altyazıyla verilir. Seriye yerel bir imza, “Bazinga” etkisi.
Kapanışta çay girdabıyla birlikte tekrar duyulur.

**4. Komedi yapısı (bu bölümün ritmi).**
Övünme (6.9 sn) → portal (17) → zafer pozu (21–26) → plan (26) → bitmeyen sur (30–36) → kibar Truvalı nöbetçi:
“Excuse me. Where are you from?” (36.5) → sessizlik, “…Kadıköy.” (40) → merdiven geri devrilir (42–44) →
yerde, kuşlar, çay hâlâ dolu, bir yudum (46–49) → “…Okay. Two weeks.” (49) → kart: ORDINARY MAN · HISTORY 1 · UFUK 0.
En büyük gülme “Kadıköy” sessizliğine bırakıldı: kamera sur tepesinden yarım saniye uzaklaşıp minicik Ufuk'u gösterir.

**5. Ses ve müzik: tek melodi, iki çalgı.**
Müzik tamamen kodla sentezlendi (numpy, örnek yok). Hicaz makamında tek bir tema: kahvede saz benzeri mızrap + darbuka,
Truva'da aynı tema lir + def ile. İki dünya müzikte kafiyeli; kapanışta ikisi birlikte çalar. Efektler (çay dökme,
girdap, kayan düdük, zırh şıngırtısı, oklar, merdiven gıcırtısı, çöküş, kuşlar, hüzünlü trombon) da sentez.

**6. Oyuncu seçimi (ElevenLabs, eleven_v4).**
- Anlatıcı: *Giles* — ağırbaşlı BBC belgesel tonu; kahvenin TV'sinden geldiği için bant genişliği daraltılıyor.
- Ufuk: *Serhat Topcu* — rahat, kendinden emin, hafif Türk aksanlı İngilizce. Alternatif çekim: *Alan Ace* (daha
  karikatür). Benim tercihim Serhat: aksan, karakterin “sıradan Kadıköylü” olmasını destekliyor.
- Rıza: *Recep Sağlık* — kuru, tek kelimelik ironi.
- Truvalı nöbetçi: *Nick* — aşırı kibar İngiliz. Antik savaşçının nezaketi şakanın kendisi.

**7. Teknik.**
Animasyon ClaudeAnimationBase (p5.js + p5.brush) ile: her kare zamanın saf fonksiyonu, el çizimi “boil” titreşimi,
squash/stretch, kamera. Ufuk ve Rıza için 5 açılı, 12 ifadeli karakter kitleri kuruldu (`out/sheets`). Render 12 fps
(bilinçli “on twos” animasyon hissi), 24 fps'e kodlanıyor.

### Ek çıktılar (diğer becerilerin vitrini)
- `extras/ep01_vase_keyart.jpg` — **müze amforası anahtar görseli** (claude çizim becerisi, siyah figür kütüphanesi):
  vazonun frizinde Akhalar surlara koşuyor, altta çok gerideki tek koşucu “ΟΥΦΟΥΚ”, üzerinde “ΙΣΤΟΡΙΑ Α · ΟΥΦΟΥΚ Ο”
  (Tarih 1 · Ufuk 0). Sosyal medya / bölüm kapağı.
- `extras/gercekte/gercekte_ne_oldu.mp4` — **“Gerçekte ne oldu?”** beyaz tahta kartı (HandDraw becerisi, 17 sn):
  her bölümün sonuna eğitici bir kuyruk. Seri hem güldürsün hem öğretsin: “Merdiven değil, hile: tahta at.”

### Bilinen eksikler (dürüst liste)
- Seslendirme dosyaları gece bulut ortamının ağ politikası yüzünden indirilemedi; sabah yalnızca
  elevenlabsusercontent.com adresine izin veren kişisel bir ortam açılıp indirildi ve miks tamamlandı.
- Yerde yatan Ufuk'un yüz okunurluğu, toz bulutlarının düzlüğü, uzak gemilerin küçüklüğü: ikinci turda.
- Truva'daki Yunan figürleri henüz tek tip; final seride kalkan desenleri ve kişilik farkları eklenmeli.

### Sonraki adımlar (önerim)
1. Bölüm İngilizce, Türkçe altyazılı yayınlanır (karar).
2. Ayrıca Türkçe dublaj: aynı sahne dosyası, `LINES.json`'a TR replikler; ağız zamanlamaları otomatik.
3. Bölüm 2 adayı: **Napolyon / Rusya kışı** (“Ben olsam kışın girmezdim”) — dönem sanatı: ampir yağlı boya.
4. Bölüm süresi hedefi: 60–90 sn dikey + yatay (Shorts/Reels/TikTok önce, sonra YouTube derlemesi).
