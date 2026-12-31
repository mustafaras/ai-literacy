/** Kısaltmalar: [kısaltma, uzun hâli, Türkçe anlamı, İngilizce, Almanca]. Sahnede geçen her kısaltma ilk adımlarda alt satırda, bilim sayfasında ve kılavuzda açılır. */
export const KISALTMA:[string,string,string,string,string][]=[
['AI','Artificial Intelligence','yapay zekâ','artificial intelligence','künstliche Intelligenz (KI)'],
['API','Application Programming Interface','programların modele bağlandığı kapı','the door through which programs reach the model','Schnittstelle, über die Programme das Modell nutzen'],
['CLI','Command-Line Interface','komut satırı','command line','Kommandozeile'],
['CSV','Comma-Separated Values','virgülle ayrılmış düz tablo dosyası','plain table file separated by commas','einfache, durch Kommas getrennte Tabelle'],
['FFN','Feed-Forward Network','ileri beslemeli ağ katı','feed-forward layer','vorwärtsgerichtete Schicht'],
['FTC','Federal Trade Commission','ABD Federal Ticaret Komisyonu','US consumer protection agency','US-Verbraucherschutzbehörde'],
['GB','gigabayt','yaklaşık bir milyar bayt','gigabyte, about a billion bytes','Gigabyte, rund eine Milliarde Byte'],
['GELU','Gaussian Error Linear Unit','yumuşak köşeli etkinleştirme eğrisi','activation curve with a soft corner','Aktivierungskurve mit weicher Ecke'],
['GPT','Generative Pre-trained Transformer','önceden eğitilmiş, metin üreten Transformer','pre-trained Transformer that generates text','vortrainierter Transformer, der Text erzeugt'],
['ID','identity','kayıt numarası','record number','Kennnummer'],
['IDE','Integrated Development Environment','dosya, kod ve ajanı bir arada gösteren program','program showing files, code and agent together','Programm, das Dateien, Code und Agent zusammen zeigt'],
['IEA','International Energy Agency','Uluslararası Enerji Ajansı','intergovernmental energy body','Internationale Energieagentur'],
['JSON','JavaScript Object Notation','programların okuduğu düz veri biçimi','plain data format that programs read','einfaches Datenformat für Programme'],
['KL','Kullback–Leibler','iki dağılım arasındaki farkın ölçüsü','measure of how far two distributions differ','Maß für den Unterschied zweier Verteilungen'],
['KVKK','Kişisel Verilerin Korunması Kanunu','6698 sayılı kanun; onu uygulayan Kurum da aynı adla anılır','Türkiye’s Personal Data Protection Law, and the authority that enforces it','türkisches Datenschutzgesetz und die zuständige Behörde'],
['LoRA','Low-Rank Adaptation','iki ince tabloyla uyarlama','adapting with two thin tables','Anpassung mit zwei schmalen Tabellen'],
['MCP','Model Context Protocol','modeli dış araçlara bağlayan ortak kural','shared rule for connecting models to outside tools','gemeinsame Regel, die Modelle mit Werkzeugen verbindet'],
['NIST','National Institute of Standards and Technology','ABD Ulusal Standartlar ve Teknoloji Enstitüsü','US standards institute','US-Normungsinstitut'],
['PDF','Portable Document Format','her cihazda aynı görünen belge','document that looks the same everywhere','Dokument, das überall gleich aussieht'],
['PUE','Power Usage Effectiveness','veri merkezinin toplam elektriğinin sunuculara gidene oranı','a data centre’s total power over its server power','Gesamtstrom eines Rechenzentrums im Verhältnis zum Serverstrom'],
['ReLU','Rectified Linear Unit','eksiyi sıfıra çeken etkinleştirme eğrisi','activation curve that sets negatives to zero','Aktivierungskurve, die Negatives auf null setzt'],
['ROC','Receiver Operating Characteristic','her eşikte yakalama ve yanlış alarm oranı','hits and false alarms at every threshold','Treffer und Fehlalarme bei jeder Schwelle'],
['AUC','Area Under the Curve','eğrinin altındaki alan; 0,5 yazı tura, 1 kusursuz','area under the curve; 0.5 is a coin toss, 1 is perfect','Fläche unter der Kurve; 0,5 ist Münzwurf, 1 perfekt'],
['SNR','Signal-to-Noise Ratio','sinyalin gürültüye oranı','signal compared with noise','Verhältnis von Signal zu Rauschen'],
['TL','Türk lirası','para birimi','Turkish lira','türkische Lira'],
['UTF-8','Unicode Transformation Format, 8 bit','harfleri bayta çeviren ortak tablo','shared table that turns letters into bytes','gemeinsame Tabelle, die Buchstaben in Bytes übersetzt'],
['VS Code','Visual Studio Code','Microsoft’un ücretsiz kod düzenleyicisi','Microsoft’s free code editor','kostenloser Code-Editor von Microsoft'],
['XOR','exclusive or','“ya o ya bu, ikisi birden değil”','“one or the other, not both”','„entweder oder, nicht beides“']];
/** Herkesin bildiği ya da sahnenin kendi açıkladığı kısaltmalar alt satırda yinelenmez; kılavuz listesinde durur */
const BILINEN=new Set(['TL','PDF','ID','AI']);
const RE=KISALTMA.map(k=>new RegExp(`(?<![\\p{L}\\d_./-])${k[0]}(?![\\p{L}\\d_/])`,'u'));
/** HTML, dosya adı ve TeX dışındaki metinde geçen kısaltmalar */
export const kisalar=(metin:string,hepsi=false)=>{const t=metin.replace(/<[^>]*>/g,' ').replace(/[\w-]+\.(?:md|csv|pdf|json|py)\b/gi,' ');return KISALTMA.filter((k,i)=>(hepsi||!BILINEN.has(k[0]))&&RE[i].test(t))};
