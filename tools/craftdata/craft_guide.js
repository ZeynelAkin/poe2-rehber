// Curated crafting guide (Turkish). Items referenced by PoE2DB slug.
module.exports = {
cats: [
 ['basic','Temel küreler'],['qual','Kalite ve soket'],['vaal','Vaal ve yozlaşma'],['ess','Özler'],['omen','Alametler'],
 ['rune','Rünler'],['soul','Ruh çekirdekleri'],['cat','Katalizörler'],['bone','Uçurum kemikleri'],['liq','Hezeyan sıvıları'],
 ['exp','Keşif'],['forge','Fethedici işaretleri'],['other','Diğer']
],
tips: {
 Orb_of_Transmutation:'Normal eşyayı 1 satırlı büyülü yapar. Kampanyanın en çok kullanılan küresi.',
 Orb_of_Augmentation:'Büyülü eşyaya boş yere ikinci satırı ekler.',
 Regal_Orb:'Büyülü → nadir; mevcut satırlar KALIR, bir satır eklenir. İyi büyülü eşyada Simya yerine bunu kullan.',
 Orb_of_Alchemy:'Normal/büyülü → 4 satırlı nadir; eski satırlar SİLİNİR. İyi büyülü eşyada kullanma.',
 Exalted_Orb:'Nadir eşyaya rastgele bir satır ekler (en çok 6: 3 önek + 3 sonek).',
 Chaos_Orb:'Nadir eşyadan rastgele bir satırı siler, yerine yenisini ekler.',
 Orb_of_Annulment:'Rastgele bir satırı siler. İyi satırları da silebilir: dikkat.',
 Divine_Orb:'Satırların değerlerini yeniden çevirir; satırları değiştirmez. Mükemmel satırları üst değere çekmek için.',
 Vaal_Orb:'Eşyayı yozlaştırır: hiçbir şey, yarı satırları değiştirme, yozlaşmış büyü, ekstra soket ya da değer değişimi. Sonra eşya değiştirilemez. En son kullan.',
 Fracturing_Orb:'En az 4 satırlı nadirde rastgele bir satırı kalıcı kilitler. 4 satırda istediğini kilitleme şansı ~1/4.',
 Hinekoras_Lock:'Bir sonraki kürenin sonucunu önceden gösterir. Çok pahalı.',
 Mirror_of_Kalandra:'Eşyanın değiştirilemez bir kopyasını yapar. Oyunun en nadir eşyası.',
 Orb_of_Chance:'Normal eşyayı eşsize çevirir ya da yok eder.',
 Artificers_Orb:'Eşyaya bir takviye soketi (rün/ruh çekirdeği yuvası) ekler. Gövde ve iki el silahı en çok 2, diğerleri 1.',
 Artificers_Shard:'10 parça = 1 Zanaatkâr Küresi. Soketli eşyaları Kurtarma Tezgâhı\'nda parçala.',
 Orb_of_Extraction:'Takviye soketindeki rünü/çekirdeği sağlam geri alır ama eşyayı yok eder.',
 Blacksmiths_Whetstone:'Dövüş silahına kalite (en çok %20).',
 Arcanists_Etcher:'Değnek, asa ve SEPTERE kalite.',
 Armourers_Scrap:'Zırh parçalarına kalite.',
 Gemcutters_Prism:'Yetenek taşına kalite.',
 Glassblowers_Bauble:'Şişelere kalite.',
 Lesser_Jewellers_Orb:'Yetenek taşına 3. destek yuvası.',
 Greater_Jewellers_Orb:'Yetenek taşına 4. destek yuvası.',
 Perfect_Jewellers_Orb:'Yetenek taşına 5. destek yuvası.',
 Greater_Orb_of_Transmutation:'Üstün: satır seviyesi en az 44. Kolye ve yüzükte çok iyi.',
 Perfect_Orb_of_Transmutation:'Kusursuz: satır seviyesi en az 70; yüksek eşya seviyesi ister.',
 Greater_Orb_of_Augmentation:'Üstün: satır seviyesi en az 44.',
 Perfect_Orb_of_Augmentation:'Kusursuz: satır seviyesi en az 70.',
 Greater_Exalted_Orb:'Üstün: en az 35. seviye satır ekler (tek kaynak).',
 Perfect_Exalted_Orb:'Kusursuz: en az 50. seviye satır ekler (tek kaynak).',
 Greater_Chaos_Orb:'Üstün Kaos: yeni satır en az 35. seviye (tek kaynak).',
 Perfect_Chaos_Orb:'Kusursuz Kaos: yeni satır en az 50. seviye (tek kaynak).',
 Greater_Regal_Orb:'Üstün Asil: eklenen satır en az 35. seviye (tek kaynak).',
 Perfect_Regal_Orb:'Kusursuz Asil: eklenen satır en az 50. seviye (tek kaynak).',
 Scroll_of_Wisdom:'Tanımlanmamış eşyayı tanımlar.',
 Omen_of_Whittling:'Bir sonraki Kaos en DÜŞÜK seviyeli satırı siler. ⚠ Kasktaki +2 minyon satırı seviye 41: onu da silebilir.',
 Omen_of_Sinistral_Exaltation:'Bir sonraki Yüce yalnızca ÖNEK ekler.',
 Omen_of_Dextral_Exaltation:'Bir sonraki Yüce yalnızca SONEK ekler.',
 Omen_of_Greater_Exaltation:'Bir sonraki Yüce iki satır ekler (iki boş yer gerekir).',
 Omen_of_Homogenising_Exaltation:'Eklenen satır, eşyadaki bir satırla aynı türde olur.',
 Omen_of_Catalysing_Exaltation:'Yüzük/kolyedeki Katalizör kalitesini harcayıp o türü öne çıkarır.',
 Omen_of_Sinistral_Erasure:'Bir sonraki Kaos yalnızca önek siler.',
 Omen_of_Dextral_Erasure:'Bir sonraki Kaos yalnızca sonek siler.',
 Omen_of_Sinistral_Annulment:'Bir sonraki Hükümsüzlük yalnızca önek siler.',
 Omen_of_Dextral_Annulment:'Bir sonraki Hükümsüzlük yalnızca sonek siler.',
 Omen_of_Light:'Hükümsüzlük ile yalnızca Kirletilmiş satırı siler.',
 Omen_of_Sinistral_Crystallisation:'Kusursuz Öz yalnızca bir ÖNEKİ silip yerine öz satırını koyar.',
 Omen_of_Dextral_Crystallisation:'Kusursuz Öz yalnızca bir SONEKİ silip yerine öz satırını koyar.',
 Omen_of_Sinistral_Coronation:'Asil Küresi yalnızca önek ekler.',
 Omen_of_Dextral_Coronation:'Asil Küresi yalnızca sonek ekler.',
 Omen_of_Abyssal_Echoes:'Kirletme seçeneklerini bir kez yeniden çevirir (6 seçenek).',
 Omen_of_Sinistral_Necromancy:'Kirletme önek olur.',
 Omen_of_Dextral_Necromancy:'Kirletme sonek olur.',
 Preserved_Jawbone:'Silah/sadak için Kirletilmiş satır.',
 Preserved_Rib:'Zırh parçaları için Kirletilmiş satır.',
 Preserved_Collarbone:'Kolye, yüzük, kemer için Kirletilmiş satır.',
 Preserved_Cranium:'Mücevher için Kirletilmiş satır.',
 Essence_of_Hysteria:'Özel öz. Kask: +1 tüm Minyon Yeteneklerinin Seviyesi. Bot: %30 hareket hızı. Nadir eşyada kullanılır.',
 Essence_of_the_Abyss:'Uçurum Lordu İşareti ekler; bir sonraki kirletme onu Kirletilmiş satıra çevirir.',
 Essence_of_the_Breach:'Takıya kırılmış +%20 maksimum kalite.',
 Core_Destabiliser:'Ruh çekirdeğini Kadim çekirdeğe çevirebilir; yok edebilir.'
},
flow: [
 ['Orb_of_Transmutation','Normal','Büyülü (1 satır)'],
 ['Orb_of_Augmentation','Büyülü','Büyülü (2 satır)'],
 ['Regal_Orb','Büyülü','Nadir (3 satır)'],
 ['Exalted_Orb','Nadir','+1 satır (en çok 6)'],
 ['Divine_Orb','Nadir','Değerleri yükselt'],
 ['Artificers_Orb','Herhangi','Soket ekle → rün'],
 ['Vaal_Orb','Bitmiş eşya','Yozlaştır (son adım)']
],
rules: [
 'Nadirlik yalnızca yukarı gider: 1.0\'da bir eşyayı normale döndüren küre yok.',
 'Nadir eşyada en çok 6 satır olur: 3 önek (genelde can, kalkan, hasar) + 3 sonek (genelde direnç, hız, nitelik).',
 'Eşya seviyesi hangi satırların çıkabileceğini belirler: Üstün/Kusursuz küreleri düşük seviyeli eşyada boşa harcama.',
 'Üstün/Kusursuz Dönüşüm ve Takviye: en az 44 / 70 seviye satır (iki kaynak). Asil, Yüce, Kaos için 35 / 50 (tek kaynak).',
 'Bir eşyada yalnızca 1 zanaat satırı (Öz) ve 1 Kirletilmiş satır olur.',
 'Takviye soketindeki rünü değiştirirsen eskisi yok olur. Geri almanın tek yolu Ayıklama Küresi; o da eşyayı yok eder.',
 'Mücevherlerde Üstün/Kusursuz küre işe yaramaz.',
 'Vaal Küresi en son: soket ve kaliteyi yozlaştırmadan önce yap.',
 'Alametler envanterde sağ tıkla etkinleştirilir; bir sonraki uygun kürede harcanır. Sol (Sinistral) = önek, Sağ (Dextral) = sonek.'
],
benches: [
 ['Kurtarma Tezgâhı','Act 1 (Renly, Demirci Aletleri görevi)','Kaliteli eşyaları kalite kürelerine, soketli eşyaları Zanaatkâr Parçalarına böler. Kampanyada kullanmadığın her kaliteli/soketli eşyayı buraya ver.'],
 ['Demirci Ustası Tezgâhı','Act 3 (Erimiş Kasa, Kamasa Çekici → Oswald)','Aynı taban ve nadirlikte 3 eşya = 1 tanımlanmamış eşya (en düşük eşya seviyesinde). 3 Yoltaşı = 1 üst kademe. Fazla Öz, rün, çekirdek ve Katalizör takası.'],
 ['Varric\'in Yeniden Dövme Tezgâhı','Fethediciler (Conquerors of Wraeclast)','Fethedici işaretleriyle seçtiğin satırı işaretle; yeniden dövünce işaretler rastgele kırılmış (kalıcı) satırlara dönüşür.'],
 ['Ruhlar Kuyusu','Endgame (Uçurum)','Kemikle eklenen gizli Kirletilmiş satırı burada aç: 3 seçenekten birini seç.'],
 ['Kurumuş Söğüt','Endgame (Hezeyan)','Sıvı Duygular ile kolyeye önemli pasif aşıla, mücevhere satır ekle.']
],
recipes: [
 {id:'r_camp',t:'Kampanya silahı / septer',when:'Act 1–6',steps:[
  ['Orb_of_Transmutation','Normal silah/septeri büyülü yap.'],
  ['Orb_of_Augmentation','İkinci satırı ekle.'],
  ['Regal_Orb','İki satır iyiyse nadire çevir. Kötüyse yeni taban bul (Dönüşüm ucuz).'],
  ['Artificers_Orb','Soket ekle, uygun rünü tak.'],
  ['Exalted_Orb','Seviye 16+ tabanda satır ekle.'],
  ['Arcanists_Etcher','Septere/değneğe kalite (dövüş silahına Demircinin Bileği Taşı).']],
  note:'Minyon build: kampanyada satıcılara bak; "+minyon yetenek seviyesi" yazan septer en büyük güç artışı.'},
 {id:'r_helm',t:'+Minyon seviyeli kask',when:'Kampanya sonu ve endgame',steps:[
  ['Orb_of_Transmutation','Yüksek eşya seviyeli kaskı büyülü yap. Endgame\'de Üstün/Kusursuz Dönüşüm daha iyi satır verir.'],
  ['Orb_of_Augmentation','"+# tüm Minyon Yeteneklerinin Seviyesi" çıkana kadar dene ya da hazır büyülü kask al.'],
  ['Regal_Orb','Minyon satırı varsa Asil ile nadire çevir (satır kalır).'],
  ['Omen_of_Sinistral_Exaltation','Can/Enerji Kalkanı öneki için Sol Yüceltme Alameti + Yüce.'],
  ['Exalted_Orb','Kalan yerleri direnç ile doldur.'],
  ['Essence_of_Hysteria','Alternatif: nadir kaskta Histeri Özü rastgele bir satırı silip +1 minyon seviyesi ekler.']],
  note:'⚠ Budama Alameti en düşük seviyeli satırı siler; +2 minyon satırı seviye 41 olduğu için o da gidebilir.'},
 {id:'r_scep',t:'Minyon septeri',when:'Endgame',steps:[
  ['Greater_Orb_of_Transmutation','Yüksek seviyeli septeri büyülü yap; hedef "+# tüm Minyon Yeteneklerinin Seviyesi" (1.0\'da septerde önek).'],
  ['Greater_Orb_of_Augmentation','İkinci iyi satırı ara (Ruh, minyon hasarı).'],
  ['Regal_Orb','İki iyi satır olunca Asil.'],
  ['Omen_of_Dextral_Exaltation','Sonekler için Sağ Yüceltme Alameti + Yüce.'],
  ['Arcanists_Etcher','Kalite.'],
  ['Divine_Orb','Hepsi tamamsa değerleri yukarı çek.']],
  note:'Komuta Özü (Essence of Command) septerde "Varlığındaki müttefikler artırılmış hasar" verir; minyonlara da işler.'},
 {id:'r_boots',t:'Hareket hızlı bot (başlangıç)',when:'Erken endgame, ~15–35 Yüce',steps:[
  ['Orb_of_Transmutation','%30+ hareket hızı ve bir direnç olan büyülü bot bul ya da satın al.'],
  ['Greater_Essence_of_Grounding','Eksik direnç için Üstün Öz (örn. yıldırım): bot nadir olur, direnç garanti.'],
  ['Omen_of_Sinistral_Exaltation','Sol Yüceltme + Yüce: can/savunma öneki.'],
  ['Omen_of_Dextral_Exaltation','Son sonek için Sağ Yüceltme + Yüce.'],
  ['Artificers_Orb','Soket ekle.'],
  ['Armourers_Scrap','Kalite.']],
  note:'Yaygın hata: iyi büyülü eşyada Simya kullanmak (satırlar silinir).'},
 {id:'r_amu',t:'Kolye ve yüzük',when:'Endgame',steps:[
  ['Greater_Orb_of_Transmutation','Takılarda Üstün Dönüşüm/Takviye en verimli yol.'],
  ['Regal_Orb','İki iyi satırla nadire çevir.'],
  ['Flesh_Catalyst','Katalizör ile kalite: ilgili satır türlerinin değeri artar (örn. can).'],
  ['Omen_of_Catalysing_Exaltation','Kalite türündeki satırı öne çıkararak Yüce.'],
  ['Preserved_Collarbone','Boş yer kaldıysa Köprücük Kemiği ile Kirletilmiş satır, Ruhlar Kuyusu\'nda seç.']],
  note:'Kolyeye Kurumuş Söğüt\'te Sıvı Duygu ile önemli pasif aşılanabilir (Hezeyan).'},
 {id:'r_des',t:'Kirletme (Uçurum kemikleri)',when:'Endgame',steps:[
  ['Preserved_Rib','Boş yeri olan nadir eşyaya uygun kemiği uygula (6 satırlıysa önce rastgele bir satır silinir).'],
  ['Omen_of_Abyssal_Echoes','İstersen seçenekleri bir kez yenilemek için.'],
  ['Orb_of_Annulment','Beğenmezsen Işık Alameti + Hükümsüzlük yalnızca kirletilmiş satırı siler.']],
  note:'Eşyayı Ruhlar Kuyusu\'na götür, 3 seçenekten birini seç. Eşyada yalnızca 1 kirletilmiş satır olur.'}
],
slotRecipe: [[/kask|başlık/i,'r_helm'],[/septer|silah|değnek|asa/i,'r_scep'],[/bot|ayakkab/i,'r_boots'],[/kolye|yüzük|takı/i,'r_amu']]
};
module.exports.picks = [
 ['Essence_of_Hysteria','Kask','+1 tüm minyon yeteneklerinin seviyesi'],
 ['Greater_Essence_of_Command','Septer','Varlığındaki müttefiklere artırılmış hasar'],
 ['Necrotic_Catalyst','Yüzük / kolye','Minyon satırlarını güçlendiren kalite'],
 ['Refined_Necrotic_Catalyst','Mücevher','Mücevherdeki minyon satırlarını güçlendirir'],
 ['Ancient_Rune_of_the_Horde','Septer','Minyonlara %8 saldırı ve büyü hızı'],
 ['Xipocados_Soul_Core_of_Dominion','Septer','Komuta yetenekleriyle %40 minyon hasarı'],
 ['Rune_of_the_Blossom','Gövde zırhı','+50 Ruh (seviye arttıkça azalır): erken oyunda ekstra minyon'],
 ['Greater_Body_Rune','Zırhlar','+75 can: hayatta kalma'],
 ['Greater_Glacial_Rune','Zırhlar','Direnç açığını kapat (Çöl/Fırtına da aynı)']
];
module.exports.buildPicks = {
 spiritwalker:[['Rune_of_the_Hunt','Septer','Yoldaşlar %30 artırılmış hasar']],
 tactician:[['Greater_Rune_of_Leadership','Arbalet','Minyon fiziksel hasarının %10\'u ek yıldırım']],
 pathfinder:[['Rune_of_the_Hunt','Septer','Yoldaşlar %30 artırılmış hasar']],
 smith:[['Greater_Rune_of_Leadership','Silah','Minyon fiziksel hasarının %10\'u ek yıldırım']]
};
module.exports.buildPicks.infiltrator = [
 ['Essence_of_Hysteria','Bot','%30 hareket hızı: tuzak build\'inde şart'],
 ['Greater_Iron_Rune','Tuzak silahı','%18 artırılmış fiziksel hasar'],
 ['Greater_Body_Rune','Zırhlar','+75 can'],
 ['Greater_Glacial_Rune','Zırhlar','Direnç açığını kapat (Çöl/Fırtına da aynı)'],
 ['Greater_Essence_of_Grounding','Bot / zırh','Garanti yıldırım direnci ile nadir yap'],
 ['Flesh_Catalyst','Yüzük / kolye','Can satırlarını güçlendiren kalite'],
 ['Omen_of_Dextral_Exaltation','Her parça','Direnç sonekini garantile']
];
module.exports.noMinion = ['infiltrator'];
module.exports.buildPicks.assassin = [
 ['Greater_Iron_Rune','Hançer','%18 artırılmış fiziksel hasar'],
 ['Essence_of_Hysteria','Bot','%30 hareket hızı'],
 ['Greater_Body_Rune','Zırhlar','+75 can'],
 ['Greater_Glacial_Rune','Zırhlar','Direnç açığını kapat'],
 ['Flesh_Catalyst','Yüzük / kolye','Can satırlarını güçlendiren kalite'],
 ['Omen_of_Dextral_Exaltation','Her parça','Direnç/hız sonekini garantile']
];
module.exports.noMinion.push('assassin');
