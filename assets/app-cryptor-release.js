const LANGS={bg:'Български',en:'English',de:'Deutsch',fr:'Français',es:'Español',it:'Italiano',pt:'Português',nl:'Nederlands',pl:'Polski',ro:'Română',el:'Ελληνικά',tr:'Türkçe',ru:'Русский',uk:'Українська',sr:'Српски',hr:'Hrvatski',cs:'Čeština',sk:'Slovenčina',hu:'Magyar',sv:'Svenska',no:'Norsk',da:'Dansk',fi:'Suomi',ar:'العربية',he:'עברית','zh-CN':'简体中文','zh-TW':'繁體中文',ja:'日本語',ko:'한국어',hi:'हिन्दी',id:'Bahasa Indonesia',vi:'Tiếng Việt',th:'ไทย'};
const COPY={bg:['','Софтуерни решения, AI интеграции и интелигентна автоматизация.','Проекти','Избрани разработки и експерименти','Език','Разгледай','Назад към проектите','Проект'],en:['','Software solutions, AI integrations and intelligent automation.','Projects','Selected builds and experiments','Language','Explore','Back to projects','Project'],de:['','Softwarelösungen, KI-Integrationen und intelligente Automatisierung.','Projekte','Ausgewählte Entwicklungen und Experimente','Sprache','Öffnen','Zurück zu Projekten','Projekt'],fr:['','Solutions logicielles, intégrations IA et automatisation intelligente.','Projets','Développements et expérimentations sélectionnés','Langue','Découvrir','Retour aux projets','Projet'],es:['','Soluciones de software, integraciones de IA y automatización inteligente.','Proyectos','Desarrollos y experimentos seleccionados','Idioma','Explorar','Volver a proyectos','Proyecto'],it:['','Soluzioni software, integrazioni AI e automazione intelligente.','Progetti','Sviluppi ed esperimenti selezionati','Lingua','Apri','Torna ai progetti','Progetto'],pt:['','Soluções de software, integrações de IA e automação inteligente.','Projetos','Desenvolvimentos e experiências selecionados','Idioma','Explorar','Voltar aos projetos','Projeto'],nl:['','Softwareoplossingen, AI-integraties en intelligente automatisering.','Projecten','Geselecteerde ontwikkelingen en experimenten','Taal','Bekijken','Terug naar projecten','Project'],pl:['','Rozwiązania programistyczne, integracje AI i inteligentna automatyzacja.','Projekty','Wybrane realizacje i eksperymenty','Język','Zobacz','Powrót do projektów','Projekt'],ro:['','Soluții software, integrări AI și automatizare inteligentă.','Proiecte','Dezvoltări și experimente selectate','Limbă','Explorează','Înapoi la proiecte','Proiect'],el:['','Λύσεις λογισμικού, ενσωματώσεις AI και έξυπνος αυτοματισμός.','Έργα','Επιλεγμένες κατασκευές και πειράματα','Γλώσσα','Προβολή','Πίσω στα έργα','Έργο'],tr:['','Yazılım çözümleri, AI entegrasyonları ve akıllı otomasyon.','Projeler','Seçilmiş geliştirmeler ve deneyler','Dil','İncele','Projelere dön','Proje'],ru:['','Программные решения, AI-интеграции и интеллектуальная автоматизация.','Проекты','Избранные разработки и эксперименты','Язык','Открыть','Назад к проектам','Проект'],uk:['','Програмні рішення, AI-інтеграції та інтелектуальна автоматизація.','Проєкти','Вибрані розробки та експерименти','Мова','Переглянути','Назад до проєктів','Проєкт'],sr:['','Софтверска решења, AI интеграције и интелигентна аутоматизација.','Пројекти','Изабрани развоји и експерименти','Језик','Отвори','Назад на пројекте','Пројекат'],hr:['','Softverska rješenja, AI integracije i inteligentna automatizacija.','Projekti','Odabrani projekti i eksperimenti','Jezik','Otvori','Natrag na projekte','Projekt'],cs:['','Softwarová řešení, AI integrace a inteligentní automatizace.','Projekty','Vybrané realizace a experimenty','Jazyk','Otevřít','Zpět na projekty','Projekt'],sk:['','Softvérové riešenia, AI integrácie a inteligentná automatizácia.','Projekty','Vybrané realizácie a experimenty','Jazyk','Otvoriť','Späť na projekty','Projekt'],hu:['','Szoftvermegoldások, AI-integrációk és intelligens automatizálás.','Projektek','Válogatott fejlesztések és kísérletek','Nyelv','Megnyitás','Vissza a projektekhez','Projekt'],sv:['','Mjukvarulösningar, AI-integrationer och intelligent automatisering.','Projekt','Utvalda byggen och experiment','Språk','Utforska','Tillbaka till projekt','Projekt'],no:['','Programvareløsninger, AI-integrasjoner og intelligent automatisering.','Prosjekter','Utvalgte utviklinger og eksperimenter','Språk','Utforsk','Tilbake til prosjekter','Prosjekt'],da:['','Softwareløsninger, AI-integrationer og intelligent automatisering.','Projekter','Udvalgte udviklinger og eksperimenter','Sprog','Udforsk','Tilbage til projekter','Projekt'],fi:['','Ohjelmistoratkaisut, AI-integraatiot ja älykäs automaatio.','Projektit','Valitut toteutukset ja kokeilut','Kieli','Tutustu','Takaisin projekteihin','Projekti'],ar:['','حلول برمجية وتكاملات ذكاء اصطناعي وأتمتة ذكية.','المشاريع','تطويرات وتجارب مختارة','اللغة','استكشف','العودة إلى المشاريع','مشروع'],he:['','פתרונות תוכנה, שילובי AI ואוטומציה חכמה.','פרויקטים','פיתוחים וניסויים נבחרים','שפה','פתח','חזרה לפרויקטים','פרויקט'],'zh-CN':['','软件解决方案、AI 集成与智能自动化。','项目','精选开发与实验','语言','查看','返回项目','项目'],'zh-TW':['','軟體解決方案、AI 整合與智慧自動化。','專案','精選開發與實驗','語言','查看','返回專案','專案'],ja:['','ソフトウェアソリューション、AI統合、インテリジェント自動化。','プロジェクト','選択した開発と実験','言語','見る','プロジェクトへ戻る','プロジェクト'],ko:['','소프트웨어 솔루션, AI 통합 및 지능형 자동화.','프로젝트','선별된 개발 및 실험','언어','보기','프로젝트로 돌아가기','프로젝트'],hi:['','सॉफ्टवेयर समाधान, AI एकीकरण और बुद्धिमान स्वचालन।','प्रोजेक्ट्स','चयनित निर्माण और प्रयोग','भाषा','देखें','प्रोजेक्ट्स पर वापस','प्रोजेक्ट'],id:['','Solusi perangkat lunak, integrasi AI, dan otomatisasi cerdas.','Proyek','Pengembangan dan eksperimen pilihan','Bahasa','Jelajahi','Kembali ke proyek','Proyek'],vi:['','Giải pháp phần mềm, tích hợp AI và tự động hóa thông minh.','Dự án','Các sản phẩm và thử nghiệm tiêu biểu','Ngôn ngữ','Khám phá','Quay lại dự án','Dự án'],th:['','โซลูชันซอฟต์แวร์ การผสาน AI และระบบอัตโนมัติอัจฉริยะ','โครงการ','ผลงานและการทดลองที่คัดสรร','ภาษา','ดู','กลับไปยังโครงการ','โครงการ']};
const CAROUSEL_COPY={
bg:{apps:'Приложения',choose:'Избери приложение',open:'Отвори приложение'},
en:{apps:'Apps',choose:'Choose an app',open:'Open app'},
de:{apps:'Apps',choose:'App auswählen',open:'App öffnen'},
fr:{apps:'Applications',choose:'Choisir une application',open:'Ouvrir l’application'},
es:{apps:'Aplicaciones',choose:'Elige una aplicación',open:'Abrir aplicación'},
it:{apps:'Applicazioni',choose:'Scegli un’app',open:'Apri app'},
pt:{apps:'Aplicações',choose:'Escolha uma aplicação',open:'Abrir aplicação'},
nl:{apps:'Apps',choose:'Kies een app',open:'App openen'},
pl:{apps:'Aplikacje',choose:'Wybierz aplikację',open:'Otwórz aplikację'},
ro:{apps:'Aplicații',choose:'Alege o aplicație',open:'Deschide aplicația'},
el:{apps:'Εφαρμογές',choose:'Επίλεξε εφαρμογή',open:'Άνοιγμα εφαρμογής'},
tr:{apps:'Uygulamalar',choose:'Bir uygulama seç',open:'Uygulamayı aç'},
ru:{apps:'Приложения',choose:'Выберите приложение',open:'Открыть приложение'},
uk:{apps:'Застосунки',choose:'Виберіть застосунок',open:'Відкрити застосунок'},
sr:{apps:'Апликације',choose:'Изаберите апликацију',open:'Отвори апликацију'},
hr:{apps:'Aplikacije',choose:'Odaberite aplikaciju',open:'Otvori aplikaciju'},
cs:{apps:'Aplikace',choose:'Vyberte aplikaci',open:'Otevřít aplikaci'},
sk:{apps:'Aplikácie',choose:'Vyberte aplikáciu',open:'Otvoriť aplikáciu'},
hu:{apps:'Alkalmazások',choose:'Válassz alkalmazást',open:'Alkalmazás megnyitása'},
sv:{apps:'Appar',choose:'Välj en app',open:'Öppna app'},
no:{apps:'Apper',choose:'Velg en app',open:'Åpne app'},
da:{apps:'Apps',choose:'Vælg en app',open:'Åbn app'},
fi:{apps:'Sovellukset',choose:'Valitse sovellus',open:'Avaa sovellus'},
ar:{apps:'التطبيقات',choose:'اختر تطبيقًا',open:'فتح التطبيق'},
he:{apps:'אפליקציות',choose:'בחר אפליקציה',open:'פתח אפליקציה'},
'zh-CN':{apps:'应用',choose:'选择应用',open:'打开应用'},
'zh-TW':{apps:'應用程式',choose:'選擇應用程式',open:'開啟應用程式'},
ja:{apps:'アプリ',choose:'アプリを選択',open:'アプリを開く'},
ko:{apps:'앱',choose:'앱 선택',open:'앱 열기'},
hi:{apps:'ऐप्स',choose:'ऐप चुनें',open:'ऐप खोलें'},
id:{apps:'Aplikasi',choose:'Pilih aplikasi',open:'Buka aplikasi'},
vi:{apps:'Ứng dụng',choose:'Chọn ứng dụng',open:'Mở ứng dụng'},
th:{apps:'แอป',choose:'เลือกแอป',open:'เปิดแอป'}
};
const PROJECT_COPY={
"world-maps":{"bg":"Интерактивни карти, сателитни изображения, 3D терен, маршрути и GIS инструменти.","en":"Interactive maps, satellite imagery, 3D terrain, routing and GIS tools.","de":"Interaktive Karten, Satellitenbilder, 3D-Gelände, Routenplanung und GIS-Werkzeuge.","fr":"Cartes interactives, images satellites, terrain 3D, itinéraires et outils SIG.","es":"Mapas interactivos, imágenes satelitales, terreno 3D, rutas y herramientas SIG.","it":"Mappe interattive, immagini satellitari, terreno 3D, itinerari e strumenti GIS.","pt":"Mapas interativos, imagens de satélite, terreno 3D, rotas e ferramentas SIG.","nl":"Interactieve kaarten, satellietbeelden, 3D-terrein, routeplanning en GIS-tools.","pl":"Interaktywne mapy, zdjęcia satelitarne, teren 3D, trasy i narzędzia GIS.","ro":"Hărți interactive, imagini din satelit, relief 3D, rute și instrumente GIS.","el":"Διαδραστικοί χάρτες, δορυφορικές εικόνες, ανάγλυφο 3D, διαδρομές και εργαλεία GIS.","tr":"Etkileşimli haritalar, uydu görüntüleri, 3B arazi, rotalar ve CBS araçları.","ru":"Интерактивные карты, спутниковые снимки, 3D-рельеф, маршруты и инструменты ГИС.","uk":"Інтерактивні карти, супутникові знімки, 3D-рельєф, маршрути та інструменти ГІС.","sr":"Интерактивне мапе, сателитски снимци, 3D терен, руте и ГИС алати.","hr":"Interaktivne karte, satelitske snimke, 3D teren, rute i GIS alati.","cs":"Interaktivní mapy, satelitní snímky, 3D terén, trasy a nástroje GIS.","sk":"Interaktívne mapy, satelitné snímky, 3D terén, trasy a nástroje GIS.","hu":"Interaktív térképek, műholdképek, 3D domborzat, útvonaltervezés és GIS-eszközök.","sv":"Interaktiva kartor, satellitbilder, 3D-terräng, rutter och GIS-verktyg.","no":"Interaktive kart, satellittbilder, 3D-terreng, ruter og GIS-verktøy.","da":"Interaktive kort, satellitbilleder, 3D-terræn, ruter og GIS-værktøjer.","fi":"Interaktiiviset kartat, satelliittikuvat, 3D-maasto, reitit ja GIS-työkalut.","ar":"خرائط تفاعلية وصور أقمار صناعية وتضاريس ثلاثية الأبعاد ومسارات وأدوات GIS.","he":"מפות אינטראקטיביות, תמונות לוויין, תוואי שטח תלת־ממדי, מסלולים וכלי GIS.","zh-CN":"交互式地图、卫星影像、三维地形、路线规划和 GIS 工具。","zh-TW":"互動式地圖、衛星影像、三維地形、路線規劃及 GIS 工具。","ja":"インタラクティブ地図、衛星画像、3D地形、経路検索、GISツール。","ko":"인터랙티브 지도, 위성 영상, 3D 지형, 경로 탐색 및 GIS 도구.","hi":"इंटरैक्टिव मानचित्र, उपग्रह चित्र, 3D भूभाग, मार्ग नियोजन और GIS उपकरण।","id":"Peta interaktif, citra satelit, medan 3D, perencanaan rute, dan alat GIS.","vi":"Bản đồ tương tác, ảnh vệ tinh, địa hình 3D, định tuyến và công cụ GIS.","th":"แผนที่แบบโต้ตอบ ภาพถ่ายดาวเทียม ภูมิประเทศ 3 มิติ เส้นทาง และเครื่องมือ GIS"},
'devanagari-cryptor':{"bg":"Универсален уеб офис пакет за създаване и редактиране на документи, електронни таблици и презентации, архивиране, кодиране и криптографска защита на информацията.","en":"A universal web office suite for creating and editing documents, spreadsheets and presentations, archiving, encoding and cryptographic protection of information.","de":"Universelles Web-Office-Paket zum Erstellen und Bearbeiten von Dokumenten, Tabellen und Präsentationen sowie zum Archivieren, Kodieren und kryptografischen Schutz von Informationen.","fr":"Suite bureautique web universelle pour créer et modifier des documents, des feuilles de calcul et des présentations, ainsi que pour archiver, encoder et protéger les informations par cryptographie.","es":"Suite ofimática web universal para crear y editar documentos, hojas de cálculo y presentaciones, así como para archivar, codificar y proteger criptográficamente la información.","it":"Suite universale per ufficio sul web per creare e modificare documenti, fogli di calcolo e presentazioni, archiviare, codificare e proteggere crittograficamente le informazioni.","pt":"Suite de escritório web universal para criar e editar documentos, folhas de cálculo e apresentações, arquivar, codificar e proteger criptograficamente as informações.","nl":"Universeel webkantoorpakket voor het maken en bewerken van documenten, spreadsheets en presentaties, archivering, codering en cryptografische bescherming van informatie.","pl":"Uniwersalny internetowy pakiet biurowy do tworzenia i edycji dokumentów, arkuszy kalkulacyjnych i prezentacji, archiwizacji, kodowania i kryptograficznej ochrony informacji.","ro":"Suită de birou web universală pentru crearea și editarea documentelor, foilor de calcul și prezentărilor, arhivarea, codificarea și protecția criptografică a informațiilor.","el":"Καθολική διαδικτυακή σουίτα γραφείου για δημιουργία και επεξεργασία εγγράφων, υπολογιστικών φύλλων και παρουσιάσεων, αρχειοθέτηση, κωδικοποίηση και κρυπτογραφική προστασία πληροφοριών.","tr":"Belgeler, elektronik tablolar ve sunumlar oluşturmak ve düzenlemek, bilgileri arşivlemek, kodlamak ve kriptografik olarak korumak için evrensel bir web ofis paketi.","ru":"Универсальный веб-офисный пакет для создания и редактирования документов, электронных таблиц и презентаций, архивирования, кодирования и криптографической защиты информации.","uk":"Універсальний вебофісний пакет для створення та редагування документів, електронних таблиць і презентацій, архівування, кодування та криптографічного захисту інформації.","sr":"Универзални веб-канцеларијски пакет за креирање и уређивање докумената, електронских табела и презентација, архивирање, кодирање и криптографску заштиту информација.","hr":"Univerzalni web uredski paket za izradu i uređivanje dokumenata, proračunskih tablica i prezentacija, arhiviranje, kodiranje i kriptografsku zaštitu informacija.","cs":"Univerzální webový kancelářský balík pro vytváření a úpravu dokumentů, tabulek a prezentací, archivaci, kódování a kryptografickou ochranu informací.","sk":"Univerzálny webový kancelársky balík na vytváranie a úpravu dokumentov, tabuliek a prezentácií, archiváciu, kódovanie a kryptografickú ochranu informácií.","hu":"Univerzális webes irodai csomag dokumentumok, táblázatok és prezentációk létrehozásához és szerkesztéséhez, archiváláshoz, kódoláshoz és az információk kriptográfiai védelméhez.","sv":"Universellt webbaserat kontorspaket för att skapa och redigera dokument, kalkylblad och presentationer, arkivera, koda och kryptografiskt skydda information.","no":"Universell nettbasert kontorpakke for oppretting og redigering av dokumenter, regneark og presentasjoner, arkivering, koding og kryptografisk beskyttelse av informasjon.","da":"Universel webbaseret kontorpakke til oprettelse og redigering af dokumenter, regneark og præsentationer, arkivering, kodning og kryptografisk beskyttelse af information.","fi":"Yleiskäyttöinen verkkotoimisto-ohjelmisto asiakirjojen, laskentataulukoiden ja esitysten luomiseen ja muokkaamiseen sekä tietojen arkistointiin, koodaukseen ja kryptografiseen suojaamiseen.","ar":"حزمة مكتبية شاملة عبر الويب لإنشاء المستندات وجداول البيانات والعروض التقديمية وتحريرها، وأرشفة المعلومات وترميزها وحمايتها بالتشفير.","he":"חבילת יישומי משרד אוניברסלית מבוססת אינטרנט ליצירה ולעריכה של מסמכים, גיליונות אלקטרוניים ומצגות, לארכוב, לקידוד ולהגנה קריפטוגרפית על מידע.","zh-CN":"通用网页办公套件，用于创建和编辑文档、电子表格及演示文稿，以及信息归档、编码和密码学保护。","zh-TW":"通用網頁辦公套件，用於建立和編輯文件、試算表及簡報，以及資訊封存、編碼和密碼學保護。","ja":"文書、表計算、プレゼンテーションの作成・編集、情報のアーカイブ、符号化、暗号技術による保護に対応する汎用ウェブオフィススイート。","ko":"문서, 스프레드시트 및 프레젠테이션의 작성과 편집, 정보의 보관, 인코딩 및 암호학적 보호를 위한 범용 웹 오피스 제품군.","hi":"दस्तावेज़, स्प्रेडशीट और प्रस्तुतियाँ बनाने और संपादित करने, जानकारी के संग्रहण, एन्कोडिंग और क्रिप्टोग्राफ़िक सुरक्षा के लिए एक सार्वभौमिक वेब ऑफिस सुइट।","id":"Paket perkantoran web universal untuk membuat dan menyunting dokumen, lembar kerja dan presentasi, mengarsipkan, mengodekan, serta melindungi informasi secara kriptografis.","vi":"Bộ ứng dụng văn phòng web đa năng để tạo và chỉnh sửa tài liệu, bảng tính và bản trình chiếu, lưu trữ, mã hóa biểu diễn và bảo vệ thông tin bằng mật mã.","th":"ชุดโปรแกรมสำนักงานบนเว็บอเนกประสงค์สำหรับสร้างและแก้ไขเอกสาร สเปรดชีต และงานนำเสนอ รวมถึงจัดเก็บถาวร เข้ารหัสข้อมูล และปกป้องข้อมูลด้วยวิทยาการเข้ารหัสลับ"},
'sectron':{
bg:"Интелигентни инструменти за мениджъри, които оптимизират работните процеси и повишават ефективността.",
en:"Smart tools for managers to streamline workflows and improve efficiency.",
de:"Intelligente Tools für Führungskräfte, um Abläufe zu optimieren und die Effizienz zu steigern.",
fr:"Des outils intelligents pour aider les managers à simplifier les processus et gagner en efficacité.",
es:"Herramientas inteligentes para que los responsables optimicen procesos y mejoren la eficiencia.",
it:"Strumenti intelligenti per i manager, per semplificare i processi e migliorare l'efficienza.",
pt:"Ferramentas inteligentes para gestores simplificarem processos e melhorarem a eficiência.",
nl:"Slimme tools voor managers om werkprocessen te stroomlijnen en efficiënter te werken.",
pl:"Inteligentne narzędzia dla menedżerów usprawniające procesy i zwiększające efektywność.",
ro:"Instrumente inteligente pentru manageri, care simplifică fluxurile de lucru și cresc eficiența.",
el:"Έξυπνα εργαλεία για στελέχη, που απλοποιούν τις διαδικασίες και βελτιώνουν την αποδοτικότητα.",
tr:"Yöneticilerin iş akışlarını kolaylaştırıp verimliliği artırması için akıllı araçlar.",
ru:"Умные инструменты для руководителей, упрощающие рабочие процессы и повышающие эффективность.",
uk:"Розумні інструменти для керівників, що оптимізують робочі процеси та підвищують ефективність.",
sr:"Паметни алати за менаџере који поједностављују радне процесе и повећавају ефикасност.",
hr:"Pametni alati za menadžere koji pojednostavljuju radne procese i povećavaju učinkovitost.",
cs:"Chytré nástroje pro manažery, které zjednodušují pracovní postupy a zvyšují efektivitu.",
sk:"Inteligentné nástroje pre manažérov, ktoré zjednodušujú pracovné postupy a zvyšujú efektivitu.",
hu:"Intelligens eszközök vezetőknek a munkafolyamatok egyszerűsítésére és a hatékonyság növelésére.",
sv:"Smarta verktyg för chefer som förenklar arbetsflöden och ökar effektiviteten.",
no:"Smarte verktøy for ledere som forenkler arbeidsprosesser og øker effektiviteten.",
da:"Smarte værktøjer til ledere, der strømliner arbejdsgange og øger effektiviteten.",
fi:"Älykkäät työkalut johtajille työnkulkujen sujuvoittamiseen ja tehokkuuden parantamiseen.",
ar:"أدوات ذكية للمديرين لتبسيط سير العمل وتحسين الكفاءة.",
he:"כלים חכמים למנהלים לייעול תהליכי עבודה ולשיפור היעילות.",
'zh-CN':"帮助管理者简化工作流程、提高效率的智能工具。",
'zh-TW':"協助管理者簡化工作流程、提升效率的智慧工具。",
ja:"業務フローを効率化し、生産性を高める管理職向けのスマートツール。",
ko:"관리자의 업무 흐름을 간소화하고 효율성을 높이는 스마트 도구.",
hi:"कार्यप्रवाह सुव्यवस्थित करने और दक्षता बढ़ाने के लिए प्रबंधकों हेतु स्मार्ट उपकरण।",
id:"Alat cerdas untuk manajer guna menyederhanakan alur kerja dan meningkatkan efisiensi.",
vi:"Công cụ thông minh giúp nhà quản lý tối ưu quy trình làm việc và nâng cao hiệu quả.",
th:"เครื่องมืออัจฉริยะสำหรับผู้จัดการเพื่อปรับขั้นตอนการทำงานและเพิ่มประสิทธิภาพ",
},
'all-world-tv':{
bg:'Многоезичен каталог и интерфейс за телевизионни канали по държави.',
en:'A multilingual catalog and interface for television channels by country.',
de:'Mehrsprachiger Katalog und Oberfläche für Fernsehsender nach Ländern.',
fr:'Catalogue multilingue et interface pour les chaînes de télévision par pays.',
es:'Catálogo multilingüe e interfaz para canales de televisión por país.',
it:'Catalogo multilingue e interfaccia per canali televisivi per paese.',
pt:'Catálogo multilíngue e interface para canais de televisão por país.',
nl:'Meertalige catalogus en interface voor televisiezenders per land.',
pl:'Wielojęzyczny katalog i interfejs kanałów telewizyjnych według krajów.',
ro:'Catalog multilingv și interfață pentru canale TV pe țări.',
el:'Πολύγλωσσος κατάλογος και διεπαφή τηλεοπτικών καναλιών ανά χώρα.',
tr:'Ülkelere göre televizyon kanalları için çok dilli katalog ve arayüz.',
ru:'Многоязычный каталог и интерфейс телеканалов по странам.',
uk:'Багатомовний каталог та інтерфейс телеканалів за країнами.',
sr:'Вишејезични каталог и интерфејс ТВ канала по земљама.',
hr:'Višejezični katalog i sučelje TV kanala po državama.',
cs:'Vícejazyčný katalog a rozhraní televizních kanálů podle zemí.',
sk:'Viacjazyčný katalóg a rozhranie televíznych kanálov podľa krajín.',
hu:'Többnyelvű katalógus és felület országok szerinti TV-csatornákhoz.',
sv:'Flerspråkig katalog och gränssnitt för TV-kanaler per land.',
no:'Flerspråklig katalog og grensesnitt for TV-kanaler etter land.',
da:'Flersproget katalog og grænseflade til TV-kanaler efter land.',
fi:'Monikielinen luettelo ja käyttöliittymä TV-kanaville maittain.',
ar:'دليل متعدد اللغات وواجهة لقنوات التلفزيون حسب الدولة.',
he:'קטלוג רב-לשוני וממשק לערוצי טלוויזיה לפי מדינה.',
'zh-CN':'按国家分类的多语言电视频道目录和界面。',
'zh-TW':'依國家分類的多語言電視頻道目錄與介面。',
ja:'国別のテレビチャンネル向け多言語カタログとインターフェース。',
ko:'국가별 TV 채널을 위한 다국어 카탈로그와 인터페이스.',
hi:'देश के अनुसार टीवी चैनलों के लिए बहुभाषी कैटलॉग और इंटरफ़ेस।',
id:'Katalog multibahasa dan antarmuka saluran TV berdasarkan negara.',
vi:'Danh mục đa ngôn ngữ và giao diện kênh truyền hình theo quốc gia.',
th:'แคตตาล็อกหลายภาษาและอินเทอร์เฟซสำหรับช่องทีวีแยกตามประเทศ'
},
'all-world-cinema':{
bg:'Уеб приложение за откриване и достъп до аудиовизуално съдържание от публични външни каталози.',
en:'A web application for discovering and accessing audiovisual material referenced by public external catalogues.',
de:'Webanwendung zum Entdecken und Aufrufen audiovisueller Inhalte aus öffentlichen externen Katalogen.',
fr:'Application web pour découvrir et accéder à des contenus audiovisuels référencés par des catalogues publics externes.',
es:'Aplicación web para descubrir y acceder a material audiovisual referenciado por catálogos públicos externos.',
it:'Applicazione web per scoprire e accedere a contenuti audiovisivi indicizzati da cataloghi pubblici esterni.',
pt:'Aplicação web para descobrir e aceder a conteúdos audiovisuais referenciados por catálogos públicos externos.',
nl:'Webapp om audiovisueel materiaal uit openbare externe catalogi te ontdekken en te openen.',
pl:'Aplikacja internetowa do odkrywania i otwierania materiałów audiowizualnych z publicznych katalogów zewnętrznych.',
ro:'Aplicație web pentru descoperirea și accesarea materialelor audiovizuale din cataloage publice externe.',
el:'Διαδικτυακή εφαρμογή για ανακάλυψη και πρόσβαση σε οπτικοακουστικό υλικό από δημόσιους εξωτερικούς καταλόγους.',
tr:'Herkese açık harici kataloglardaki görsel-işitsel içerikleri keşfetmek ve erişmek için web uygulaması.',
ru:'Веб-приложение для поиска и доступа к аудиовизуальным материалам из публичных внешних каталогов.',
uk:'Вебзастосунок для пошуку та доступу до аудіовізуальних матеріалів із публічних зовнішніх каталогів.',
sr:'Веб апликација за откривање и приступ аудиовизуелном садржају из јавних спољних каталога.',
hr:'Web aplikacija za otkrivanje i pristup audiovizualnom sadržaju iz javnih vanjskih kataloga.',
cs:'Webová aplikace pro objevování a přístup k audiovizuálnímu obsahu z veřejných externích katalogů.',
sk:'Webová aplikácia na objavovanie a prístup k audiovizuálnemu obsahu z verejných externých katalógov.',
hu:'Webalkalmazás nyilvános külső katalógusok audiovizuális tartalmainak felfedezéséhez és eléréséhez.',
sv:'Webbapp för att upptäcka och komma åt audiovisuellt material från offentliga externa kataloger.',
no:'Nettapp for å oppdage og få tilgang til audiovisuelt materiale fra offentlige eksterne kataloger.',
da:'Webapp til at finde og få adgang til audiovisuelt materiale fra offentlige eksterne kataloger.',
fi:'Verkkosovellus julkisissa ulkoisissa luetteloissa viitattujen audiovisuaalisten aineistojen löytämiseen ja käyttöön.',
ar:'تطبيق ويب لاكتشاف والوصول إلى مواد سمعية بصرية من كتالوجات خارجية عامة.',
he:'אפליקציית ווב לגילוי וגישה לתוכן אורקולי מקטלוגים ציבוריים חיצוניים.',
'zh-CN':'用于发现和访问公共外部目录中视听内容的网页应用。',
'zh-TW':'用於探索與存取公共外部目錄中視聽內容的網頁應用。',
ja:'公開外部カタログに掲載された映像・音声コンテンツを見つけてアクセスするWebアプリ。',
ko:'공개 외부 카탈로그의 시청각 자료를 찾고 접근하는 웹 앱.',
hi:'सार्वजनिक बाहरी कैटलॉग में संदर्भित ऑडियो-विज़ुअल सामग्री खोजने और एक्सेस करने के लिए वेब ऐप।',
id:'Aplikasi web untuk menemukan dan mengakses materi audiovisual dari katalog eksternal publik.',
vi:'Ứng dụng web để khám phá và truy cập nội dung nghe nhìn từ các danh mục công khai bên ngoài.',
th:'เว็บแอปสำหรับค้นหาและเข้าถึงสื่อภาพและเสียงจากแคตตาล็อกภายนอกสาธารณะ'
},
'radio':{
bg:'Уеб каталог за интернет радиостанции и директни потоци.',
en:'A web catalog for internet radio stations and direct streams.',
de:'Webkatalog für Internetradiosender und Direktstreams.',
fr:'Catalogue web de radios Internet et de flux directs.',
es:'Catálogo web de emisoras de radio por Internet y transmisiones directas.',
it:'Catalogo web di stazioni radio Internet e flussi diretti.',
pt:'Catálogo web de estações de rádio na Internet e transmissões diretas.',
nl:'Webcatalogus voor internetradiostations en directe streams.',
pl:'Katalog internetowy stacji radiowych i bezpośrednich strumieni.',
ro:'Catalog web pentru posturi radio online și fluxuri directe.',
el:'Διαδικτυακός κατάλογος ραδιοφωνικών σταθμών και άμεσων ροών.',
tr:'İnternet radyo istasyonları ve doğrudan yayınlar için web kataloğu.',
ru:'Веб-каталог интернет-радиостанций и прямых потоков.',
uk:'Вебкаталог інтернет-радіостанцій і прямих потоків.',
sr:'Веб каталог интернет радио станица и директних токова.',
hr:'Web katalog internetskih radijskih postaja i izravnih streamova.',
cs:'Webový katalog internetových rádií a přímých streamů.',
sk:'Webový katalóg internetových rádií a priamych streamov.',
hu:'Webes katalóg internetes rádióállomásokhoz és közvetlen streamekhez.',
sv:'Webbkatalog för internetradiostationer och direktströmmar.',
no:'Nettkatalog for internettradiostasjoner og direktestrømmer.',
da:'Webkatalog til internetradiostationer og direkte streams.',
fi:'Verkkoluettelo internet-radioasemille ja suorille lähetyksille.',
ar:'دليل ويب لمحطات راديو الإنترنت والبث المباشر.',
he:'קטלוג ווב לתחנות רדיו אינטרנטיות ושידורים ישירים.',
'zh-CN':'互联网广播电台和直连流的网页目录。',
'zh-TW':'網路廣播電台與直接串流的網頁目錄。',
ja:'インターネットラジオ局と直接ストリームのWebカタログ。',
ko:'인터넷 라디오 방송국과 직접 스트림을 위한 웹 카탈로그.',
hi:'इंटरनेट रेडियो स्टेशनों और डायरेक्ट स्ट्रीम का वेब कैटलॉग।',
id:'Katalog web untuk stasiun radio internet dan streaming langsung.',
vi:'Danh mục web cho đài phát thanh Internet và luồng trực tiếp.',
th:'แคตตาล็อกเว็บสำหรับสถานีวิทยุอินเทอร์เน็ตและสตรีมโดยตรง'
},
'alpha-2':{
bg:'Изкуствен интелект – олекотен езиков модел.',
en:'Artificial intelligence – lightweight language model.',
de:'Künstliche Intelligenz – leichtgewichtiges Sprachmodell.',
fr:'Intelligence artificielle – modèle linguistique léger.',
es:'Inteligencia artificial – modelo de lenguaje ligero.',
it:'Intelligenza artificiale – modello linguistico leggero.',
pt:'Inteligência artificial – modelo de linguagem leve.',
nl:'Kunstmatige intelligentie – licht taalmodel.',
pl:'Sztuczna inteligencja – lekki model językowy.',
ro:'Inteligență artificială – model lingvistic ușor.',
el:'Τεχνητή νοημοσύνη – ελαφρύ γλωσσικό μοντέλο.',
tr:'Yapay zekâ – hafif dil modeli.',
ru:'Искусственный интеллект — облегчённая языковая модель.',
uk:'Штучний інтелект — полегшена мовна модель.',
sr:'Вештачка интелигенција – лагани језички модел.',
hr:'Umjetna inteligencija – lagani jezični model.',
cs:'Umělá inteligence – odlehčený jazykový model.',
sk:'Umelá inteligencia – ľahký jazykový model.',
hu:'Mesterséges intelligencia – könnyű nyelvi modell.',
sv:'Artificiell intelligens – lätt språkmodell.',
no:'Kunstig intelligens – lett språkmodell.',
da:'Kunstig intelligens – let sprogmodel.',
fi:'Tekoäly – kevyt kielimalli.',
ar:'ذكاء اصطناعي – نموذج لغوي خفيف.',
he:'בינה מלאכותית – מודל שפה קל.',
'zh-CN':'人工智能——轻量级语言模型。',
'zh-TW':'人工智慧——輕量級語言模型。',
ja:'人工知能 – 軽量言語モデル。',
ko:'인공지능 – 경량 언어 모델.',
hi:'कृत्रिम बुद्धिमत्ता – हल्का भाषा मॉडल।',
id:'Kecerdasan buatan – model bahasa ringan.',
vi:'Trí tuệ nhân tạo – mô hình ngôn ngữ nhẹ.',
th:'ปัญญาประดิษฐ์ – โมเดลภาษาขนาดเบา'
}
};
const PROJECTS={
"world-maps":{"name":"World Maps","icon":"◎","bg":"Интерактивни карти, сателитни изображения, 3D терен, маршрути и GIS инструменти.","en":"Interactive maps, satellite imagery, 3D terrain, routing and GIS tools.","tags":["Maps","3D","GIS"],"app":"https://stankowspas.github.io/projects/world-maps/"},
'devanagari-cryptor':{name:'Web G-Office',icon:'◇',bg:"Универсален уеб офис пакет за създаване и редактиране на документи, електронни таблици и презентации, архивиране, кодиране и криптографска защита на информацията.",en:"A universal web office suite for creating and editing documents, spreadsheets and presentations, archiving, encoding and cryptographic protection of information.",tags:['Encryption','Unicode','Offline'],app:'/projects/web-g-office/'},
'all-world-tv':{name:'All World IPTV',icon:'▣',bg:'Многоезичен каталог и интерфейс за телевизионни канали по държави.',en:'A multilingual catalog and interface for television channels by country.',tags:['TV','Streaming','Web'],app:'https://stankowspas.github.io/projects/all-world-tv/app/'},
'all-world-cinema':{name:'All-World Cinema',icon:'◫',bg:'Уеб приложение за откриване и достъп до аудиовизуално съдържание от публични външни каталози.',en:'A web application for discovering and accessing audiovisual material referenced by public external catalogues.',tags:['Cinema','Catalog','Web'],app:'https://stankowspas.github.io/projects/all-world-cinema/app/'},
'radio':{name:'SSGPT14 Radio',icon:'◉',bg:'Уеб каталог за интернет радиостанции и директни потоци.',en:'A web catalog for internet radio stations and direct streams.',tags:['Radio','Streaming','Catalog'],app:'https://stankowspas.github.io/projects/radio/'},
'sectron':{name:'SECTRON — Projects',icon:'▤',bg:"Интелигентни инструменти за мениджъри, които оптимизират работните процеси и повишават ефективността.",en:'Smart tools for managers to streamline workflows and improve efficiency.',tags:['CAD','DWG','Tools'],app:'https://stankowspas.github.io/projects/sectron/'},
'alpha-2':{name:'Alpha Chat 2.0',icon:'α',bg:'Изкуствен интелект – олекотен езиков модел.',en:'Artificial intelligence – lightweight language model.',tags:['AI','Language Model','Lightweight'],repo:'https://github.com/stankowspas/Alpha-2',app:'https://stankowspas.github.io/Alpha-2/'},
 'games':{name:'Games',icon:'▦',bg:'Браузърни игри — WebCraft BG и бъдещи игрови проекти.',en:'Browser games — WebCraft BG and upcoming game projects.',tags:['Games','3D','WebGL'],app:'https://stankowspas.github.io/projects/games/'}
};
const pathParts=location.pathname.split('/').filter(Boolean);const isProject=pathParts[0]==='projects';const queryLang=new URLSearchParams(location.search).get('lang');const pathLang=!isProject&&LANGS[pathParts[0]]?pathParts[0]:null;const code=queryLang&&LANGS[queryLang]?queryLang:(pathLang||localStorage.getItem('siteLang')||'en');const c=COPY[code]||COPY.en;localStorage.setItem('siteLang',code);document.documentElement.lang=code;document.documentElement.dir=['ar','he'].includes(code)?'rtl':'ltr';
function renderHome(){
 const eyebrow=document.querySelector('#eyebrow'),intro=document.querySelector('#intro');
 if(eyebrow){eyebrow.textContent='';eyebrow.style.display='none'} if(intro)intro.textContent=c[1];
 const panel=document.querySelector('.panel');if(panel)panel.remove();
 const hero=document.querySelector('.hero'),section=document.createElement('section');
 section.className='app-showcase fade-in';
 const cc=CAROUSEL_COPY[code]||CAROUSEL_COPY.en;section.innerHTML=`<div class="section-head carousel-heading"><div><div class="eyebrow">${cc.apps}</div><h2>${cc.choose}</h2></div><p>${Object.keys(PROJECTS).length}</p></div><div class="app-carousel" aria-label="${cc.apps}"><button class="carousel-arrow prev" type="button" aria-label="Previous">‹</button><div class="carousel-stage" id="carouselStage"></div><button class="carousel-arrow next" type="button" aria-label="Next">›</button></div><div class="carousel-dots" id="carouselDots"></div>`;
 hero.insertAdjacentElement('afterend',section);
 const stage=section.querySelector('#carouselStage'),dots=section.querySelector('#carouselDots'),entries=Object.entries(PROJECTS);
 let active=0,startX=0,dragging=false,moved=false;
 entries.forEach(([slug,p],i)=>{
  const desc=(PROJECT_COPY[slug]&&PROJECT_COPY[slug][code])||p.en,target=slug==='devanagari-cryptor'?`${p.app}?lang=${encodeURIComponent(code)}`:(p.app||`/projects/${slug}/?lang=${encodeURIComponent(code)}`),card=document.createElement('a');
  card.className='carousel-card';card.dataset.index=i;card.href=target;card.innerHTML=`<div class="project-icon">${p.icon}</div><h3>${p.name}</h3><p>${desc}</p><span class="card-link">${cc.open} <span>→</span></span>`;
  card.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false;return}if(i!==active){e.preventDefault();active=i;update()}});
  stage.appendChild(card);
  const dot=document.createElement('button');dot.type='button';dot.setAttribute('aria-label',p.name);dot.addEventListener('click',()=>{active=i;update()});dots.appendChild(dot);
 });
 const cards=[...stage.children],dotEls=[...dots.children];
 function update(){
  cards.forEach((card,i)=>{
   let d=i-active;if(d>entries.length/2)d-=entries.length;if(d<-entries.length/2)d+=entries.length;
   card.style.setProperty('--offset',d);card.classList.toggle('active',d===0);card.classList.toggle('far',Math.abs(d)>1);
   card.setAttribute('aria-current',d===0?'true':'false');
  });dotEls.forEach((d,i)=>d.classList.toggle('active',i===active));
 }
 const go=n=>{active=(active+n+entries.length)%entries.length;update()};
 section.querySelector('.prev').addEventListener('click',()=>go(-1));section.querySelector('.next').addEventListener('click',()=>go(1));
 stage.addEventListener('pointerdown',e=>{dragging=true;moved=false;startX=e.clientX});
 stage.addEventListener('pointermove',e=>{if(dragging&&Math.abs(e.clientX-startX)>12)moved=true});
 stage.addEventListener('pointerup',e=>{if(!dragging)return;const dx=e.clientX-startX;dragging=false;if(Math.abs(dx)>45)go(dx<0?1:-1)});
 stage.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||Math.abs(e.deltaY)>20){e.preventDefault();go((e.deltaX||e.deltaY)>0?1:-1)}},{passive:false});
 document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
 update();
}
function renderProject(){const slug=pathParts[1];const p=PROJECTS[slug];const hero=document.querySelector('.hero');if(!p){hero.innerHTML='<h1>Project</h1><p>Not found.</p>';return}document.title=p.name+' · Spas Stankov';const desc=slug==='devanagari-cryptor'?((PROJECT_COPY[slug]&&PROJECT_COPY[slug][code])||p.en):(code==='bg'?p.bg:p.en);hero.innerHTML=`<a class="back" href="/${code}/">← ${c[6]}</a><div class="project-view glass fade-in"><div class="eyebrow">${c[7]}</div><h2>${p.name}</h2><p>${desc}</p><div class="project-meta">${p.tags.map(t=>`<span class="chip">${t}</span>`).join('')}</div>${slug==='all-world-tv'?`<div class="embedded-demo"><div class="embedded-demo-bar"><span>Live demo</span><button class="demo-fullscreen" type="button" title="Full screen">⛶</button></div><iframe id="tvDemo" src="/projects/all-world-tv/app/?lang=${encodeURIComponent(code)}&v=3" title="All-World TV interactive demo" allow="autoplay; fullscreen" allowfullscreen></iframe></div>`:''}<div class="action-row">${p.app?`<a class="btn" href="${p.app}" target="_blank" rel="noopener">Open ${p.name} ↗</a>`:''}${p.repo?`<a class="btn" href="${p.repo}" target="_blank" rel="noopener">GitHub ↗</a>`:''}<a class="btn" href="/${code}/">${c[6]}</a></div></div>`;if(slug==='all-world-tv'){const frame=document.querySelector('#tvDemo');const fs=document.querySelector('.demo-fullscreen');if(fs&&frame)fs.addEventListener('click',()=>{if(frame.requestFullscreen)frame.requestFullscreen()})}}

