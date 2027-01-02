// HABER LİSTESİ. Yeni haber eklemek için bir { ... }, bloğunu kopyala, en üste yapıştır, içini değiştir.
//   tarih  : "YIL-AY-GÜNTsaat:dakika"
//   kaynak : ana sayfada her kaynağın en yeni haberi görünür (Arena Game, PEPI: Drive, PEPI.GG, PEPI Müzik, YouTube, PEPI...)
//   tur    : "yama" (oyun güncellemesi), "duyuru", "muzik" ya da "video"
//   madde  : yama notundaki satırlar, yoksa sil
//   sahne  : false yazarsan ana sayfadaki büyük haberlere girmez
// YouTube'a yüklenen yeni videolar ve oyunların GitHub güncellemeleri buraya yazmadan kendiliğinden çıkar.

window.HABERLER = [
{
  id: "pmw-ucus-127",
  tarih: "2027-01-02T15:28",
  kaynak: "PMW", tur: "duyuru",
  baslik: "PMW'de Cthulhu artık uçuyor",
  ozet: "Derin Uyanış'ta dev karşılık veriyor. Kalbi açılınca seni de alıp havalanıyor, gökte vücuduna tutunup kesiyorsun.",
  madde: [
    "Kolunu savuruyor, gözlerinden lazer atıyor, kanatlarıyla rüzgâr yapıyor",
    "Altı göz bitince uçuyor: beş damarına tutunup kes, sonra kalbine sapla",
    "Zincirde sallanırken sol tık tek bıçakla kesiyor, yarı güçte",
    "Yarasalara zincir atıp kendini onlara çekebiliyorsun",
    "Rütbe süreleri değişti: P.E.P.I. 4:30 altı, PEPİNO 7:30 altı",
    "Online oynamak için herkesin 12.7.0'a geçmesi gerekiyor"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pmw-derin-126",
  tarih: "2027-01-02T13:09",
  kaynak: "PMW", tur: "duyuru",
  baslik: "PMW'de denizden dev uyandı",
  ozet: "Yüz metrelik Cthulhu'ya zincirle tırman, altı gözünü kes, kalbine sapla. İkili battle royale ve yeni zombi haritası da geldi.",
  madde: [
    "Derin Uyanış: Kaos Parkuru'nun yeni haritası. Süreye göre P.E.P.I., PEPİNO ya da POOPİ rütbesi alırsın",
    "Pepi Royale adası büyüdü ve engebeli oldu, volkan yenilendi",
    "Pepi Royale İkili: yere düşen takım arkadaşını kaldır",
    "Zombide Lanetli Lunapark haritası ve beş adımlık gizli görev",
    "8 yeni alt tier silah geldi, eski zayıf silahlar güçlendi",
    "Battle royale botları kayıyor, zıplıyor, duvardan sekiyor",
    "Online oynamak için herkesin 12.6.0'a geçmesi gerekiyor"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pmw-esya-125",
  tarih: "2027-01-01T23:42",
  kaynak: "PMW", tur: "duyuru",
  baslik: "PMW'de eşyalar artık elle fırlatılıyor",
  ozet: "Sandalyeyi kap, katile fırlat. Katil Kim'de haritadan dışarı çıkma açığı da kapandı.",
  madde: [
    "Yerdeki eşyaları E ile al, sol tıkla fırlat, E ile bırak",
    "Otel ve köşke vazo, sandalye, tencere, bavul gibi 33 eşya geldi",
    "Katil Kim'de fırlatılan eşya öldürmez, savurup sersemletir",
    "Katil Kim haritalarından ve duvarlı haritalardan dışarı çıkılamıyor",
    "Online oynamak için herkesin 12.5.0'a geçmesi gerekiyor"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pmw-dev-124",
  tarih: "2027-01-01T22:09",
  kaynak: "PMW", tur: "duyuru",
  baslik: "PMW'de devler yenilendi",
  ozet: "Titan, Dr. Pepi, Pe ve Cthulhu baştan modellendi. Cthulhu ve Pe artık kendi müziğiyle geliyor.",
  madde: [
    "Titan, Dr. Pepi ve robotları, Pe ve yaratıkları, Cthulhu ve askerleri yeni modellerle geldi",
    "Maç kurarken kazanmak için gereken leş sayısını seçebiliyorsun",
    "Silahlar nadirliğine göre çıkıyor, Pepino maçta en fazla 2-3 tane",
    "Kor kılıç kestiğin yöne doğru savruluyor, taret daha yavaş sıkıyor",
    "Katil Kim'de bıçak geri döndü: sol tık saplar, sağ tık fırlatır",
    "Online oynamak için herkesin 12.4.0'a geçmesi gerekiyor"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pmw-harita-123",
  tarih: "2027-01-01T21:34",
  kaynak: "PMW", tur: "duyuru",
  baslik: "PMW'nin bütün haritaları yenilendi",
  ozet: "Binalar, eşyalar ve zeminler baştan yapıldı. Kor kılıç artık savurduğun yönden ikiye bölüyor.",
  madde: [
    "Mahalleden Pepi Royale adasına kadar bütün haritalar yeniden modellendi",
    "Kor kılıç rakibi fareyi savurduğun eksenden ikiye bölüyor",
    "Ayarlara FOV ve silah FOV eklendi, modlar gruplara ayrıldı",
    "Taret, bomba, sandık ve kargo yeni modellerle geldi",
    "Takılan sesler, kapıya gelen merdivenler ve büyük adaya ikinci kez girememe düzeltildi",
    "Online oynamak için herkesin 12.3.0'a geçmesi gerekiyor"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pmw-silah-122",
  tarih: "2027-01-01T18:40",
  kaynak: "PMW", tur: "duyuru",
  baslik: "PMW silahları yenilendi",
  ozet: "Poopi'den P.E.P.I.'ye bütün özel silahların görünümü baştan yapıldı.",
  madde: [
    "Altı tier'daki silahların modelleri yenilendi",
    "Ortaçağ silahları, yiyecekler ve dört bıçak modeli de elden geçti",
    "Altın parçalar artık metal gibi parlıyor",
    "Topçu telsizi ve AC-130 cihazı nişan alırken ekranı kapatmıyor"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pmw-sis",
  tarih: "2027-01-01T17:11",
  kaynak: "PMW", tur: "duyuru",
  baslik: "Katil Kim'e sis çöktü",
  ozet: "Katil Kim artık karanlık ve sisli. Ölünce kalanları istediğin açıdan ya da kendi gözlerinden izleyebiliyorsun.",
  madde: [
    "Katil Kim: gece karanlığı, kısık lambalar ve yerde sürüklenen sis",
    "İzlerken kamerayı fareyle çevir, tekerlekle yaklaş",
    "T tuşu: izlediğin kişinin gözünden bak",
    "Sol tık sıradaki, sağ tık önceki oyuncu"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pmw-genkar",
  tarih: "2026-12-31T17:21",
  kaynak: "PMW", tur: "duyuru",
  baslik: "PMW'ye Dr. Pepi ve Pe geldi",
  ozet: "Kızıl gökten inen Dr. Pepi rakibini tek eliyle kaldırıyor, uzaylı Pe ise vurduğunu tuhaf yaratıklara çeviriyor. İkisi de P.E.P.I. seviyesinde.",
  madde: [
    "Dr. Pepi: yakala, fırlat, diz çöktür, ışın, dört robot muhafız ve taht",
    "Pe: DNA ekranından kafa, bacak, ek ve boy seç, 375 farklı yaratık yap; birbirlerine dalıp patlıyorlar",
    "P.E.P.I. silahları artık maçların yarısında ve yalnızca bir tane çıkıyor",
    "Pepi Royale cilalandı, arkadaşla haritaya girmek hızlandı",
    "Dönen Küp'te silahlar çıkıyor, ana silahların modelleri yenilendi"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pmw-cthulhu",
  tarih: "2026-12-30T22:00",
  kaynak: "PMW", tur: "duyuru",
  baslik: "PMW'ye Cthulhu, on yeni silah ve Pepitraz geldi",
  ozet: "Sislerin içinden Cthulhu'yu çağır, minyonlarını strateji oyunu gibi yönet. Online bağlantı da yenilendi: düşersen oyun seni kendisi geri bağlıyor.",
  madde: [
    "Yeni en üst silah seviyesi: P.E.P.I.",
    "Dart maymunu, taret, futbol topu, güdümlü füze, topçu atışı, Koca Baba zırhı ve dahası",
    "Pepi Royale: büyüyen ada ve küçük hapishane adası Pepitraz",
    "Katil Kim: katil artık yakaladığını yiyen bir yaratık",
    "AC-130 yerden görünüyor, akıllı tabanca on kişiye kadar kilitleniyor",
    "Yeni menü müziği geldi, oyuncu pazarı kalktı"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pmw-kilic",
  tarih: "2026-12-29T05:37",
  kaynak: "PMW", tur: "duyuru",
  baslik: "PMW'ye Kılıç Meydanı ve Dönen Küp geldi",
  ozet: "Kılıcı farenle kendin savur, altı yüzünde de yürünen dönen bir küpün üstünde savaş. Ölümler de artık silaha göre değişiyor.",
  madde: [
    "Kılıç Meydanı: beş ortaçağ silahı, düşen zırhlar, kopan kollar",
    "Dönen Küp: kenardan atla, yer çekimi seni öbür yüze çeksin",
    "Zombi: tekmeyle yere ser, uzuvlarını kopar, bossa dikkat et",
    "Saklambaç: baktığın eşyayı kopyala, araba ya da dinozor bile olabilirsin",
    "Zombi, Katil Kim, Saklambaç ve Kılıç Meydanı botsuz da oynanıyor"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pmw-zombi",
  tarih: "2026-12-29T03:04",
  kaynak: "PMW", tur: "duyuru",
  baslik: "PMW'ye Zombi, Katil Kim ve Saklambaç geldi",
  ozet: "Hep birlikte zombi turlarına dayan, aranızdaki katili bul ya da ağaç olup saklan. Skinini de artık başka oyunculara satabilirsin.",
  madde: [
    "Zombi: duvardan silah al, kapı aç, şans kutusunu dene, düşen arkadaşını kaldır",
    "Katil Kim: bir katil, bir şerif, gerisi masum",
    "Saklambaç: eşya olup saklan, avcılar beklerken Pepris oynasın",
    "Üç yeni harita: Pepi Palas, Gıcırtı Köşkü ve Lanetli Hal",
    "Oyuncu pazarı, breakdance düellosu, altın bıçak ve maç sonunda harita oylaması"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pmw-ac130",
  tarih: "2026-12-28T22:05",
  kaynak: "PMW", tur: "duyuru",
  baslik: "PMW'ye AC-130, polis ve iki yeni harita geldi",
  ozet: "Uçaktan haritayı döv, rakibini polise ihbar et ya da fotoğrafını çekip yok et. Arkadaşlarla oynarken olan takılmalar da düzeldi.",
  madde: [
    "Beş yeni silah: AC-130, ihbar telefonu, fotoğraf makinesi, metal sopa ve dans bombası",
    "Büyük haritalar: Tozlu Yokuş ve Antika",
    "Takım Savaşı haritaları küçük, orta ve büyük diye ayrıldı",
    "Bomba modunda botlar takım hâlinde oynuyor, yerde özel silahlar var",
    "Çevrimiçi oyun daha akıcı"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pmw-royale",
  tarih: "2026-12-28T22:00",
  kaynak: "PMW", tur: "duyuru",
  baslik: "PMW'ye Pepi Royale ve Bomba modu geldi",
  ozet: "24 kişi uçan limuzinden Pepi Adası'na atlıyor, son kalan kazanıyor. Bomba modunda ise turlar, alışveriş ve rütbe var.",
  madde: [
    "Pepi Royale: 23 bölgeli ada, sandıklar, kalkan için ayran, daralan fırtına",
    "Bomba: 4'e 4, bombayı kur ya da çöz, 6 tur alan kazanır",
    "Yeni silahlar: AK47 ve kendi kilitlenen akıllı tabanca",
    "Çılgın Silah Yarışı: oyundaki bütün silahlar sırayla"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pmw",
  tarih: "2026-12-27T01:43",
  kaynak: "PMW", tur: "duyuru",
  baslik: "Yeni oyun: PMW, Pepi Multiversal Warfare",
  ozet: "Mahallede geçen hızlı ve saçma bir FPS. İndirmeden tarayıcıda açılıyor, PEPI Client'ta da var.",
  madde: [
    "Botlara karşı tek başına ya da oda kurup linki atarak sekiz kişiye kadar arkadaşlarınla",
    "On mod: Herkes Tek, Takım Savaşı, Bayrak Kapmaca, Kaos Parkuru, Karambit Surf ve dahası",
    "On harita, dört bot seviyesi",
    "Otuz özel silah: ışın kılıcı, yerçekimi silahı, titan...",
    "Arkadaş listesi: açık olanı maçın ortasında bile çağır",
    "Odaya linkten giriliyor: client'tan oynayanla tarayıcıdan oynayan aynı maçta"
  ],
  gorsel: "img/pmw.webp",
  link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/", yazi: "PMW oyna"
},
{
  id: "pepi-client",
  tarih: "2026-12-26T02:30",
  kaynak: "PEPI Client", tur: "duyuru",
  baslik: "PEPI Client çıktı: bütün oyunlar tek programda",
  ozet: "Arena Game, PEPI: Drive, Son Kalan ve PEPI.GG artık tek yerden iniyor, açılıyor ve güncelleniyor.",
  madde: [
    "Arena Game kendi exe'siyle kuruluyor: masaüstüne koy, client kapalıyken de aç",
    "Exe'den kurduğun odaya arkadaşın tarayıcıdan girebiliyor",
    "Oyunlara güncelleme gelince haber veriyor, yama notları içinde",
    "Oynamadığın oyunu client'tan siliyorsun",
    "Windows 10 ve 11 için, 3 MB, kurulum istemiyor"
  ],
  gorsel: "img/client-arena.jpg",
  link: "https://github.com/Badi-M/pepi-client/releases/latest/download/PEPI-Client.exe", yazi: "PEPI Client'ı indir"
},
{
  id: "drive-radyo",
  tarih: "2026-12-26T01:23",
  kaynak: "PEPI: Drive", tur: "yama",
  baslik: "PEPI: Drive'ın radyosunda Kral FM çalıyor",
  ozet: "Araba radyosu artık canlı yayın veriyor: Kral FM, Süper FM ve JoyTürk. Windows sürümü de kendini yenilemeye başladı.",
  madde: [
    "Radyoda üç canlı istasyon ve kendi ses düğmesi",
    "Müzik, motor, hava ve diğer sesler ayrı ayrı ayarlanıyor",
    "Yolda ilerledikçe daha yeni arabalar ve dört yeni motor çıkıyor",
    "Esc ekranında herkesin pingi yazıyor",
    "Windows sürümü 1.0.2: bunu bir kere kendin kur, sonrakiler oyunu kapatınca kuruluyor. Yolculuğun yerinde kalıyor"
  ],
  gorsel: "img/drive.webp",
  link: "https://yagizdas.github.io/pepi-drive/", yazi: "PEPI: Drive oyna"
},
{
  id: "pepi-6-yasinda",
  tarih: "2026-12-26T00:00",
  kaynak: "PEPI", tur: "duyuru",
  baslik: "PEPI 6 yaşında, doğum günümüz kutlu olsun",
  ozet: "Kanaldaki en eski video PEPI KOMİK ANLAR 1, 26 Aralık 2020'de yüklendi.",
  video: "vSq2tWspKZo",
  link: "https://www.youtube.com/watch?v=vSq2tWspKZo", yazi: "İlk videoyu izle"
},
{
  id: "arena-1-6-1",
  tarih: "2026-12-25T22:58",
  kaynak: "Arena Game", tur: "yama", sahne: false,
  baslik: "Arena Game Yama 1.6.1: online odalarda daha az gecikme",
  ozet: "Oda yedek hatta düşse bile oyun arkada doğrudan bağlantıyı denemeye devam ediyor, kurulunca maç kesilmeden ona geçiyor.",
  madde: [
    "Odaya katılan oyuncunun karakteri tıklar tıklamaz yürüyor",
    "Ping yükselince altında sebebi yazıyor",
    "Ayarlara Grafik seçeneği geldi, zorlanan bilgisayarda oyun kendisi hafifliyor"
  ],
  gorsel: "img/arena-secim.webp",
  link: "https://yagizdas.github.io/arena_game/", yazi: "Arena Game oyna"
},
{
  id: "arena-1-6",
  tarih: "2026-12-25T22:12",
  kaynak: "Arena Game", tur: "yama",
  baslik: "Arena Game Yama 1.6: 140 augment geldi, eve dönmek kalktı",
  ozet: "1, 5, 11 ve 14. seviyede üç karttan birini seçiyorsun. Sınıfların adı Dumb Ass, Normal Ass ve Smart Ass.",
  madde: [
    "100 augment herkese açık, 40 tanesi karakterlerin kendi yeteneklerine özel. Her kartı bir kere değiştirebiliyorsun",
    "Dükkân maç başında ve her ölünce açılıyor. Koridora can dolduran çaylar kondu",
    "Bütün vuruş ve yetenek sesleri baştan yapıldı",
    "Menüde profil ve arkadaş listesi: arkadaşını tek tıkla odana çağırıyorsun",
    "Statların altta solda duruyor, C'ye basınca kalanı da çıkıyor",
    "Barış, Berkay, Bora, Kemal ve İkiz güçlendi. Emre, Kaan, Cihan ve Ozan biraz zayıfladı"
  ],
  gorsel: "img/arena-1-6.webp",
  link: "https://yagizdas.github.io/arena_game/", yazi: "Arena Game oyna"
},
{
  id: "drive-alti-kisi",
  tarih: "2026-12-25T20:07",
  kaynak: "PEPI: Drive", tur: "yama",
  baslik: "PEPI: Drive'da altı kişi tek arabaya biniyor",
  ozet: "Koltuk yetmeyen tavana, kaputa, bagaja ya da kasaya oturuyor. Yolun kenarına da adresli kargo ve yan yollar geldi.",
  madde: [
    "Kargo iple bağlanıyor, sert kazada ip kopuyor",
    "Kargoların teslim adresi var: ilerideki depo, bir bina ya da köprü altı",
    "Yan yollar kumar: yarısı çıkmaz",
    "Yolda goril ve rakip arabalar çıkabiliyor, artık tekme de var",
    "V arabayı dışarıdan gösteriyor, P silecekleri açıyor, korna N'ye geçti"
  ],
  gorsel: "img/drive-menu.webp",
  link: "https://yagizdas.github.io/pepi-drive/", yazi: "PEPI: Drive oyna"
},
{
  id: "arena-1-5",
  tarih: "2026-12-25T20:06",
  kaynak: "Arena Game", tur: "yama",
  baslik: "Arena Game Yama 1.5: spiker geldi, karakterler kütük gibi koşmuyor",
  ozet: "Double kill'i artık biri bağırarak sayıyor. Karakterler dizinden belinden bükülüyor, haritaların boş yerleri uçurum ve deniz oldu.",
  madde: [
    "Spiker: first blood, double kill, triple kill, seriler, kuleler, victory ve defeat. Sesi ayrı ayarlanıyor",
    "Her devirmede ekranda kimin kimi devirdiği yazıyor",
    "Koşu, vuruş ve yetenek hareketleri baştan ayarlandı",
    "PEPI Meydanı'nın etrafı uçurum ve kemerli duvar, Yeditepe'nin etrafı deniz ve fakülteler",
    "Duvarın arkasındaki avlu daraldı, artık taş döşeli",
    "Eski sürümle aynı odaya girilmiyor: sayfayı Ctrl + F5 ile yenile"
  ],
  gorsel: "img/arena-1-5.webp",
  link: "https://yagizdas.github.io/arena_game/", yazi: "Arena Game oyna"
},
{
  id: "pepi-gg-1-5",
  tarih: "2026-12-25T20:00",
  kaynak: "PEPI.GG", tur: "duyuru",
  baslik: "PEPI.GG Yama 1.5'e yetişti: bütün yetenekler yeniden yazıldı",
  ozet: "On karakterin yeni yetenekleri ve pasifleri sayılarıyla sitede. Kaan nişancı, Ozan tank, Berkay dalıcı oldu, buildleri de ona göre.",
  madde: [
    "Her karakterin pasifi, yetenek sayıları, kombosu ve duruma göre itemleri yeni",
    "Güç sıralaması yeni karakter değerleriyle oynanan 150 bot maçından",
    "İtemler artık oyundaki resimleriyle görünüyor",
    "Mekanikler sayfasında kötü ikiz bosslar, çalılar ve bekçi var"
  ],
  gorsel: "img/pepigg-1-5.webp",
  link: "https://badi-m.github.io/MEMO-GG/", yazi: "PEPI.GG'yi aç"
},
{
  id: "arena-1-4",
  tarih: "2026-12-25T19:16",
  kaynak: "Arena Game", tur: "yama",
  baslik: "Arena Game Yama 1.4: karakter seçme ekranı, pasifler ve kar",
  ozet: "Oyunun görünüşü baştan aşağı değişti, maçtan önce süreli karakter seçme ekranı geldi. Bora'nın ultisi de rakipleri birbirine düşürüyor.",
  madde: [
    "Lobiden sonra 40 saniyelik karakter seçme ekranı, orada PEPI şarkıları çalıyor",
    "On karakterin hepsine birer pasif",
    "Bora R: rakip takım mağara adamı olup 4 saniye birbirini dövüyor",
    "Kemal R: sürüyle birlikte kendisi de atlıyor, hedef devrilirse bir daha",
    "Barış Q: üç basış arasında kısa bir ara var, uzun bekleme kısaldı",
    "Yeni ışık, kar, sis ve arayüz. Menüde yama notları ve fan art"
  ],
  gorsel: "img/arena-1-4.webp",
  link: "https://yagizdas.github.io/arena_game/", yazi: "Arena Game oyna"
},
{
  id: "pepi-gg",
  tarih: "2026-12-25T05:41",
  kaynak: "PEPI.GG", tur: "duyuru",
  baslik: "League of Pepi artık PEPI.GG, on yeni karakterin buildi hazır",
  ozet: "Arena Game baştan değişti, rehber de değişti. Barış'tan İkiz'e herkesin buildi, yetenek sırası ve kime karşı zorlandığı yeni sürümle yeniden çıkarıldı.",
  madde: [
    "On karakterin bütün yetenekleri, ulti açıkken gelenler dahil, sayılarıyla yazıldı",
    "26 item yeni adlarıyla dizildi, kimin alması gerektiği güncellendi",
    "Beş bossun buff'ları ve kampüsün kuralları Mekanikler sayfasında",
    "Eski link aynen çalışıyor"
  ],
  gorsel: "img/pepigg.webp",
  link: "https://badi-m.github.io/MEMO-GG/", yazi: "PEPI.GG'yi aç"
},
{
  id: "arena-yeni-karakterler",
  tarih: "2026-12-25T05:01",
  kaynak: "Arena Game", tur: "yama",
  baslik: "Arena Game'de Kaan'lar gitti, artık karakterler biziz",
  ozet: "On yeni karakter, Yeditepe kampüsü, rastgele gelen beş boss ve arkada PEPI şarkıları. Gecenin yama notları:",
  madde: [
    "Barış, Berkay, Bora, Cihan, Emre, Kaan, Kemal, Mehmet, Ozan ve İkiz kendi modelleri ve yetenekleriyle geldi",
    "Bora kafasını söküp yuvarlıyor, ultisi bütün rakipleri 5 saniye mağara adamı yapıyor",
    "Barış'ın Q'su üç kere üst üste basılıyor, Berkay öfke barı dolunca ayağa kalkıyor",
    "Yeni harita: fakülteleri, avlusu ve kulüp stantlarıyla Yeditepe kampüsü",
    "Beş boss: Kaan'ı Yuttum, Playlist Kaseti, Neon Robot, Zevgi Plağı ve Okyanus Burger. Hangisinin geleceği her seferinde değişiyor",
    "Seviye atlamak yaklaşık %19 hızlandı, botlar biraz kolaylaştı",
    "Eski sürümle aynı odaya girilmiyor: sayfayı Ctrl + F5 ile yenile"
  ],
  gorsel: "img/arena.webp",
  link: "https://yagizdas.github.io/arena_game/", yazi: "Arena Game oyna"
},
{
  id: "league-of-pepi",
  tarih: "2026-12-25T00:54",
  kaynak: "PEPI.GG", tur: "duyuru",
  baslik: "League of Pepi açıldı, bütün Kaan'ların buildi burada",
  ozet: "Arena Game için rehber sitesi yayında. On karakterin buildi, yetenek sırası ve oyunda yazmayan ayrıntıları tek yerde.",
  madde: [
    "Karakterler: güç sıralaması, önerilen build ve kime karşı zorlandığı",
    "İtemler: dükkândaki 26 itemin tam olarak ne yaptığı",
    "Build yap: altı item seç, can, vuruş ve zırh hesabını gör, linkini kopyala"
  ],
  gorsel: "img/league-ilk.webp",
  link: "https://badi-m.github.io/MEMO-GG/", yazi: "PEPI.GG'yi aç"
},
{
  id: "drive-cam-atesi",
  tarih: "2026-12-25T00:44",
  kaynak: "PEPI: Drive", tur: "yama",
  baslik: "PEPI: Drive'da artık arabanın camından ateş ediliyor",
  ozet: "Gece gelen yama yolculuğu sertleştirdi: camdan sarkıp nişan al, bulduğun hurdayı arabana kaynakla.",
  madde: [
    "Arabanın camından nişan alıp ateş edebilirsin",
    "Hurda parçaları arabaya kaynaklanabiliyor",
    "Yeni görünüm: yıpranmış boya, pas, toz, yeni paneller ve yazılar"
  ],
  gorsel: "img/drive.webp",
  link: "https://yagizdas.github.io/pepi-drive/", yazi: "PEPI: Drive oyna"
},
{
  id: "drive-24-aralik",
  tarih: "2026-12-24T23:34",
  kaynak: "PEPI: Drive", tur: "yama",
  baslik: "PEPI: Drive ilk gününde yama üstüne yama aldı",
  ozet: "Oyun çıktığı akşam boyunca güncellendi. Öne çıkanlar:",
  madde: [
    "Cepler, bagaj, silah, mermi ve yumruk eklendi",
    "Karakter seçimi ve yeni ana ekran",
    "Üstüne düşen ya da sana fırlayan şeyler can yakıyor, kendi attıkların da",
    "Arabalar kazada gerçekten eziliyor ve daha kolay dağılıyor",
    "Tamir çekici geldi, arkadaşını omzunda taşıyabiliyorsun",
    "Can ve ihtiyaç göstergeleri ekranda"
  ],
  gorsel: "img/drive-menu.webp",
  link: "https://yagizdas.github.io/pepi-drive/", yazi: "PEPI: Drive oyna"
},
{
  id: "drive-windows",
  tarih: "2026-12-24T21:14",
  kaynak: "PEPI: Drive", tur: "duyuru",
  baslik: "PEPI: Drive'ın Windows sürümü çıktı",
  ozet: "Aynı oyun kendi penceresinde açılıyor, güncellemeleri kendisi indiriyor ve tarayıcıdan oynayanlarla aynı yolculuğa girebiliyor.",
  link: "oyunlar.html#drive", yazi: "İndirme linkine git"
},
{
  id: "biraz-bok",
  tarih: "2026-12-24T17:24",
  kaynak: "PEPI Müzik", tur: "muzik",
  baslik: "Müzik sitesi açıldı, yeni şarkı: Biraz Bok",
  ozet: "PEPI'nin bütün şarkıları sözleriyle birlikte tek sitede. Listenin başında feat. Memo ile Biraz Bok var.",
  gorsel: "img/kapak-biraz-bok.webp", kare: true,
  link: "https://badi-m.github.io/musics-pepi/#biraz-bok", yazi: "Şarkıyı dinle"
},
{
  id: "son-kalan",
  tarih: "2026-12-24T15:11",
  kaynak: "Son Kalan", tur: "duyuru", sahne: false,
  baslik: "Bu akşam ne oynuyoruz kavgasını çark bitiriyor",
  ozet: "Son Kalan yayında. Herkes oyununu yazıyor, her çevirişte biri eleniyor, son kalan oynanıyor.",
  gorsel: "img/cark.webp",
  link: "https://badi-m.github.io/Sona-Kalan-Bana-Kal-r/", yazi: "Çarkı aç"
},
{
  id: "arena-game-online",
  tarih: "2026-12-24T02:53",
  kaynak: "Arena Game", tur: "yama",
  baslik: "Arena Game yayında: online odalar 3'e 3 açılıyor",
  ozet: "On Kaan, iki takım, yıkılacak bir Bilgi Üniversitesi. İlk gecenin yama notları:",
  madde: [
    "Oyun çıktı: botlara karşı ya da online odada arkadaşlarınla",
    "Online odalar varsayılan olarak 3'e 3",
    "Maç başlamadan kaç oyuncu, kaç bot olduğu görünüyor",
    "Doğrudan bağlantı kurulamazsa şifreli yedek bağlantı devreye giriyor"
  ],
  gorsel: "img/arena-ilk.webp",
  link: "https://yagizdas.github.io/arena_game/", yazi: "Arena Game oyna"
}
];

// OYUN GÜNCELLEMELERİ. "son" tarihinden sonra GitHub'a gelen her güncelleme otomatik habere döner.
// Güncellemeyi yukarıya Türkçe haber olarak yazdıysan "son" tarihini ileri al ki iki kere çıkmasın.
window.DEPOLAR = [
{ repo: "Badi-M/PEPI-MULTIVERSAL-WARFARE", ad: "PMW", son: "2026-12-26T22:53:00Z", gorsel: "img/pmw-mac.webp", link: "https://badi-m.github.io/PEPI-MULTIVERSAL-WARFARE/" },
{ repo: "yagizdas/arena_game", ad: "Arena Game", son: "2026-12-25T21:51:00Z", gorsel: "img/arena-secim.webp", link: "https://yagizdas.github.io/arena_game/" },
{ repo: "yagizdas/pepi-drive", ad: "PEPI: Drive", son: "2026-12-25T22:24:00Z", gorsel: "img/drive-menu.webp", link: "https://yagizdas.github.io/pepi-drive/" }
];

// VİDEOLAR. Yenileri kanaldan otomatik gelir, bu liste yedek ve eski videolar için.
window.VIDEOLAR = [
{ id: "L5JzTk5rvuI", ad: "MIX 2 | PEPİ ARŞİVLERİ", tarih: "2026-08-05", sure: "11:15", seri: "arsiv" },
{ id: "NgNsCtAF2mk", ad: "MIX | PEPİ ARŞİVLERİ", tarih: "2026-08-04", sure: "3:51", seri: "arsiv" },
{ id: "GLpUe8lzt24", ad: "GTA 5 | PEPİ ARŞİVLERİ PART 2", tarih: "2026-05-27", sure: "10:34", seri: "arsiv" },
{ id: "C9VXXaPlxEA", ad: "RUST | PEPİ ARŞİVLERİ", tarih: "2025-11-12", sure: "20:51", seri: "arsiv" },
{ id: "LIhpfG3S_gM", ad: "CS:GO | PEPİ ARŞİVLERİ", tarih: "2025-11-11", sure: "30:45", seri: "arsiv" },
{ id: "4casyfG-Q38", ad: "GTA 5 | PEPİ ARŞİVLERİ", tarih: "2025-09-16", sure: "42:51", seri: "arsiv" },
{ id: "kppcwxuSKyI", ad: "PEPI PEAKERS", tarih: "2025-07-27", sure: "10:19", seri: "macera" },
{ id: "oADPk3aOMa0", ad: "PEPI PEAKERS | Official Trailer", tarih: "2025-07-01", sure: "0:43", seri: "macera" },
{ id: "II19JfclUmo", ad: "Minecraftta Parkur Savaşları! (Olay çıktı)", tarih: "2024-07-15", sure: "9:22", seri: "macera" },
{ id: "_7_ydQ2vQP0", ad: "EKİPLE MINECRAFT MACERA HARİTASI: #2 SÜRPRİZ SON?", tarih: "2024-06-22", sure: "20:07", seri: "macera" },
{ id: "0ocK5lm2qQg", ad: "EKİPLE MINECRAFT MACERA HARİTASI: #1 BAŞLANGIÇ", tarih: "2024-06-16", sure: "26:19", seri: "macera" },
{ id: "Es7zWA0vPRc", ad: "PEPI TÜRKİYE KUPASI 1. HAFTA (canlı yayın tekrarı)", tarih: "2022-08-12", sure: "1:31:07", seri: "macera" },
{ id: "x7rK7BoxqRk", ad: "Pepi 3D | Exploring The Third Dimension", tarih: "2022-01-30", sure: "12:00", seri: "komik" },
{ id: "5ZeIYkhv-iA", ad: "Pepi New Season Official Trailer", tarih: "2022-01-15", sure: "0:43", seri: "komik" },
{ id: "_GRFCvXVvd0", ad: "araba flipper | the long drive", tarih: "2022-01-14", sure: "Shorts", seri: "komik" },
{ id: "AwH-c5nGNmY", ad: "PEPI CS GO", tarih: "2021-10-07", sure: "9:04", seri: "komik" },
{ id: "tLHt7A74_3s", ad: "PEPI BACK ? Komik Anlar", tarih: "2021-07-13", sure: "7:00", seri: "komik" },
{ id: "0o7v5oyOQmU", ad: "PEPI GTA 5 / R6", tarih: "2021-02-14", sure: "8:29", seri: "komik" },
{ id: "o3bNT5cqyjw", ad: "PEPI Siege 2", tarih: "2021-02-01", sure: "6:06", seri: "komik" },
{ id: "maV2McJ8Bqo", ad: "PEPI | Siege", tarih: "2021-01-24", sure: "4:49", seri: "komik" },
{ id: "aT6qliEH5Ek", ad: "PEPI Komik Anlar | 4", tarih: "2021-01-18", sure: "6:58", seri: "komik" },
{ id: "1MjjcSmIJ7o", ad: "PEPI KOMİK ANLAR | 3", tarih: "2021-01-10", sure: "5:31", seri: "komik" },
{ id: "3J14UwoOV1U", ad: "PEPI KOMİK ANLAR | 2", tarih: "2021-01-03", sure: "4:41", seri: "komik" },
{ id: "K_Hq73-mddQ", ad: "Gta 5 PEPI MOMENTS", tarih: "2020-12-28", sure: "2:36", seri: "komik" },
{ id: "vSq2tWspKZo", ad: "PEPI KOMİK ANLAR | 1", tarih: "2020-12-26", sure: "2:19", seri: "komik" }
];
