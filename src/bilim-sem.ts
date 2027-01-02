/** Bilim sayfasındaki formüllerin simgeleri. Her sahnenin altında, bilim.ts'teki satırların sırasıyla bir satır vardır: simge::anlam ;; simge::anlam. “-”: yeni simge yok. */
const S=String.raw`
# kapak
\theta::modelin bütün ayar sayıları ;; \mathbb R^{5338}::5.338 gerçek sayılık liste
f_\theta::ayarları θ olan model
# tarih
x_i::girdiler ;; w_i::ağırlıklar ;; \theta::eşik ;; \mathbb 1[\cdot]::koşul doğruysa 1, değilse 0 ;; y::çıktı
L::kayıp: hatanın ölçüsü ;; W^{(\ell)}::ℓ. katmanın ağırlıkları ;; \delta^{(\ell+1)}::sonraki katmandan dönen hata ;; a^{(\ell)}::ℓ. katmanın çıktısı ;; \top::satırla sütunu değiştirir
Q::sorgu ;; K::anahtar ;; V::değer ;; d::anahtarın uzunluğu
# ic-ice
\subset::içinde yer alır
x\in::x bu kümenin üyesidir ;; \Rightarrow::ise
# kural
x_1::ölçülen özellik: boy ;; c::insanın yazdığı eşik ;; f(x)::verilen karar
\theta::modelin ayarları ;; \hat\theta::bulunan en iyi ayar ;; n::örnek sayısı ;; y_i::i. örneğin etiketi ;; L::kayıp: hatanın ölçüsü ;; \arg\min::en küçük yapan değer
\nabla_wL::kaybın ağırlıklara göre eğimi ;; \hat y_i::modelin tahmini ;; x_i::i. örnek
# eliza
X::kullanıcının yazdığı sözcükler
P(A\mid B)::B bilinirken A’nın olasılığı
# noron
V(t)::t anındaki gerilim ;; V_0::dinlenme gerilimi ;; \tau::sönme süresi ;; e::sabit sayı, yaklaşık 2,718
\text{mV}::milivolt ;; \leftarrow::yeni değerini alır
V_{\text{eşik}}::ateşleme eşiği
# yapay-noron
x::girdiler ;; w::ağırlıklar ;; b::kaydırma ;; z::ağırlıklı toplam
\sigma::sigmoid: sonucu 0 ile 1 arasına sıkıştırır ;; \sigma'::sigmoidin eğimi
-
# xor
w_1,w_2::iki girdinin ağırlığı ;; b::kaydırma
-
h_1,h_2::gizli katmandaki iki nöron ;; x_1,x_2::iki girdi ;; \varphi::ReLU: eksiyi sıfırlar
# aktivasyon
\varphi::aktivasyon ;; W_1\dots W_L::katmanların ağırlıkları ;; W::hepsinin çarpımı ;; x::girdi
\max(0,x)::eksiyse 0, artıysa kendisi ;; \mathrm{ReLU}'::eğimi
\Phi(x)::çan eğrisinde x’in solunda kalan pay
# ag
a^{(\ell)}::ℓ. katmanın çıktısı ;; W^{(\ell)}::ℓ. katmanın ağırlıkları ;; b^{(\ell)}::kaydırma terimleri ;; \varphi::aktivasyon
\#\theta::ayar sayısı ;; n_\ell::ℓ. katmandaki nöron sayısı
f::aranan işlev ;; f_\theta::ağın verdiği cevap ;; \varepsilon::izin verilen hata ;; \sup::en büyük fark
# piksel
A::resmin sayı tablosu ;; 16\times16::satır ve sütun sayısı
\mathrm{vec}(A)::tablonun tek sıraya dizilmişi ;; x::modele giren 256 sayı
\dim::girdinin uzunluğu ;; 3::kırmızı, yeşil, mavi
# evrisim
A::resim ;; K::kayan küçük pencere ;; r,c::çıktının satırı ve sütunu ;; i,j::pencerenin içindeki yer
\partial_x::soldan sağa değişim hızı
16::resmin kenarı ;; 3::pencerenin kenarı ;; 14::çıktının kenarı
# nobel
w_{ij}::i ile j arasındaki bağ ;; \xi^\mu::ezberletilen μ. desen ;; n::nöron sayısı
s_i::i. nöronun durumu: +1 ya da −1 ;; \mathrm{sgn}::sayının işareti
E::ağın enerjisi ;; \Delta::değişim miktarı
# model
p(A\mid B)::B bilinirken A’nın olasılığı ;; f_\theta::ayarları θ olan model
\theta::modelin ayarları ;; x::girdi
p_k::k. seçeneğin olasılığı ;; 26::sözlükteki sözcük sayısı
# tek-adim
L::kayıp: hatanın ölçüsü ;; w::ağırlık ;; x::girdi ;; y::doğru cevap
e_t::t. adımdaki hata ;; \eta::adım boyu
L_0::baştaki kayıp ;; t::adım sayısı
# kayip
\nabla L::kaybın eğimi ;; e_i::i. kayıttaki hata ;; x_i::i. kaydın girdisi ;; n::kayıt sayısı
H::yüzeyin eğriliği ;; \succ0::her yönde yukarı kıvrılır
\eta::adım boyu ;; \lambda_{\max}::en dik yöndeki eğrilik
# adim-boyu
e_t::t. adımdaki hata ;; \eta::adım boyu ;; \lambda::eğrilik
|\cdot|::sayının büyüklüğü, işaretsiz
\kappa::en dik ile en yatık yönün oranı ;; \eta^{*}::en iyi adım boyu
# momentum
v_t::t. adımdaki hız ;; \beta::hızın korunan payı ;; \nabla L_s::s. adımdaki eğim
g::eğim ;; \pm,\mp::yönü her adımda değişen
\kappa::en dik ile en yatık yönün oranı
# geri-yayilim
L::kayıp: hatanın ölçüsü ;; s_k::k. sözcüğün skoru ;; p_k::modelin verdiği olasılık ;; y_k::doğruysa 1, değilse 0
\delta^{(\ell)}::ℓ. katmana düşen hata ;; W^{(\ell)}::ℓ. katmanın ağırlıkları ;; z^{(\ell)}::ağırlıklı toplam ;; \varphi'::aktivasyonun eğimi ;; \odot::karşılıklı çarpma
\approx::yaklaşık eşit
# egitim
L_0::baştaki kayıp ;; \ln::doğal logaritma ;; 26::sözlükteki sözcük sayısı
\theta_t::t. adımdaki ayarlar ;; \eta_t::adım boyu ;; B_t::o adımda bakılan örnekler ;; \nabla::eğim
H(\text{veri})::verinin kendi belirsizliği
# olcek
C::toplam işlem sayısı ;; N::parametre sayısı ;; D::eğitimde okunan parça sayısı
D^{*}::en iyi veri miktarı
N^{*}::en iyi model boyu ;; \propto::orantılı
# egitim-hesabi
N::parametre sayısı ;; D::okunan parça sayısı
t::süre ;; C::toplam işlem ;; n::kart sayısı ;; F::bir kartın hızı ;; u::hızın kullanılabilen payı
\uparrow,\downarrow::artar, azalır
# veri-bolme
\hat R::ölçülen ortalama hata ;; m::sınav örneği sayısı ;; L::bir örnekteki hata ;; f(x_i)::modelin cevabı ;; y_i::doğru cevap
\mathrm{se}::ölçümün belirsizliği ;; p::hata payı
J::denenen model sayısı ;; \hat R_j::j. modelin hatası
# ezber
R(f)::yeni örnekteki gerçek hata ;; \hat R_{\text{eğitim}}::eğitim örneklerindeki hata
-
-
# yanlilik-varyans
\hat f_{\mathcal D}::D verisiyle bulunan eğri ;; \mathcal D::rastgele seçilmiş eğitim verisi
\text{yanlılık}::ortalama cevabın gerçekten uzaklığı ;; \text{varyans}::cevabın veriden veriye oynaması
\sigma^2::verideki gürültü ;; d::eğrinin derecesi ;; n::örnek sayısı
# duzenlilestirme
L::kayıp: hatanın ölçüsü ;; \lambda::cezanın gücü ;; \theta::modelin ayarları ;; \lVert\theta\rVert::ayarların toplam büyüklüğü
\hat\theta_i::cezayla bulunan ayar ;; \theta_i^{*}::cezasız bulunacak ayar ;; h_i::o yöndeki eğrilik
p(\theta)::veriyi görmeden önceki inanç ;; \propto::orantılı
# kumeleme
J::toplam uzaklık ;; S_k::k. küme ;; \mu_k::k. kümenin ortası ;; x::bir örnek
k(x)::örneğin gittiği küme ;; \overline{S_k}::kümenin ortalaması
t::tur sayısı
# pekistirme
Q^{*}(s,a)::s durumunda a hamlesinin gerçek değeri ;; \mathbb E::beklenen ortalama ;; r::ödül ;; \gamma::geleceğin ağırlığı ;; s',a'::sonraki durum ve hamle
\delta::tahminin sapması ;; Q::şimdiki tahmin
\pi(s)::s durumunda seçilen hamle ;; \varepsilon::rastgele deneme payı
# karar-agaci
G::karışıklık ölçüsü ;; p_c::c sınıfının payı ;; p::iki sınıftan birinin payı
\Delta::bölmenin kazancı ;; n_L,n_R::sola ve sağa düşen kayıt ;; n::bütün kayıtlar ;; G_L,G_R::iki yanın karışıklığı
-
# anscombe
\bar x,\bar y::x ve y değerlerinin ortalaması ;; r::ilişki: −1 ile 1 arası
s_x,s_y::x ve y değerlerinin yayılımı ;; \mathbb R^5,\ \mathbb R^{22}::5 ve 22 sayılık liste
e_i::i. noktanın doğrudan sapması ;; y_i::gerçek değer ;; \hat y_i::doğrunun verdiği değer
# orneklem
\mathbb V::varyans: oynaklık ;; \bar x::örneklem ortalaması ;; n::örnek sayısı ;; \sigma^2::tek ölçümün varyansı
1{,}96::%95 güven için katsayı ;; \sigma::standart sapma
\mathbb E::beklenen ortalama ;; \mu::gerçek ortalama
# bayes
\theta::bilinmeyen oran ;; D::görülen veri ;; p(\theta)::önceki inanç ;; p(\theta\mid D)::veriden sonraki inanç ;; p(D\mid\theta)::oran θ iken verinin olasılığı
\mathrm{Beta}::oranlar için olasılık eğrisi ;; k::olumlu sonuç sayısı ;; n::deneme sayısı
\mathbb V::varyans: oynaklık ;; \hat p::tahmin edilen oran
# yanlis-alarm
S::gerçekten sorunlu ;; A::alarm çaldı ;; \bar S::sorunsuz ;; P(S\mid A)::alarm çalınca sorun olma olasılığı
0{,}90::sorunluyu yakalama payı ;; 0{,}01::sorunluların payı ;; 0{,}05::sorunsuzda yanlış alarm payı
18,\ 99::doğru ve yanlış alarm sayısı
# roc
\mathrm{DP}::doğru alarm payı ;; \mathrm{YP}::yanlış alarm payı ;; e::alarm eşiği ;; d'::iki grubun uzaklığı ;; \Phi::çan eğrisinin birikmiş payı
p(e\mid+),\ p(e\mid-)::eşikteki sorunlu ve sorunsuz yoğunluğu
\mathrm{AUC}::eğrinin altında kalan alan
# entropi
h(p)::bir sonucun şaşırtma miktarı, bit ;; p::sonucun olasılığı ;; \log_2::2 tabanında logaritma
H::belirsizlik: ortalama şaşkınlık ;; K::seçenek sayısı
\bar\ell::bir simge için gereken ortalama bit ;; X::sonucu belirsiz olay
# kl-sapma
p::gerçek dağılım ;; q::modelin dağılımı ;; D_{\mathrm{KL}}::q’nun p’den sapması ;; \iff::ancak ve ancak
H(p,q)::çapraz entropi: q ile ölçülen şaşkınlık ;; H(p)::gerçeğin kendi belirsizliği
-
# uyarlama
a\succ b::a cevabı b’ye yeğlenir ;; s_a,s_b::iki cevabın skoru ;; \sigma::sigmoid: sonucu 0 ile 1 arasına sıkıştırır
L::tercih kaybı
\partial L/\partial s_a::kaybın a skoruna göre eğimi
# lora
\Delta W::ağırlıklara eklenen değişiklik ;; A,B::eğitilen iki ince tablo ;; r::ince kenarın uzunluğu ;; \mathrm{rank}::bağımsız yön sayısı
d::ağırlık tablosunun kenarı
W::donmuş ağırlıklar ;; W'::uyarlanmış ağırlıklar ;; x::girdi
# token
t_i::i. parçanın numarası ;; n::parça sayısı ;; V::sözlük boyu
n(a,b)::a ile b’nin yan yana gelme sayısı ;; ab::birleşen yeni parça
\gtrsim::çoğu kez daha büyük
# bayt
\mathrm{U{+}}::Unicode numarası, onaltılık
287::ğ harfinin numarası ;; {}_2::ikilik yazım
196,\ 159::ğ harfinin iki baytı
# zipf
r::sözcüğün sıklık sırası ;; f(r)::r. sözcüğün geçme sayısı ;; C::en sık sözcüğün sayısı ;; s::düşüş hızı
\ln::doğal logaritma
4577::metindeki toplam sözcük
# ikili
w_n::n. sözcük ;; w_{1:n-1}::ondan önceki bütün sözcükler
n(a,b)::a’dan sonra b’nin gelme sayısı ;; n(a)::a’nın geçme sayısı ;; \hat P::sayarak bulunan olasılık
V::sözlük boyu ;; k::bakılan önceki sözcük sayısı
# gomme
e_i::i. parçanın sayı listesi ;; E::bütün sözcüklerin tablosu ;; t_i::parçanın numarası ;; \mathbf 1::yalnız o satırı seçen liste
\Sigma::sütunların birlikte değişimi ;; \tilde E::ortalaması çıkarılmış tablo ;; Q::yeni eksenler ;; \Lambda::eksenlerin önemi
\lambda_1,\lambda_2,\lambda_3::en önemli üç eksenin payı
# kosinus
a,b::iki sözcüğün sayı listesi ;; \lVert a\rVert::listenin uzunluğu ;; \theta::aralarındaki açı
\hat a,\hat b::boyu 1’e getirilmiş listeler
\mathbb V::varyans: oynaklık ;; d::listedeki sayı adedi
# konum
\omega_i::i. dalganın hızı ;; d::listedeki sayı adedi
p::sözcüğün sırası ;; k::kaç sıra kaydığı ;; R::döndürme
e_p::sözcüğün anlam listesi ;; PE_p::konum listesi ;; x_p::ikisinin toplamı
# konum-benzerlik
a,b::iki açı
PE_p,PE_q::p. ve q. konumun listeleri ;; g::yalnız uzaklığa bağlı bir işlev
# matris
U,W::çarpılan iki tablo ;; Q::sonuç tablosu ;; u_i::U’nun i. satırı ;; w_{:j}::W’nun j. sütunu
-
n,d,m::tabloların satır ve sütun sayıları
# dikkat
q_i::i. sözcüğün sorgusu ;; k_j::j. sözcüğün anahtarı ;; d_k::listenin uzunluğu ;; \mathbb V::varyans: oynaklık
-
z_i::i. sözcüğün yeni hâli ;; a_{ij}::i’nin j’ye verdiği dikkat payı ;; v_j::j. sözcüğün değeri
# cok-baslik
h_m::m. başlığın çıktısı ;; X::sözcüklerin tablosu ;; W_m^Q,W_m^K,W_m^V::başlığın sorgu, anahtar ve değer ağırlıkları
H::başlık sayısı ;; W^O::çıktıları birleştiren ağırlıklar
d::listenin uzunluğu ;; d_k::bir başlığa düşen pay
# dikkat-maliyeti
O(\cdot)::büyüme hızı ;; n::parça sayısı ;; d::listenin uzunluğu
-
t::üretim adımı
# blok
x::bloğa giren ;; F::bloğun eklediği ;; h::bloktan çıkan ;; I::değiştirmeden geçiren tablo
\mathrm{LN}::ölçekleme katmanı ;; \mu,\sigma^2::ortalama ve varyans ;; \gamma,\beta::öğrenilen ölçek ve kaydırma ;; \epsilon::sıfıra bölmeyi önleyen küçük sayı
x_L::son katmanın çıktısı ;; \ell::katman sırası
# kara-kutu
X::sözcüklerin tablosu ;; \mathrm{MHA}::çok başlıklı dikkat ;; \mathrm{FFN}::her sözcüğe ayrı uygulanan iki katman ;; \mathrm{LN}::ölçekleme katmanı
M_{ij}::maske: gelecek sözcüğe bakmayı kapatır
416::sözcük tablosu ;; 128::konum tablosu ;; 2160::bir bloğun ayarları ;; 32,\ 442::son ölçekleme ve sözcük skorları
# skor
s_k::k. sözcüğün skoru ;; h::cümlenin son hâli ;; U_{:k}::k. sözcüğün listesi ;; c_k::kaydırma ;; \langle\cdot,\cdot\rangle::çarpıp toplama
\Delta c::iki kaydırmanın farkı
-
# softmax-yuzey
p_k::k. seçeneğin olasılığı ;; s::skorlar ;; c::hepsine eklenen aynı sayı
\ln::doğal logaritma
\delta_{ij}::i ile j aynıysa 1, değilse 0
# secim
T::sıcaklık ;; s_k::k. sözcüğün skoru ;; p_k::seçilme olasılığı ;; \propto::orantılı
\arg\max::en büyük olanı seçer ;; V::sözlük boyu
p_1,p_2::en olası iki sözcük
# cekirdek
p_{(1)}::en büyük olasılık; sonra sırayla
k^{*}::seçime kalan sözcük sayısı ;; \tau::toplanacak olasılık sınırı
-
# belirsizlik
\mathrm{PP}::kaç seçenek arasında kalındığı ;; H(p)::belirsizlik, bit
w_t::t. sözcük ;; w_{<t}::ondan öncekiler ;; n::sözcük sayısı ;; \exp::e üzeri
V::sözlük boyu
# uretim
t_k::k. parça ;; t_{<k}::ondan önceki parçalar ;; \prod::hepsini çarpar
\arg\max::en büyük olanı seçer
-
# oylama
P_n::çoğunluğun doğru bilme olasılığı ;; n::oy sayısı ;; p::tek oyun doğru olma olasılığı ;; \binom nk::n oydan k tanesini seçme yolu
-
\rho::oyların birbirine benzerliği ;; \sigma^2::tek oyun varyansı ;; \mathbb V::varyans: oynaklık
# temsil
h^{(0)}::ilk katmandaki sayı listesi
h^{(1)}::ilk bloktan sonraki liste ;; a_j::j. sözcüğe verilen dikkat ;; v_j::j. sözcüğün değeri
d::iki listenin uzaklığı ;; \lVert\cdot\rVert::uzunluk
# sinama
\mathrm{TE}::değişikliğin toplam etkisi ;; x::ilk cümle ;; x'::bir sözcüğü değişmiş cümle ;; \Delta(x)::iki sözcüğün skor farkı
h::ara katmandaki sayılar ;; \leftarrow::yerine konur
\not\Rightarrow::bu sonuç çıkmaz
# onbellek
t::üretilen parça sırası ;; 4::her parçada yapılan hesap
O(\cdot)::büyüme hızı ;; n::parça sayısı
M::gereken bellek ;; N::katman sayısı ;; d::listenin uzunluğu ;; 2::anahtar ve değer
# uzmanlar
g::uzmanların payı ;; R::yönlendiricinin ağırlıkları ;; x::girdi
-
N_{\text{etkin}}::o an çalışan ayar sayısı ;; k::seçilen uzman ;; E::bütün uzmanlar ;; N::bütün ayarlar
# nicemleme
\Delta::iki basamak arası ;; w::ağırlık ;; b::bir sayıya ayrılan bit
\hat w::yuvarlanmış ağırlık ;; \mathrm{RMS}::ortalama yuvarlama hatası
-
# dayanak
\mathrm{idf}(t)::sözcüğün ayırt ediciliği ;; N::belge sayısı ;; \mathrm{df}(t)::sözcüğün geçtiği belge sayısı
\hat d::bulunan belge ;; q::soru ;; \cos::yön benzerliği
\tau::en az benzerlik sınırı
# cokkip
-
v_p::p. resim parçasının listesi ;; x_p::parçadaki kareler ;; W::çevirme ağırlıkları
t_1,t_2::yazı parçaları ;; v_1\dots v_4::resim parçaları
# dif-ileri
x_t::t. adımdaki gürültülü veri ;; \beta_t::o adımda eklenen gürültü ;; \mathcal N::çan eğrisinden çekilen sayı ;; I::her yöne eşit
\bar\alpha_t::baştan kalan işaret payı ;; \prod::hepsini çarpar
\mathrm{SNR}::işaretin gürültüye oranı
# difuzyon
L::kayıp: hatanın ölçüsü ;; \varepsilon::eklenen gerçek gürültü ;; \varepsilon_\theta::modelin gürültü tahmini ;; \mathbb E::beklenen ortalama
\hat z::temiz verinin tahmini ;; x_t::t. adımdaki gürültülü veri ;; \bar\alpha_t::kalan işaret payı
A_t,B_t::karışım katsayıları ;; \sigma_t::yeniden eklenen küçük gürültü
# baglam
t_{1:n}::konuşmanın bütün parçaları ;; C::bağlam penceresinin boyu
P(\cdot\mid\cdot)::sağdaki bilinirken soldakinin olasılığı
-
# halusinasyon
\hat w::seçilen sözcük ;; P(w\mid\text{bağlam})::bağlama göre sözcüğün olasılığı ;; \arg\max::en büyük olanı seçer
\not\Rightarrow::bu sonuç çıkmaz
-
# zincir
P_n::n adımın hepsinin doğru olma olasılığı ;; p::tek adımın doğruluğu ;; \prod::hepsini çarpar
n_{1/2}::olasılığın yarıya indiği adım ;; \ln::doğal logaritma
c::denetimin hatayı yakalama payı
# kalibrasyon
g::modelin söylediği güven
\mathrm{ECE}::ortalama güven sapması ;; n_b::b. gruptaki cevap sayısı ;; g_b::grubun ortalama güveni ;; d_b::grubun gerçek doğruluğu
\hat p::düzeltilmiş güven ;; s::skor ;; T::düzeltme katsayısı ;; \sigma::sigmoid: sonucu 0 ile 1 arasına sıkıştırır
# guven-araligi
\hat p::örnekte ölçülen oran ;; p::gerçek oran ;; n::örnek sayısı ;; \mathcal N(0,1)::standart çan eğrisi
z::güven katsayısı: %95 için 1,96
h::istenen hata payı
# kayip-sayfa
x::bilginin belgedeki yeri: 0 baş, 1 son
\approx::yaklaşık eşit
-
# eksen
a,b::iki gerçek değer ;; k::eksenin başladığı sayı
a^{-}::a’ya alttan yaklaşmak ;; \infty::sınırsız büyüme
\iff::ancak ve ancak
# simpson
P(B\mid g)::g masasında başarı olasılığı ;; t::işin türü: kolay ya da zor ;; P(t\mid g)::o masaya gelen işlerde türün payı
0{,}90,\ 0{,}40::türlere göre başarı ;; 0{,}20,\ 0{,}80::türlerin payı
P(t)::bütün işlerde türün payı ;; A,\ B::iki masanın sonucu
# onyargi
\hat p_g::g grubu için kestirilen oran ;; k_g::gruptaki olumlu örnek ;; n_g::gruptaki bütün örnekler
\hat p_A,\hat p_B::iki grubun oranı
\hat Y::modelin kararı ;; G::grup ;; X::işle ilgili bilgiler ;; \perp::bağımsız
# model-cokusu
\sigma_g^2::g. kuşağın çeşitliliği (varyans) ;; n::örnek sayısı ;; x_i::i. örnek ;; \bar x::örneklem ortalaması
\mathbb E::beklenen ortalama
20::kuşak sayısı
# dalkavuk
P(A\mid B)::B bilinirken A’nın olasılığı ;; \text{ima}::soranın belli ettiği beklenti
\Delta::yönlendirmenin etkisi ;; +,-::olumlu ve olumsuz ima
-
# enjeksiyon
[\,\cdot\,;\cdot\,]::art arda eklenmiş metin
\wedge::ve ;; \Rightarrow::ise
\neg::değil: yokluğu
# ses-klonu
\Lambda::sesin kanıt gücü; 1 ise ayırt ettirmez ;; P(A\mid B)::B bilinirken A’nın olasılığı
\perp::bağımsız
P_1,P_2::her kanıtın sahte olma olasılığı ;; \ll::çok daha küçük
# mahremiyet
X'::gönderilen alanlar ;; x_j::j. alan
6\times4::altı satır, dört sütun
X::bütün tablo ;; f::istenen hesap
# kimlik
H::ayırt edici bilgi, bit ;; 20\cdot60\cdot2::üç özelliğin olası birleşimleri
5000::kişi sayısı
k::bir grupta birbirinden ayırt edilemeyen en az kişi
# gizlilik
M(D)::açıklanan sonuç ;; D::veri ;; f(D)::gerçek sonuç ;; \mathrm{Lap}::eklenen rastgele gürültü ;; \Delta f::bir kişinin sonucu değiştirme payı ;; \varepsilon::gizlilik bütçesi
e::sabit sayı, yaklaşık 2,718
\varepsilon_i::i. sorguda harcanan bütçe
# enerji
E::enerji ;; P::güç ;; t::süre ;; \mathrm{PUE}::soğutma dâhil ek tüketim çarpanı
485,\ 950::ilk ve son yılın tüketimi, TWh ;; 1/5::beş yıla bölmek için üs
n_{\text{parça}}::işlenen parça sayısı ;; N_{\text{etkin}}::çalışan ayar sayısı ;; \propto::orantılı
# guven
\hat T::modelin söylediği toplam ;; T::gerçek toplam
a_i::i. kaydın tutarı ;; \sum::hepsini toplar
220,\,350,\,180::tablodaki üç tutar
# motor
s_{t+1}::sonraki durum ;; a_t::t. adımda seçilen eylem ;; f_\theta::model ;; s_{1:t}::o ana kadar görülenler
\mathcal A_{\text{izinli}}::izin verilen eylemler ;; \in::içindedir
# paralel
T_P::gereken tur ;; N::iş sayısı ;; P::aynı anda çalışan birim ;; \lceil\cdot\rceil::yukarı yuvarlar
5338::taş sayısı ;; 84::aynı anda çalışan birim
u::birimlerin dolu geçen payı
# amdahl
T(n)::n birimle süre ;; T_1::tek birimle süre ;; p::bölünebilen pay ;; n::birim sayısı
S_\infty::sınırsız birimle en büyük hızlanma
S_{\text{Gustafson}}::iş de büyüyünce hızlanma
# gorev-rontgeni
g::görevin altı puanı ;; [1,5]::en az 1, en çok 5
\Rightarrow::ise
m^{*}::seçilen model ;; C_m::modelin maliyeti ;; A_m(g)::modelin bu görevdeki başarısı ;; A_{\min}::yeterli başarı
# uc-dugme
f::sonucu belirleyen ilişki
C::maliyet ;; p_g,p_c::girdi ve çıktı birim fiyatı ;; T_g,T_c,T_d::girdi, cevap ve düşünme parçaları
\partial::küçük bir değişikliğin etkisi
# maliyet
C::maliyet ;; T_g,T_c::girdi ve çıktı parça sayısı ;; p_g,p_c::bir milyon parçanın fiyatı
-
1000::iş sayısı
# kademe
\mathbb E[C]::bir işin ortalama maliyeti ;; c_1,c_2::küçük ve büyük modelin bedeli ;; q::büyüğe giden pay
q^{*}::kademenin kârlı kaldığı en büyük pay
\text{hata}_1::küçük modelin hatası
# ayristirma
C::toplam maliyet ;; T_j::j. parça iş ;; m(j)::o işe seçilen model ;; c::modelin bedeli
0{,}160,\ 0{,}065::tek modelin ve bölünmüş işin bedeli
-
# endeks
I::endeks puanı ;; S_j::j. sınavın puanı ;; w_j::sınavın ağırlığı
A,B::karşılaştırılan iki model ;; \not\Rightarrow::bu sonuç çıkmaz
\lesssim::yaklaşık olarak küçük ya da eşit
# pareto
A\succ B::A, B’den üstündür ;; c::maliyet ;; s::başarı ;; \wedge::ve
\mathcal P::sınırdaki modeller ;; \nexists::yoktur
\Delta s,\Delta c::başarı ve maliyet artışı
# surum
\Delta::başarıdaki değişim ;; 9,\ 11::eski ve yeni sürümün bildiği ;; 12::soru sayısı
1,\ 0::bildi, bilemedi ;; 1\to0::eskisi bildi, yenisi bilemedi
i::soru sırası
# sans-mi
X::şansla iyileşen soru sayısı ;; \mathrm{Bin}(4,\tfrac12)::dört yazı tura atışı
P::olasılık ;; |X-2|::ortadan uzaklık
2\cdot2^{-6}::altısının da aynı yöne düşme olasılığı
# acik-agirlik
N::parametre sayısı ;; b::bir sayıya ayrılan bit ;; 8::bir bayttaki bit
35\cdot10^9::35 milyar parametre
-
# yerel-bulut
\neq::aynı değildir
-
\wedge::ve ;; \Rightarrow::ise
# is-model
\prec::daha basittir, önce denenir
m^{*}::seçilecek model ;; \min::en küçüğü
P(\text{hata})::hata olasılığı
# kapi-adlari
-
4::sağlayıcı sayısı ;; 3::kapı sayısı
# sohbet-ekrani
\ne::farklıdır ;; \cong::aynı işi görür ;; A,B::iki ayrı uygulama
\cup::birlikte
# dogru-adres
-
\not\Rightarrow::bu sonuç çıkmaz
# claude-kur
\to::sonraki adım
\mathcal A::pakette açık olan bölümler ;; \subset::içinde yer alır
# chatgpt-kur
\prec::daha az yetkilidir
\le::en çok o kadardır
# vscode-kur
\text{IDE}::dosya, düzenleyici ve terminalin tek pencerede olduğu program
-
# eklentiler
-
P(A\mid B)::B bilinirken A’nın olasılığı
# claude-cli
\iff::ancak ve ancak
\texttt{claude}::komut satırına yazılan ad
# codex-cli
-
\Delta::değişiklik; 0 ise hiçbir dosya değişmedi
# tek-abonelik
f::hesaba göre belirlenen bedel ;; \sum_{\text{kapı}}::bütün kapılar için toplam
\le::en çok o kadardır
# claude-fiyat
12::ay sayısı ;; 20::aylık ödeme, dolar ;; 200::yıllık ödeme, dolar
\approx::yaklaşık eşit
# chatgpt-fiyat
0\dots500::paketlerin aylık fiyatı, dolar
F::aylık fiyat, dolar ;; \iff::ancak ve ancak
# oteki-fiyat
4{,}99\dots99{,}99::paketlerin aylık fiyatı, dolar
\cap::ikisinde de olan
# fiyat-merdiveni
20,\ 100,\ 200::aylık fiyat, dolar ;; 1,\ 5,\ 10::kullanım hakkının katı
g::gerçekten kullanılan kat ;; k::satın alınan kat ;; F::aylık fiyat ;; u::kullanılan her katın bedeli
g^{*}::üst paketin kârlı olduğu kullanım ;; F_{\text{üst}},F_{\text{alt}}::iki paketin fiyatı
# ekip-bedeli
10::kişi ;; 25,\ 20::aylık ve yıllık ödemede kişi başı aylık bedel ;; 12::ay sayısı
2400::yıllık ödemenin toplamı ;; 250::ay ay ödemede bir aylık toplam
# hangi-paket
p^{*}::seçilecek paket ;; k_p::paketin kullanım hakkı ;; g::gereken kullanım
\in::içindedir
# ilk-gun
5,\ 10,\ 5::üç işin süresi
\to::sonraki adım
# dort-kapi
f_\theta::bütün kapılardaki aynı model ;; \mathcal A::o kapıdan yapılabilen eylemler ;; \subset::içinde yer alır
|\mathcal A|::yapılabilen eylem sayısı ;; \propto::orantılı
# sohbet
C::bağlama konan metin
n::sohbet sayısı ;; C_{\text{yazma}}::aynı bilgiyi yazmanın bedeli
# masaustu
\times::ikisi birlikte belirler
\mathcal A::verilen yetkiler
# yerel-oturum
t::zaman ;; \text{açık}(t)::bilgisayar açıksa 1, kapalıysa 0
-
# yan-yana
C_1,C_2::iki oturumun dosyaları ;; \cap::ikisinde de olan ;; \varnothing::hiçbiri
T::toplam süre ;; t_1,t_2::iki işin süresi ;; \max::uzun olanı
# zamanli
t_k::k. çalışmanın zamanı ;; t_0::ilk çalışma ;; \Delta::iki çalışma arası
n::zamanı gelen çalışma sayısı
# ekran-kullanimi
\succ::daha güvenlidir, önce denenir
p::bir tıklamanın doğru olma olasılığı ;; n::tıklama sayısı
# klasor
\text{-}::kısa çizgi: bölümleri ayırır
\cap::ikisinde de olan ;; \varnothing::hiçbiri
H::belirsizlik, bit ;; 4::benzer adlı dosya sayısı
# kural-dosyasi
r::kural: çıktıya bakıp 1 (uyuyor) ya da 0 der
\Rightarrow::ise
m::kural sayısı ;; r_j::j. kuralın sonucu
# ide
\cup::birlikte
\ominus::yalnız birinde bulunan satırlar
# plan-kipi
\mathcal A_{\text{plan}}::plan kipinde izinli eylemler
\ll::çok daha küçük
P_n::n adımın hepsinin doğru olma olasılığı ;; 0{,}95::tek adımın doğruluğu ;; 10::adım sayısı
# satir-goster
H::belirsizlik, bit ;; N::dosyadaki satır sayısı
L_a,L_b::ilk ve son satırın numarası
# terminal-etiketi
H(\text{neden}\mid\cdot)::o bilgi varken nedenin belirsizliği
N::hatanın nedeni ;; M::görülen hata iletisi
# miras-makro
f_{\text{yeni}}::yeni makro ;; x_i::i. örnek girdi ;; y_i::beklenen sonuç
f_{\text{eski}}::eski makro ;; x_3::düzeltilmesi istenen örnek: eksi tutar
# fark-oku
-
\varnothing::boş değer
q::bir satırda gözden kaçırma olasılığı ;; k::aynı hatayı arayan göz sayısı
# satira-yorum
\leftrightarrow::bire bir eşleşir
|\Delta|::yapılan değişiklik sayısı ;; |\text{not}|::bırakılan not sayısı
# izin-kipleri
k::izin kipi ;; a::yapılmak istenen eylem ;; \mathcal A_k::kipin sormadan yaptıkları ;; \notin::içinde değildir
6,\ 3::iki kipte gelen soru sayısı
\lambda::riske verdiğiniz ağırlık
# geri-sar
s_t::dosyaların t. adımdaki durumu
a_{\text{dış}}::dışarıya giden eylem ;; a^{-1}::geri alma ;; \nexists::yoktur
-
# cli-ilk
\text{durum}'::komuttan sonraki durum
\to::sonraki adım
# alti-komut
x::yazdığınız satır
C::konuşmanın tamamı ;; C'::özeti ;; \ll::çok daha küçük
\varnothing::boş sayfa
# kisayollar
C_t::t anındaki konuşma
C_{\text{ana}}::ana konuşma
# resimden
\hat a_i::resimden okunan tutar ;; T::belgedeki toplam ;; \Delta::aradaki fark
9\mid270::270, 9’a tam bölünür
a_i::gerçek tutar ;; \not\Rightarrow::bu sonuç çıkmaz
# baglam-temizle
\%82,\ \%14,\ \%3::pencerenin dolu olan payı
I::özetin taşıdığı bilgi ;; H::geçmişteki bütün bilgi
\uparrow,\downarrow::artar, azalır
# hangi-komut
P(\text{zarar})::zarar olasılığı
<::daha az risklidir
# terminal
g::dosyadan rapor üreten betik
-
\mathbb V::varyans: oynaklık ;; x::aynı dosya
# izin
P(\text{ihlal}\mid\cdot)::o koşulda kuralın çiğnenme olasılığı
\cap::ikisinde de olan
# kanca
g(x)::kancanın döndürdüğü çıkış kodu ;; x::çalıştırılmak istenen komut
P(\text{uyma}\mid\cdot)::o koşulda kurala uyulma olasılığı
\in::içindedir
# tek-komut
|::boru: soldakinin çıktısı sağdakine girer
\hat T::raporun toplamı ;; T::betiğin bulduğu toplam
# toplu-is
B::toplam bedel ;; 40::dosya sayısı ;; k::dosya başına en çok tur ;; b::bir turun bedeli
p::bir dosyanın doğru olma olasılığı
# beceri
n::tekrar sayısı ;; t_{\text{anlat}}::her seferinde anlatma süresi ;; t_{\text{yaz}}::beceriyi yazma süresi ;; t_{\text{çağır}}::çağırma süresi
n^{*}::başa baş tekrar sayısı
# dort-kavram
x\to y::bir girdiden bir çıktı
a_1\dots a_k::sırası belli adımlar
a_t::t. adımda seçilen eylem ;; \pi::seçme kuralı ;; s_{1:t}::o ana kadar görülenler
# arac-cagrisi
f_\theta(x)::modelin yazdığı istek
-
P::olasılık
# dongu
P_n::n denemede en az bir doğru olasılığı ;; p::bir denemenin başarı olasılığı
\mathbb E[n]::ortalama deneme sayısı
p_{\text{yakalama}}::sınamanın hatayı yakalama olasılığı
# alt-ajan
T::toplam süre ;; T_j::j. alt ajanın süresi ;; \max::uzun olanı
C::toplam maliyet ;; C_j::j. alt ajanın maliyeti
n_{\text{ana}}::ana konuşmaya giren metin ;; L::bir işin bütün dökümü ;; \ell::o işin kısa özeti
# ariza
h_i::i. olası neden ;; P(h_i\mid\text{belirti})::belirti görülünce nedenin olasılığı ;; \propto::orantılı
c_i::i. denemenin bedeli ;; p_j::j. denemenin sorunu bulma olasılığı ;; \prod::hepsini çarpar
# kanit
P(A\mid B)::B bilinirken A’nın olasılığı
-
h::dosyanın parmak izi
# iki-arac
q_1,q_2::her aracın hatayı kaçırma olasılığı
\rho::iki aracın birlikte yanılma eğilimi
# devam
\perp::bağımsız ;; \mid::sağdaki bilinirken
-
# tarif-masaustu
a::ay ;; n_a::o ayın kayıt sayısı ;; n_{\text{birleşik}}::birleşik dosyanın kayıt sayısı
|\cdot|::kayıt sayısı
# tarif-ide
\Delta::değişiklik ;; \varnothing::hiçbiri
f_{\text{bozuk}}::bilerek bozulmuş kod ;; 0::sınama geçmedi
# tarif-cli
n_g::g. gruptaki hata sayısı ;; n_{\text{hata}}::bütün hatalar
B::harcanan bütçe ;; k::tur sayısı ;; B_{\max},k_{\max}::izin verilen üst sınırlar
# birimler
-
-
# istem
H(y\mid\cdot)::o bilgi verilince sonucun belirsizliği ;; y::istenen sonuç
2^H::eşit olasılıklı seçenek sayısı
# ofis
T::açık taleplerin toplamı ;; a_i::i. talebin tutarı ;; d_i::i. talebin durumu ;; \mathbb 1[\cdot]::koşul doğruysa 1, değilse 0
a_{203}::T-203’ün tutarı ;; \varnothing::boş değer
\ge::en az o kadardır
# mutabakat
a,b::yan yana iki rakam
1520,\ 1250::iki listedeki tutar
9\mid\Delta::fark 9’a tam bölünür ;; \not\Rightarrow::bu sonuç çıkmaz
# aykiri
\mathrm{MAD}::ortancadan tipik uzaklık ;; x_i::i. değer ;; m::ortanca
\Phi^{-1}::çan eğrisinde verilen paya karşılık gelen yer
z::düzeltilmiş uzaklık puanı
# temizlik
g::temizleme adımları
\mathrm{id}_i::i. kaydın numarası
\varnothing::boş değer ;; \not\to::çevrilmez
# pdf
-
-
-
# yonetmelik-farki
-
\tfrac75::haftanın 7 günü, 5 iş günü
d::iki metin arasındaki uzaklık ;; \gg::çok daha büyük
# sade-dil
\bar s::cümle başına ortalama sözcük
O::okunabilirlik puanı ;; h::sözcük başına ortalama hece
\wedge::ve
# yazi
\cup::birlikte
-
# dagitim
\hat b::seçilen ekip ;; x::gelen mesaj ;; p(b\mid x)::mesajın b ekibine ait olma olasılığı ;; \tau::güven sınırı
35::modelin yönlendirdiği mesaj ;; 40::bütün mesajlar
\uparrow,\downarrow::artar, azalır
# butce
2\,806{,}31::toplam gider, milyon TL ;; 2\,561{,}82::mahallî idare bütçesi ;; 244{,}48::bağış ve yardımlar
\not\Rightarrow::bu sonuç çıkmaz
# tahmin
\hat y_t::t ayı için tahmin ;; y_{t-12}::geçen yılın aynı ayı ;; a::yıllık artış
\hat\sigma::tahminin tipik hatası ;; y_t::gerçekleşen değer
358::gelecek ayın tahmini ;; \pm2\hat\sigma::yaklaşık %95’lik aralık
# rota
!::1’den o sayıya kadar hepsinin çarpımı ;; 22::durak sayısı
d(a,c)::a ile c arasındaki yol ;; a,b,c,d::dört durak
72{,}4,\ 22{,}5::ilk ve son rotanın uzunluğu
# kuyruk
\lambda::birim sürede gelen kişi ;; \mu::birim sürede işi biten kişi ;; \rho::gişenin doluluğu ;; p_n::içeride n kişi olma olasılığı
L::içerideki ortalama kişi sayısı
W::bir kişinin ortalama geçirdiği süre
# esik
C::beklenen maliyet ;; e::alarm eşiği ;; \pi::sorunluların payı ;; C_k::kaçırmanın bedeli ;; C_y::yanlış alarmın bedeli ;; d'::iki grubun uzaklığı ;; \varphi::çan eğrisi
p(e\mid+),\ p(e\mid-)::eşikteki sorunlu ve sorunsuz yoğunluğu
e^{*}::en ucuz eşik ;; \ln::doğal logaritma
# kazanc
S_{\text{yeni}}::yeni yöntemin süresi ;; 10,\ 15,\ 5::üç adımın dakikası
\mathbb E::beklenen ortalama ;; 0{,}2::hata olasılığı ;; 90::hatayı düzeltme süresi, dk
P::olasılık
# onay-karari
K::okumanın bedeli ;; q::hata olasılığı ;; B::hatanın bedeli ;; \mathbb E::beklenen ortalama
\min::küçük olanı
\mathrm{VOI}::okumanın kazandırdığı
# akis
p_i::i. adımın doğru olma olasılığı ;; \prod::hepsini çarpar ;; P_{\text{akış}}::altı adımın hepsinin doğru olma olasılığı
0{,}95,\ 0{,}99::tek adımın doğruluğu
\notin::içinde değildir
# gorev
T::açık taleplerin toplamı ;; a_i::i. talebin tutarı ;; \mathbb 1[\cdot]::koşul doğruysa 1, değilse 0
\wedge::ve
# harita
\to::sonraki adım
\theta::modelin ayarları ;; \eta::adım boyu ;; \nabla L::kaybın eğimi ;; s::skorlar ;; V::değerler ;; z::yeni temsil ;; q,B,K::hata olasılığı, hatanın bedeli, okumanın bedeli
# kapanis
-
f_\theta(x)::modelin x girdisine verdiği cevap ;; \ne::aynı değildir
# tek-cumle
f::aracın yaptığı hesap ;; \to::girdiyi sonuca götürür
x_j::elle saydığımız oda ;; y_j::bildiğimiz sonuç ;; m::sınadığımız örnek ;; \forall::hepsi için
\not\Rightarrow::bundan çıkmaz
# once-sinav
y::ajanın getirdiği iş ;; g_i(y)::i. ölçütün kararı
y_t::t. deneme ;; \prod::çarpım: biri sıfırsa sonuç sıfırdır
\not\Rightarrow::bundan çıkmaz
# goren-dongu
y_t::t. turdaki sayfa ;; e_t::beklenenden sapma
y_{t+1}::bir sonraki sayfa
q::bir bakışta görme olasılığı ;; T::bakış sayısı
# kirmizi-takim
h_i::i. açığın yüksekliği ;; h^{*}::suyun durduğu yer
g::bulunan gerçek açık ;; b::boş itiraz ;; G::plandaki bütün gerçek açıklar
b::boş itiraz
# turnuva
U_i::i. denemenin 0–1 arasındaki puanı ;; n::deneme sayısı ;; \mathbb E::beklenen değer
n(n+1)::kazancı küçülten bölen
\hat S_j::hakemin j. adaya verdiği puan ;; \arg\max::en yüksek puanlı aday
# ajan-ekibi
T::işin toplam süresi ;; t_i::aynı anda yürüyen parçanın süresi
n::görev sayısı ;; r::geri dönme olasılığı ;; Y::toplam yapım
B_k::k. üyenin belirteç harcaması
# gece-mesaisi
s_t::t. saatteki sağlam durum ;; \Delta_t::o saat eklenen parça
\binom{9}{3}::dokuz parçadan üçünü seçme yolu: 84
H::yarı yarıya başarılan işin insan süresi ;; a::Mart 2025’ten sonra geçen ay
# uzaktan-onay
T_0::işin kendi süresi ;; b_i::i. onayda beklenen süre
Z::yanlış onayın zararı ;; \mathbb E::beklenen değer
# baglam-secimi
n::bağlamdaki parça ;; R::tartılan ilişki
C::modele verdiğimiz parçalar ;; |C|::bağlamın boyu ;; B::bağlam sınırı
x^{*}::gereken parça ;; \setminus::çıkarılınca ;; \ll::çok daha küçük
# istem-evrimi
u::istem ;; f_u(x_i)::o istemle verilen cevap ;; y_i::doğru cevap ;; m::örnek sayısı: 50
V_k::k. kuşakta yazılan beş istem ;; \cup::ikisini birleştirir
\mathrm{se}::ölçtüğümüz puanın oynama payı
# kendi-aleti
e\,n::hepsi elle ;; y+a\,n::yapım artı aletle geçen süre
n::dosya sayısı
n::aletin işlediği dosya
# belge-haritasi
x_i::i. mesaj ;; E::metni sayıya çeviren model ;; d::dizinin uzunluğu
S_k::k. ada ;; \mu_k::adanın ortası ;; K::ada sayısı
140::aynı asansörü anlatan mesaj
# dijital-ikiz
\lambda::dakikada gelen ;; \mu::bir gişenin dakikada bitirdiği ;; c::gişe
C::gelen kişinin bekleme olasılığı (Erlang) ;; W::ortalama bekleme
\varepsilon::kabul ettiğimiz sapma
# yapay-okurlar
\hat p::takılan okurun payı
\ne::aynı değildir
+2\ \text{hafta}::aynı kişinin iki hafta sonraki cevabı
# sesten-plana
g,r,y::görev, tarih ve yazı taslağı ;; b::sorulması gereken
P::olasılık
a::olası anlam ;; \tau::emin sayılma sınırı
# cumleden-nesne
F::parçanın tarifi ;; m::masanın kalınlığı ;; p::pay ;; h::yükseklik
a::ağzın açıklığı
\sigma::parçadaki gerilme ;; M::yükün bükme etkisi ;; W_e::kesitin direnci ;; \gamma::güvenlik payı
# algoritma-kesfi
M(N)::N × N tablo için çarpma ;; r::4 × 4 için çarpma
7^2::2 × 2 için yedi çarpma, iki kat iç içe
a_k,b_k,c_k::yöntemin k. çarpmasını tanımlayan sayılar ;; T_{4,4,4}::4 × 4 çarpımın tanımı
# kanit-makinesi
n::denenen sayı; sıfırdan başlar
2k+1::eklenen köşedeki taş ;; k::karenin kenarı
\to::karara götürür
# bu-ders
27,\ 26::basamaktaki taş sayısı
\to::bir sonraki sürüm
\not\Rightarrow::bundan çıkmaz
`;
export const SEMBOL:Record<string,[string,string][][]>={};{let k='';for(const l of S.trim().split('\n'))if(l.startsWith('# '))SEMBOL[k=l.slice(2)]=[];else SEMBOL[k].push(l==='-'?[]:l.split(' ;; ').map(e=>e.split('::') as [string,string]))}