function renderWebGOffice(){
 const hero=document.querySelector('.hero');
 const names=['Web G-Document Editor','Web G-Sheets','Web G-Presentation Editor','Web G-PDF Editor','Web G-Archiver','Web G-Devanagari Cryptor'];
 const labels={
 bg:['Текстови документи','Електронни таблици','Презентации','PDF документи','Архивиране на файлове','Кодиране и криптиране','Предстои свързване','Предишна обща версия'],
 en:['Text documents','Spreadsheets','Presentations','PDF documents','File archiving','Encoding and encryption','Pending integration','Previous combined version'],
 de:['Textdokumente','Tabellen','Präsentationen','PDF-Dokumente','Dateiarchivierung','Kodierung und Verschlüsselung','Integration ausstehend','Bisherige Gesamtversion'],
 fr:['Documents texte','Feuilles de calcul','Présentations','Documents PDF','Archivage de fichiers','Encodage et chiffrement','Intégration à venir','Version précédente'],
 es:['Documentos de texto','Hojas de cálculo','Presentaciones','Documentos PDF','Archivado de archivos','Codificación y cifrado','Integración pendiente','Versión conjunta anterior'],
 it:['Documenti di testo','Fogli di calcolo','Presentazioni','Documenti PDF','Archiviazione di file','Codifica e cifratura','Integrazione in attesa','Versione precedente'],
 pt:['Documentos de texto','Folhas de cálculo','Apresentações','Documentos PDF','Arquivamento de ficheiros','Codificação e encriptação','Integração pendente','Versão anterior'],
 nl:['Tekstdocumenten','Spreadsheets','Presentaties','PDF-documenten','Bestandsarchivering','Codering en versleuteling','Integratie volgt','Vorige versie'],
 pl:['Dokumenty tekstowe','Arkusze kalkulacyjne','Prezentacje','Dokumenty PDF','Archiwizacja plików','Kodowanie i szyfrowanie','Integracja w toku','Poprzednia wersja'],
 ro:['Documente text','Foi de calcul','Prezentări','Documente PDF','Arhivarea fișierelor','Codificare și criptare','Integrare în așteptare','Versiunea anterioară'],
 el:['Έγγραφα κειμένου','Υπολογιστικά φύλλα','Παρουσιάσεις','Έγγραφα PDF','Αρχειοθέτηση αρχείων','Κωδικοποίηση και κρυπτογράφηση','Εκκρεμεί ενσωμάτωση','Προηγούμενη έκδοση'],
 tr:['Metin belgeleri','Elektronik tablolar','Sunumlar','PDF belgeleri','Dosya arşivleme','Kodlama ve şifreleme','Entegrasyon bekleniyor','Önceki sürüm'],
 ru:['Текстовые документы','Электронные таблицы','Презентации','Документы PDF','Архивация файлов','Кодирование и шифрование','Интеграция ожидается','Предыдущая версия'],
 uk:['Текстові документи','Електронні таблиці','Презентації','Документи PDF','Архівування файлів','Кодування та шифрування','Очікується інтеграція','Попередня версія'],
 sr:['Текстуални документи','Табеле','Презентације','PDF документи','Архивирање датотека','Кодирање и шифровање','Интеграција предстоји','Претходна верзија'],
 hr:['Tekstualni dokumenti','Proračunske tablice','Prezentacije','PDF dokumenti','Arhiviranje datoteka','Kodiranje i šifriranje','Integracija slijedi','Prethodna verzija'],
 cs:['Textové dokumenty','Tabulky','Prezentace','PDF dokumenty','Archivace souborů','Kódování a šifrování','Integrace se připravuje','Předchozí verze'],
 sk:['Textové dokumenty','Tabuľky','Prezentácie','PDF dokumenty','Archivácia súborov','Kódovanie a šifrovanie','Integrácia sa pripravuje','Predchádzajúca verzia'],
 hu:['Szöveges dokumentumok','Táblázatok','Bemutatók','PDF-dokumentumok','Fájlarchiválás','Kódolás és titkosítás','Integrációra vár','Előző verzió'],
 sv:['Textdokument','Kalkylblad','Presentationer','PDF-dokument','Filarkivering','Kodning och kryptering','Integration väntar','Tidigare version'],
 no:['Tekstdokumenter','Regneark','Presentasjoner','PDF-dokumenter','Filarkivering','Koding og kryptering','Integrasjon gjenstår','Forrige versjon'],
 da:['Tekstdokumenter','Regneark','Præsentationer','PDF-dokumenter','Filarkivering','Kodning og kryptering','Integration afventer','Tidligere version'],
 fi:['Tekstiasiakirjat','Laskentataulukot','Esitykset','PDF-asiakirjat','Tiedostojen arkistointi','Koodaus ja salaus','Integrointi odottaa','Edellinen versio'],
 ar:['مستندات نصية','جداول بيانات','عروض تقديمية','مستندات PDF','أرشفة الملفات','الترميز والتشفير','بانتظار الدمج','الإصدار السابق'],
 he:['מסמכי טקסט','גיליונות אלקטרוניים','מצגות','מסמכי PDF','ארכוב קבצים','קידוד והצפנה','ממתין לשילוב','גרסה קודמת'],
 'zh-CN':['文本文档','电子表格','演示文稿','PDF 文档','文件归档','编码与加密','待集成','上一版本'],
 'zh-TW':['文字文件','試算表','簡報','PDF 文件','檔案封存','編碼與加密','待整合','上一版本'],
 ja:['文書','表計算','プレゼンテーション','PDF 文書','ファイルアーカイブ','符号化と暗号化','統合予定','旧バージョン'],
 ko:['텍스트 문서','스프레드시트','프레젠테이션','PDF 문서','파일 압축 및 보관','인코딩 및 암호화','연동 예정','이전 버전'],
 hi:['टेक्स्ट दस्तावेज़','स्प्रेडशीट','प्रस्तुतियाँ','PDF दस्तावेज़','फ़ाइल संग्रह','एन्कोडिंग और एन्क्रिप्शन','एकीकरण बाकी','पिछला संस्करण'],
 id:['Dokumen teks','Lembar kerja','Presentasi','Dokumen PDF','Pengarsipan berkas','Pengodean dan enkripsi','Integrasi tertunda','Versi sebelumnya'],
 vi:['Tài liệu văn bản','Bảng tính','Bản trình bày','Tài liệu PDF','Lưu trữ tệp','Mã hóa và mật mã','Chờ tích hợp','Phiên bản trước'],
 th:['เอกสารข้อความ','สเปรดชีต','งานนำเสนอ','เอกสาร PDF','การจัดเก็บไฟล์','การเข้ารหัสและการเข้ารหัสลับ','รอการเชื่อมต่อ','รุ่นก่อนหน้า']
 };
 const l=labels[code]||labels.en;
 const icons=['<path d="M7 3h7l5 5v13H7zM14 3v6h5M10 13h6m-6 4h6"/>','<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M4 15h16M10 4v16M15 4v16"/>','<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4m-5 0h10M7 13l4-4 3 3 3-5"/>','<path d="M6 3h8l5 5v13H6zM14 3v6h5m-9 5h5m-5 3h3"/>','<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v12h14V9M10 13h4"/>','<path d="M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6zM9 12l2 2 4-4"/>'];
 const colors=['#79b2ff','#71d9a1','#f5ae70','#f48d95','#e5c779','#c4a4ff'];
 const desc=(PROJECT_COPY['devanagari-cryptor']||{})[code]||PROJECTS['devanagari-cryptor'].en;
 document.title='Web G-Office · Spas Stankov';
 hero.classList.add('office-hero');
 hero.innerHTML=`<div class="office-heading"><h1>Web G-Office</h1><p>${desc}</p></div><section class="projects-grid office-grid" aria-label="Web G-Office">${names.map((name,i)=>`<${(i===1||i===2||i===3||i===4||i===5)?'a':'article'} class="project-card office-card"${(i===1||i===2||i===3||i===4||i===5)?' href="/projects/web-g-office/'+(i===1?'sheets':i===2?'presentation':i===3?'pdf-editor':i===4?'archiver':'cryptor')+'/?lang='+encodeURIComponent(code)+'"':''} style="--office-accent:${colors[i]}${(i===1||i===2||i===3||i===4||i===5)?';cursor:pointer;text-decoration:none;color:inherit':''}"><div class="project-icon office-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[i]}</svg></div><h3 lang="en" dir="ltr">${name}</h3><p>${l[i]}</p><span class="office-status">${(i===1||i===2||i===3||i===4||i===5)?(CAROUSEL_COPY[code]||CAROUSEL_COPY.en).open:l[6]}</span></${(i===1||i===2||i===3||i===4||i===5)?'a':'article'}>`).join('')}</section>`;
}

if(isProject&&pathParts[1]==='web-g-office')renderWebGOffice();else if(isProject)renderProject();else renderHome();
const CONTACT_COPY={
bg:{button:'Контакт',title:'Свържете се с мен',subtitle:'Изпратете съобщение директно през формата.',name:'Име',email:'Вашият email',subject:'Тема',message:'Съобщение',send:'Изпрати съобщение',sending:'Изпращане…',success:'Съобщението е изпратено успешно.',error:'Неуспешно изпращане. Опитайте отново.',pending:'Формата очаква активиране на защитения канал за изпращане.'},
en:{button:'Contact',title:'Contact me',subtitle:'Send a message directly through the form.',name:'Name',email:'Your email',subject:'Subject',message:'Message',send:'Send message',sending:'Sending…',success:'Message sent successfully.',error:'Sending failed. Please try again.',pending:'The form is awaiting activation of the secure delivery channel.'}
};
function setupContact(){
 const t=CONTACT_COPY[code]||CONTACT_COPY.en;const footer=document.querySelector('footer');if(!footer)return;
 const link=document.createElement('button');link.type='button';link.className='footer-contact';link.textContent=t.button;footer.appendChild(document.createTextNode(' · '));footer.appendChild(link);
 const modal=document.createElement('div');modal.className='contact-modal';modal.setAttribute('aria-hidden','true');
 modal.innerHTML=`<div class="contact-backdrop"></div><section class="contact-dialog glass" role="dialog" aria-modal="true" aria-labelledby="contactTitle"><button class="contact-close" type="button" aria-label="Close">×</button><div class="eyebrow">${t.button}</div><h2 id="contactTitle">${t.title}</h2><p class="contact-subtitle">${t.subtitle}</p><form id="contactForm"><div class="contact-grid"><label><span>${t.name}</span><input name="name" autocomplete="name" required></label><label><span>${t.email}</span><input name="email" type="email" autocomplete="email" required></label></div><label><span>${t.subject}</span><input name="subject" required></label><label><span>${t.message}</span><textarea name="message" rows="6" required></textarea></label><input class="contact-hp" name="_gotcha" tabindex="-1" autocomplete="off"><button class="contact-send" type="submit">${t.send}</button><div class="contact-status" aria-live="polite"></div></form></section>`;
 document.body.appendChild(modal);
 const close=()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open')};
 const open=()=>{modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');setTimeout(()=>modal.querySelector('input')?.focus(),180)};
 link.addEventListener('click',open);modal.querySelector('.contact-close').addEventListener('click',close);modal.querySelector('.contact-backdrop').addEventListener('click',close);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))close()});
 modal.querySelector('#contactForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.currentTarget,status=modal.querySelector('.contact-status'),button=modal.querySelector('.contact-send');
  if(form._gotcha&&form._gotcha.value)return;
  const payload=Object.fromEntries(new FormData(form).entries());
  payload._subject='Portfolio contact · '+(payload.subject||'Message');
  payload._template='table';
  payload._url=location.href;
  button.disabled=true;button.textContent=t.sending;status.textContent='';
  try{
    const target=['s.stankow','protonmail.com'].join('@');
    const r=await fetch('https://formsubmit.co/ajax/'+encodeURIComponent(target),{
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify(payload)
    });
    const data=await r.json().catch(()=>({}));
    if(r.ok&&data.success!==false){
      form.reset();status.textContent=t.success;status.className='contact-status success';
    }else{
      status.textContent=(data.message||t.error);status.className='contact-status error';
    }
  }catch(err){
    status.textContent=t.error;status.className='contact-status error';
  }finally{
    button.disabled=false;button.textContent=t.send;
  }
});
}
setupContact();
