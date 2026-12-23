export type QuizQuestion = {
  topic: string;
  question: string;
  type?: "choice" | "fill" | "associate" | "sequence";
  options?: string[];
  pairs?: { left: string; right: string }[];
  answer: number | string | string[];
  explanation: string;
  difficulty?: "easy" | "medium" | "hard";
};

export const quizTopics = [
  { id: "all", label: "Mixed", description: "All A1 topics" },
  { id: "alphabet", label: "Alphabet & pronunciation", description: "Letters and basic sounds" },
  { id: "articles", label: "Articles", description: "le, la, les, un, une, des" },
  { id: "adjectives", label: "Adjectives", description: "Agreement, gender, and position" },
  { id: "pronouns", label: "Pronouns", description: "je, tu, il, elle, nous" },
  { id: "present", label: "Présent", description: "Être, avoir, and -er verbs" },
  { id: "irregular", label: "Irregular verbs", description: "aller, faire, venir" },
  { id: "negation", label: "Negation", description: "ne ... pas" },
  { id: "questions", label: "Questions", description: "qui, quoi, où, quand, pourquoi" },
  { id: "numbers", label: "Numbers & time", description: "Numbers, dates, and telling time" },
  { id: "family", label: "Family", description: "Family members" },
  { id: "food", label: "Food & drink", description: "Partitives, cafés, and markets" },
  { id: "travel", label: "Directions & travel", description: "Stations, transport, and hotels" },
  { id: "everyday", label: "Everyday conversation", description: "Shopping, cafés, and greetings" },
  { id: "passe-compose", label: "Passé composé", description: "Pengenalan bentuk lampau" },
  { id: "futur-proche", label: "Futur proche", description: "aller + infinitive" },
  { id: "cod", label: "COD", description: "Direct objects and object pronouns" },
  { id: "coi", label: "COI", description: "Indirect objects and lui/leur" },
  { id: "imparfait", label: "Imparfait", description: "Past habits and background" },
  { id: "futur-simple", label: "Futur simple", description: "Predictions and formal plans" },
  { id: "conditionnel", label: "Conditionnel présent", description: "Polite requests and possibilities" },
  { id: "relatifs", label: "Pronoms relatifs", description: "qui, que, dont, où" },
  { id: "y-en", label: "Y & en", description: "Replacing places and quantities" },
  { id: "comparaison", label: "Comparisons", description: "plus, moins, aussi, le plus" },
] as const;

const questionBank: QuizQuestion[] = [
  { topic: "alphabet", question: "Huruf pertama alfabet Prancis?", options: ["B", "A", "C"], answer: 1, explanation: "A adalah huruf pertama alfabet Prancis." },
  { topic: "alphabet", question: "Bagaimana bunyi \"bonjour\" secara umum?", options: ["bohn-zhoor", "bon-jur", "bangor"], answer: 0, explanation: "Pelafalan dekatnya: /bohn-zhur/, dengan bunyi \"r\" Prancis." },
  { topic: "alphabet", question: "Tanda aksen \"é\" memiliki bunyi?", options: ["É tertutup", "É terbuka", "É bisu"], answer: 0, explanation: "É umumnya dibaca sebagai vokal tertutup: /e/." },
  { topic: "alphabet", question: "Huruf h di awal \"heure\" bersifat?", options: ["Dibaca tegas", "Bisu", "Sama dengan ch"], answer: 1, explanation: "Huruf h pada \"heure\" bersifat bisu." },
  { topic: "articles", question: "Artikel untuk \"livre\" (buku)?", options: ["la", "le", "les"], answer: 1, explanation: "Livre berjenis maskulin, jadi memakai le." },
  { topic: "articles", question: "Bentuk jamak dari la maison?", options: ["le maisons", "les maison", "les maisons"], answer: 2, explanation: "la maison berubah menjadi les maisons." },
  { topic: "articles", question: "Artikel tak tentu untuk \"une pomme\"?", options: ["une", "un", "des"], answer: 0, explanation: "Pomme berjenis feminin, jadi une." },
  { topic: "articles", question: "Partitif untuk \"Je bois ... eau\"?", options: ["du", "de la", "des"], answer: 1, explanation: "Eau berjenis feminin tunggal, maka de l'eau dalam kalimat ini." },
  { topic: "pronouns", question: "Arti kata ganti \"nous\"?", options: ["Kamu", "Kami/kita", "Mereka"], answer: 1, explanation: "Nous berarti kami atau kita." },
  { topic: "pronouns", question: "Kata ganti untuk \"Marie\"?", options: ["il", "elle", "on"], answer: 1, explanation: "Marie adalah dia perempuan, memakai elle." },
  { topic: "pronouns", question: "Kata ganti hormat dan jamak?", options: ["tu", "vous", "nous"], answer: 1, explanation: "Vous dipakai untuk hormat atau orang jamak." },
  { topic: "pronouns", question: "Pasangan kata ganti untuk \"I\" adalah?", options: ["tu", "je", "il"], answer: 1, explanation: "Je berarti saya atau aku." },
  { topic: "present", question: "Konjugasi je untuk être?", options: ["suis", "es", "est"], answer: 0, explanation: "Je suis: Saya adalah." },
  { topic: "present", question: "Konjugasi nous untuk avoir?", options: ["avons", "avez", "ont"], answer: 0, explanation: "Nous avons: Kami/kita mempunyai." },
  { topic: "present", question: "Konjugasi tu untuk parler?", options: ["parles", "parle", "parlez"], answer: 0, explanation: "Kata kerja -er untuk tu memakai akhiran -es." },
  { topic: "present", question: "Il ... (makan) une pomme.", options: ["mange", "manges", "mangeons"], answer: 0, explanation: "Il mange une pomme: Dia makan sebuah apel." },
  { topic: "negation", question: "Bentuk negatif dari \"Je parle français\"?", options: ["Je pas parle", "Je ne parle pas français", "Je parle ne pas"], answer: 1, explanation: "Negasi dibentuk sebagai ne + kata kerja + pas." },
  { topic: "negation", question: "Je n'aime ... café.", options: ["pas", "plus", "jamais"], answer: 0, explanation: "Je n'aime pas le café berarti saya tidak suka kopi." },
  { topic: "negation", question: "Il ne mange ...?", options: ["pas", "de", "une"], answer: 0, explanation: "Pas melengkapi negasi ne ... pas." },
  { topic: "numbers", question: "Angka 20 dalam bahasa Prancis?", options: ["dix", "vingt", "douze"], answer: 1, explanation: "Vingt berarti dua puluh." },
  { topic: "numbers", question: "\"Sept\" artinya?", options: ["Lima", "Enam", "Tujuh"], answer: 2, explanation: "Sept adalah angka tujuh." },
  { topic: "numbers", question: "\"Il est trois heures\" artinya?", options: ["Sekarang pukul tiga", "Tiga hari", "Tiga tahun"], answer: 0, explanation: "Kalimat tersebut menyatakan pukul tiga." },
  { topic: "numbers", question: "Angka 12 dalam bahasa Prancis?", options: ["onzi", "douze", "treize"], answer: 1, explanation: "Douze berarti dua belas." },
  { topic: "family", question: "\"La mère\" berarti?", options: ["Ibu", "Ayah", "Bibi"], answer: 0, explanation: "La mère berarti ibu." },
  { topic: "family", question: "\"Le frère\" berarti?", options: ["Saudara laki-laki", "Saudara perempuan", "Anak laki-laki"], answer: 0, explanation: "Le frère berarti saudara laki-laki." },
  { topic: "family", question: "\"Les parents\" berarti?", options: ["Anak-anak", "Orang tua", "Kakek-nenek"], answer: 1, explanation: "Les parents berarti orang tua." },
  { topic: "family", question: "\"La sœur\" berarti?", options: ["Ibu", "Saudara perempuan", "Sepupu"], answer: 1, explanation: "La sœur berarti saudara perempuan." },
  { topic: "everyday", question: "\"Combien ça coûte ?\" artinya?", options: ["Di mana toilet?", "Berapa harganya?", "Jam berapa?"], answer: 1, explanation: "Combien ça coûte berarti berapa harganya." },
  { topic: "everyday", question: "Ungkapan untuk memesan dengan sopan?", options: ["Je suis", "Je voudrais", "Je connais"], answer: 1, explanation: "Je voudrais digunakan untuk meminta atau memesan." },
  { topic: "everyday", question: "\"À gauche\" artinya?", options: ["Ke kanan", "Ke kiri", "Lurus"], answer: 1, explanation: "À gauche berarti ke kiri." },
  { topic: "everyday", question: "\"L'addition\" di kafe berarti?", options: ["Menu", "Tagihan", "Kursi"], answer: 1, explanation: "L'addition adalah tagihan." },
  { topic: "passe-compose", question: "Je ... mangé une pomme.", options: ["ai", "suis", "vais"], answer: 0, explanation: "Untuk manger, passé composé memakai avoir: j'ai mangé." },
  { topic: "passe-compose", question: "Elle ... arrivée à Paris.", options: ["a", "est", "avait"], answer: 1, explanation: "Arriver menggunakan être dalam passé composé." },
  { topic: "passe-compose", question: "Bentuk passé composé yang benar: nous (parler)?", options: ["nous avons parlé", "nous sommes parlé", "nous parlons"], answer: 0, explanation: "Kata kerja biasa berakhiran -er memakai avoir + participé passé: parlé." },
  { topic: "passe-compose", question: "Il est allé: kata kerja aller memakai?", options: ["avoir", "être", "faire"], answer: 1, explanation: "Aller adalah salah satu kata kerja yang memakai être." },
  { topic: "passe-compose", question: "Participe passé dari finir adalah?", options: ["finé", "fini", "finit"], answer: 1, explanation: "Finir -> fini pada participe passé." },
  { topic: "adjectives", question: "Bentuk feminin dari \"petit\"?", options: ["petite", "petites", "petiti"], answer: 0, explanation: "Petit menjadi petite untuk bentuk feminin tunggal." },
  { topic: "adjectives", question: "Bentuk jamak maskulin dari \"grand\"?", options: ["grande", "grands", "grand"], answer: 1, explanation: "Grand menjadi grands untuk maskulin jamak." },
  { topic: "adjectives", question: "Arti \"une jolie maison\"?", options: ["Rumah besar", "Rumah kecil", "Rumah cantik"], answer: 2, explanation: "Jolie berarti cantik atau bagus untuk benda feminin." },
  { topic: "adjectives", question: "Posisi umum untuk beau, petit, dan grand?", options: ["Sesudah kata benda", "Sebelum kata benda", "Tidak beraturan"], answer: 1, explanation: "Beau, petit, dan grand sering ditempatkan sebelum kata benda." },
  { topic: "pronouns", question: "Bentuk jamak maskulin dari \"il\"?", options: ["elles", "ils", "nous"], answer: 1, explanation: "Ils dipakai untuk mereka maskulin atau campuran." },
  { topic: "pronouns", question: "Kata ganti \"on\" dalam percakapan sehari-hari dapat berarti?", options: ["Kita", "Hanya dia", "Tidak ada"], answer: 0, explanation: "On sering berarti kita dalam bahasa Prancis sehari-hari." },
  { topic: "pronouns", question: "Bentuk \"saya\" dalam bahasa Prancis?", options: ["je", "tu", "nous"], answer: 0, explanation: "Je berarti saya atau aku." },
  { topic: "present", question: "Nous ... (habiter) à Lyon.", options: ["habite", "habitons", "habitent"], answer: 1, explanation: "Untuk habiter, nous mengambil akhiran -ons." },
  { topic: "present", question: "Elles ... (aimer) la musique.", options: ["aime", "aimes", "aiment"], answer: 2, explanation: "Untuk elles, kata kerja aimer memakai -ent." },
  { topic: "present", question: "Tu ... français?", options: ["parles", "parle", "parlez"], answer: 0, explanation: "Tu parles français berarti kamu berbicara bahasa Prancis." },
  { topic: "present", question: "Vous ... le livre?", options: ["lis", "lit", "lisez"], answer: 2, explanation: "Vous lisez memakai akhiran -ez." },
  { topic: "irregular", question: "Konjugasi je untuk aller?", options: ["vais", "va", "alle"], answer: 0, explanation: "Je vais adalah bentuk présent dari aller." },
  { topic: "irregular", question: "Nous ... au marché.", options: ["allons", "allez", "vont"], answer: 0, explanation: "Nous allons berarti kami pergi." },
  { topic: "irregular", question: "Konjugasi ils untuk faire?", options: ["fait", "font", "fais"], answer: 1, explanation: "Ils font adalah bentuk présent dari faire." },
  { topic: "irregular", question: "Je ... (datang) à huit heures.", options: ["viens", "vient", "venons"], answer: 0, explanation: "Je viens adalah bentuk venir untuk je." },
  { topic: "negation", question: "Je ne regarde ... télévision.", options: ["pas", "jamais", "plus"], answer: 0, explanation: "Je ne regarde pas la télévision adalah bentuk negatif dasar." },
  { topic: "negation", question: "Elle ne mange ... viande.", options: ["jamais", "plus", "pas"], answer: 2, explanation: "Pas melengkapi ne untuk negasi biasa." },
  { topic: "negation", question: "Ils ne viennent ... dimanche.", options: ["pas", "trop", "très"], answer: 0, explanation: "Ne ... pas digunakan untuk mengatakan tidak datang." },
  { topic: "questions", question: "\"Où\" digunakan untuk menanyakan?", options: ["Mengapa", "Di mana", "Siapa"], answer: 1, explanation: "Où berarti di mana atau ke mana." },
  { topic: "questions", question: "\"Quand\" digunakan untuk menanyakan?", options: ["Kapan", "Berapa", "Bagaimana"], answer: 0, explanation: "Quand berarti kapan." },
  { topic: "questions", question: "\"Pourquoi\" berarti?", options: ["Kapan", "Mengapa", "Siapa"], answer: 1, explanation: "Pourquoi berarti mengapa atau kenapa." },
  { topic: "questions", question: "\"Combien\" digunakan untuk menanyakan?", options: ["Jumlah atau harga", "Lokasi", "Waktu"], answer: 0, explanation: "Combien berarti berapa banyak atau berapa harga." },
  { topic: "numbers", question: "Lima puluh dalam bahasa Prancis?", options: ["quarante", "cinquante", "soixante"], answer: 1, explanation: "Cinquante berarti lima puluh." },
  { topic: "numbers", question: "\"Seize\" berarti?", options: ["Enam", "Enam belas", "Enam puluh"], answer: 1, explanation: "Seize adalah angka 16." },
  { topic: "numbers", question: "Setengah jam disebut?", options: ["une demi-heure", "une heure", "un quart"], answer: 0, explanation: "Une demi-heure berarti setengah jam." },
  { topic: "family", question: "\"Les grands-parents\" berarti?", options: ["Ayah dan ibu", "Kakek dan nenek", "Paman dan bibi"], answer: 1, explanation: "Les grands-parents berarti kakek dan nenek." },
  { topic: "family", question: "\"La fille\" bisa berarti?", options: ["Anak perempuan", "Anak laki-laki", "Saudara laki-laki"], answer: 0, explanation: "La fille berarti anak perempuan atau gadis." },
  { topic: "family", question: "\"Mon mari\" berarti?", options: ["Suami saya", "Anak saya", "Ayah saya"], answer: 0, explanation: "Mon mari berarti suami saya." },
  { topic: "food", question: "Artikel partititif untuk du lait?", options: ["du", "de la", "des"], answer: 0, explanation: "Lait maskulin memakai du lait." },
  { topic: "food", question: "Saya makan roti: \"Je mange ... pain\".", options: ["du", "de la", "une"], answer: 0, explanation: "Pain adalah maskulin dan memakai du." },
  { topic: "food", question: "Arti \"une pomme\"?", options: ["Satu apel", "Satu buah pir", "Satu jeruk"], answer: 0, explanation: "Une pomme berarti sebuah apel." },
  { topic: "food", question: "Ungkapan untuk meminta menu?", options: ["Le menu, s'il vous plaît", "La gare, s'il vous plaît", "Je suis perdu"], answer: 0, explanation: "Le menu, s'il vous plaît adalah permintaan sopan." },
  { topic: "food", question: "Arti \"une bouteille d'eau\"?", options: ["Segelas air", "Sebotol air", "Sepiring air"], answer: 1, explanation: "Une bouteille d'eau berarti sebotol air." },
  { topic: "travel", question: "Kata untuk stasiun kereta?", options: ["la gare", "la maison", "l'école"], answer: 0, explanation: "La gare berarti stasiun." },
  { topic: "travel", question: "\"Un billet\" berarti?", options: ["Koper", "Tiket", "Peta"], answer: 1, explanation: "Un billet berarti tiket." },
  { topic: "travel", question: "Untuk menanyakan peta kota?", options: ["Une carte de la ville", "Une chambre", "Une clé"], answer: 0, explanation: "Une carte de la ville berarti peta kota." },
  { topic: "travel", question: "\"En bus\" berarti?", options: ["Dengan bus", "Dengan sepeda", "Dengan kereta"], answer: 0, explanation: "En bus berarti dengan bus." },
  { topic: "travel", question: "Permintaan kamar hotel yang sopan?", options: ["Une chambre, s'il vous plaît", "Un pain, s'il vous plaît", "Une addition"], answer: 0, explanation: "Une chambre berarti kamar." },
  { topic: "everyday", question: "Arti \"Bonjour\"?", options: ["Selamat pagi atau siang", "Selamat malam", "Sampai jumpa"], answer: 0, explanation: "Bonjour digunakan sebagai salam siang atau pagi." },
  { topic: "everyday", question: "Arti \"Au revoir\"?", options: ["Halo", "Sampai jumpa", "Terima kasih"], answer: 1, explanation: "Au revoir berarti sampai jumpa." },
  { topic: "everyday", question: "Jawaban sopan untuk merci?", options: ["De rien", "Bonjour", "Excusez-moi"], answer: 0, explanation: "De rien berarti sama-sama." },
  { topic: "everyday", question: "\"Je voudrais acheter\" berarti?", options: ["Saya ingin membeli", "Saya ingin pergi", "Saya sudah membeli"], answer: 0, explanation: "Je voudrais acheter berarti saya ingin membeli." },
  { topic: "passe-compose", question: "Je suis allé: bentuk kata kerja?", options: ["aller", "avoir", "être"], answer: 0, explanation: "Je suis allé menggunakan kata kerja aller." },
  { topic: "passe-compose", question: "Bentuk negatif passé composé yang benar?", options: ["Je n'ai pas mangé", "Je pas ai mangé", "Je ne mangé pas"], answer: 0, explanation: "Negasi mengapit kata kerja bantu: je n'ai pas mangé." },
  { topic: "passe-compose", question: "Tu ... pris le bus?", options: ["as", "es", "vas"], answer: 0, explanation: "Prendre memakai avoir: tu as pris." },
  { topic: "passe-compose", question: "Nous sommes arrivés: kata bantu?", options: ["avoir", "être", "faire"], answer: 1, explanation: "Arriver memakai être dan bentuk jamak menerima akhiran -s." },
  { topic: "futur-proche", question: "Rumus futur proche?", options: ["aller + infinitif", "être + infinitif", "avoir + participe"], answer: 0, explanation: "Futur proche memakai konjugasi aller sebelum infinitif." },
  { topic: "futur-proche", question: "Je ... partir demain.", options: ["vais", "suis", "ai"], answer: 0, explanation: "Je vais partir berarti saya akan berangkat." },
  { topic: "futur-proche", question: "Bentuk negatif yang benar?", options: ["Je ne vais pas manger", "Je vais ne pas manger", "Je pas vais manger"], answer: 0, explanation: "Negasi mengapit konjugasi aller: ne vais pas." },
  { topic: "futur-proche", question: "Nous allons ... à Paris.", options: ["aller", "partir", "parti"], answer: 1, explanation: "Infinitif di belakang aller tidak berubah: aller partir." },
  { topic: "futur-proche", question: "Arti \"Tu vas étudier\"?", options: ["Kamu sudah belajar", "Kamu akan belajar", "Kamu sedang belajar"], answer: 1, explanation: "Vas + infinitif membentuk rencana atau aksi dekat." },
  { topic: "futur-proche", question: "Futur proche dari \"nous / arriver\"?", options: ["nous avons arrivé", "nous allons arriver", "nous sommes arriver"], answer: 1, explanation: "Nous allons arriver adalah struktur yang benar." },
  { topic: "cod", question: "COD menjawab pertanyaan?", options: ["quoi atau qui", "où atau quand", "à qui"], answer: 0, explanation: "COD adalah objek langsung: quoi? atau qui?" },
  { topic: "cod", question: "Pronoun COD untuk \"la pomme\"?", options: ["la", "lui", "leur"], answer: 0, explanation: "La pomme berjenis feminin tunggal sehingga memakai la." },
  { topic: "cod", question: "Ubah: je regarde les enfants.", options: ["Je les regarde", "Je leur regarde", "Je lui regarde"], answer: 0, explanation: "Les enfants adalah objek langsung jamak, sehingga memakai les." },
  { topic: "cod", question: "Posisi le dalam présent?", options: ["Sebelum kata kerja", "Sesudah kata kerja", "Di akhir frasa"], answer: 0, explanation: "Le, la, les diletakkan sebelum kata kerja." },
  { topic: "cod", question: "Je ... connais, Madame.", options: ["vous", "tu", "leur"], answer: 0, explanation: "Vous adalah pronoun COD untuk Anda." },
  { topic: "cod", question: "J'ai acheté cette robe. Ubah COD?", options: ["Je l'ai achetée", "Je lui ai acheté", "Je les ai acheté"], answer: 0, explanation: "Cette robe menjadi l' dan participe passé mendapat e akibat kesesuaian." },
  { topic: "coi", question: "COI menjawab pertanyaan?", options: ["à qui atau à quoi", "quoi atau qui", "quand atau où"], answer: 0, explanation: "COI adalah objek tidak langsung yang berhubungan dengan à." },
  { topic: "coi", question: "Pronoun untuk \"à Pierre\"?", options: ["lui", "le", "les"], answer: 0, explanation: "À Pierre menjadi lui sebagai COI." },
  { topic: "coi", question: "Ubah: Je téléphone à mes parents.", options: ["Je leur téléphone", "Je les téléphone", "Je lui téléphone"], answer: 0, explanation: "Mes parents adalah jamak dan menjadi leur." },
  { topic: "coi", question: "Ubah: Je parle à Marie.", options: ["Je la parle", "Je lui parle", "Je les parle"], answer: 1, explanation: "Parler à Marie memakai COI lui." },
  { topic: "coi", question: "Futur proche yang benar untuk \"dire à Paul\"?", options: ["Je vais lui dire", "Je vais le dire", "Je lui vais dire"], answer: 0, explanation: "Pronoun COI ditempatkan sebelum infinitif." },
  { topic: "coi", question: "Voir Pierre adalah COD. Bentuk pronoun?", options: ["Je le vois", "Je lui vois", "Je leur vois"], answer: 0, explanation: "Voir ditransitif langsung, sehingga Pierre menjadi le." },
  { topic: "imparfait", question: "Akhiran imparfait untuk nous?", options: ["-ons", "-ions", "-aient"], answer: 1, explanation: "Nous pada imparfait memakai akhiran -ions." },
  { topic: "imparfait", question: "Bentuk je untuk être?", options: ["j'étais", "j'ai été", "je suis"], answer: 0, explanation: "Être memiliki bentuk dasar éta- pada imparfait." },
  { topic: "imparfait", question: "Fungsi imparfait?", options: ["Deskripsi atau kebiasaan lampau", "Perintah", "Rencana masa depan"], answer: 0, explanation: "Imparfait digunakan untuk latar belakang, keadaan, dan kebiasaan lampau." },
  { topic: "imparfait", question: "Nous (habiter) quand nous étions jeunes.", options: ["habitions", "habitons", "habiterons"], answer: 0, explanation: "Nous habitions adalah bentuk imparfait." },
  { topic: "imparfait", question: "Il pleuvait pendant que je lisais. Dua kata ini menunjukan?", options: ["Latar lampau", "Masa depan", "Negasi"], answer: 0, explanation: "Pleuvait dan lisais menggambarkan tindakan berlangsung di masa lampau." },
  { topic: "futur-simple", question: "Bentuk je untuk parler dalam futur simple?", options: ["je parlerai", "je parle", "je parlais"], answer: 0, explanation: "Je parlerai memakai akar infinitif parler + akhir -ai." },
  { topic: "futur-simple", question: "Arti \"Nous finirons demain\"?", options: ["Kami selesai kemarin", "Kami akan selesai besok", "Kami sedang selesai"], answer: 1, explanation: "Finirons adalah nous dari futur simple." },
  { topic: "futur-simple", question: "Akar être dalam futur simple?", options: ["ser-", "ét-", "suis-"], answer: 0, explanation: "Être menjadi ser- pada futur simple." },
  { topic: "conditionnel", question: "Permintaan sopan yang tepat?", options: ["Je voudrais", "Je veux", "Je vais"], answer: 0, explanation: "Je voudrais terasa lebih sopan daripada je veux." },
  { topic: "conditionnel", question: "Kalimat bersyarat yang benar?", options: ["Si j'avais le temps, je voyagerais", "Si j'ai le temps, je voyagerais", "Si j'aurai le temps, je voyage"], answer: 0, explanation: "Si + imparfait, hasil + conditionnel présent." },
  { topic: "relatifs", question: "Pronom untuk subjek?", options: ["qui", "que", "dont"], answer: 0, explanation: "Qui menghubungkan klausa dengan kata yang menjadi subjek." },
  { topic: "relatifs", question: "Pronom untuk objek langsung?", options: ["qui", "que", "où"], answer: 1, explanation: "Que menggantikan objek langsung." },
  { topic: "relatifs", question: "La ville ... j'habite?", options: ["où", "dont", "qui"], answer: 0, explanation: "Où menggantikan tempat." },
  { topic: "y-en", question: "Je vais à Paris →", options: ["J'y vais", "J'en vais", "Je vais y"], answer: 0, explanation: "Y menggantikan à + tempat." },
  { topic: "y-en", question: "Tu veux du café ?", options: ["J'en veux", "J'y veux", "Je le veux"], answer: 0, explanation: "En menggantikan du + kuantitas." },
  { topic: "comparaison", question: "Lebih besar daripada?", options: ["plus grand que", "moins grand que", "aussi grand"], answer: 0, explanation: "Plus + adjektiva + que menyatakan perbandingan lebih." },
  { topic: "comparaison", question: "Paling cepat?", options: ["le plus rapide", "plus rapide que", "aussi rapide"], answer: 0, explanation: "Le plus rapide adalah bentuk superlatif." },
  { topic: "negation", type: "fill", question: "Lengkapi kalimat negatif: Je ___ comprends ___.", answer: "ne...pas", explanation: "Je ne comprends pas memakai pola ne + kata kerja + pas." },
  { topic: "present", type: "fill", question: "Lengkapi: Nous ___ (aller) au marché.", answer: "allons", explanation: "Aller berkonjugasi nous allons pada présent." },
  { topic: "passe-compose", type: "fill", question: "Lengkapi: Elle ___ arrivée à neuf heures.", answer: "est", explanation: "Arriver memakai être sebagai kata kerja bantu." },
  { topic: "cod", type: "fill", question: "Ganti COD: Je regarde la voiture → Je ___ regarde.", answer: "la", explanation: "La voiture menjadi la sebagai pronom COD." },
  { topic: "coi", type: "fill", question: "Ganti COI: Je parle à Sophie → Je ___ parle.", answer: "lui", explanation: "À Sophie menjadi lui sebagai pronom COI." },
  { topic: "futur-proche", type: "fill", question: "Lengkapi: Ils ___ partir bientôt.", answer: "vont", explanation: "Ils vont adalah bentuk aller untuk ils." },
  { topic: "conditionnel", type: "fill", question: "Permintaan: ___ vous m'aider, s'il vous plaît?", answer: "Pourriez", explanation: "Pourriez-vous adalah bentuk sopan untuk bertanya kepada seseorang." },
  { topic: "relatifs", type: "fill", question: "Lengkapi: C'est la femme ___ habite ici.", answer: "qui", explanation: "Qui dipakai karena femme menjadi subjek kata kerja habite." },
  { topic: "y-en", type: "fill", question: "Lengkapi: Tu veux du thé ? Oui, j'___ veux.", answer: "en", explanation: "En menggantikan du thé atau kuantitas tertentu." },
  { topic: "comparaison", type: "fill", question: "Lengkapi: Cette rue est ___ calme ___ celle-ci.", answer: "plus...que", explanation: "Plus + adjektiva + que digunakan untuk perbandingan lebih." },
  { topic: "everyday", type: "associate", question: "Pasangkan ungkapan Prancis dengan artinya.", pairs: [{ left: "Bonjour", right: "Selamat pagi/siang" }, { left: "Merci", right: "Terima kasih" }, { left: "Au revoir", right: "Sampai jumpa" }, { left: "S'il vous plaît", right: "Tolong" }], answer: ["Selamat pagi/siang", "Terima kasih", "Sampai jumpa", "Tolong"], explanation: "Ucapan ini adalah dasar percakapan sopan dalam situasi sehari-hari." },
  { topic: "family", type: "associate", question: "Pasangkan anggota keluarga.", pairs: [{ left: "le père", right: "ayah" }, { left: "la mère", right: "ibu" }, { left: "le frère", right: "saudara laki-laki" }, { left: "la sœur", right: "saudara perempuan" }], answer: ["ayah", "ibu", "saudara laki-laki", "saudara perempuan"], explanation: "Penguasaan keluarga dasar membantu memperkenalkan orang terdekat." },
  { topic: "articles", type: "associate", question: "Pasangkan kata benda dengan artikel yang tepat.", pairs: [{ left: "livre", right: "le" }, { left: "maison", right: "la" }, { left: "livres", right: "les" }, { left: "ami", right: "un" }], answer: ["le", "la", "les", "un"], explanation: "Artikel harus cocok dengan gender dan jumlah kata benda." },
  { topic: "everyday", type: "sequence", question: "Susun menjadi kalimat yang benar.", options: ["vais", "Je", "au", "marché"], answer: ["Je", "vais", "au", "marché"], explanation: "Urutan dasar adalah subjek + kata kerja + tempat." },
  { topic: "present", type: "sequence", question: "Susun menjadi kalimat yang benar.", options: ["français", "parle", "Je"], answer: ["Je", "parle", "français"], explanation: "Je parle français adalah urutan subjek + kata kerja + bahasa." },
  { topic: "passe-compose", type: "sequence", question: "Susun kalimat lampau yang benar.", options: ["mangé", "J'", "ai", "une pomme"], answer: ["J'", "ai", "mangé", "une pomme"], explanation: "Passé composé memakai avoir lalu participe passé: J'ai mangé une pomme." },
  { topic: "conditionnel", type: "sequence", question: "Susun permintaan sopan.", options: ["s'il", "voudrais", "Je", "vous", "plaît", "un", "café"], answer: ["Je", "voudrais", "un", "café", "s'il", "vous", "plaît"], explanation: "Je voudrais + benda + s'il vous plaît adalah permintaan sopan." },
  { topic: "numbers", type: "fill", question: "Lengkapi jam: Il est ___ heures.", answer: "trois", explanation: "Untuk menyatakan pukul tiga: Il est trois heures." },
  { topic: "travel", type: "fill", question: "Lengkapi arah: Continuez ___ droite.", answer: "à", explanation: "À droite berarti ke kanan." },
  { topic: "food", type: "fill", question: "Lengkapi: Je voudrais ___ baguette, s'il vous plaît.", answer: "une", explanation: "Une baguette memakai artikel tak tentu feminin." },
  { topic: "imparfait", type: "fill", question: "Lengkapi kebiasaan lampau: Quand j'étais enfant, je ___ (jouer) au jardin.", answer: "jouais", explanation: "Jouer → nous jouons → akar jou + akhiran imparfait je jouais." },
  { topic: "cod", type: "fill", question: "Kalimat sulit: Je vois Sophie et Marie, je ___ vois.", answer: "les", explanation: "Sophie et Marie adalah objek langsung jamak feminin, memakai les." },
  { topic: "coi", type: "fill", question: "Kalimat sulit: J'ai écrit à mes parents, je ___ ai écrit.", answer: "leur", explanation: "Mes parents adalah COI jamak, sehingga memakai leur." },
];

const difficultyLevels: NonNullable<QuizQuestion["difficulty"]>[] = ["easy", "medium", "hard"];

function getComplexity(question: QuizQuestion) {
  const typeWeight = {
    choice: 0,
    fill: 1,
    associate: 2,
    sequence: 2,
  }[question.type ?? "choice"];
  const optionLength = question.options?.join(" ").length ?? 0;
  const pairLength = question.pairs?.reduce((total, pair) => total + pair.left.length + pair.right.length, 0) ?? 0;
  return typeWeight + question.question.length / 80 + question.explanation.length / 160
    + (optionLength + pairLength) / 240;
}

function assignTopicDifficulties(questions: QuizQuestion[]): QuizQuestion[] {
  const byTopic = new Map<string, number[]>();
  questions.forEach((question, index) => {
    const indexes = byTopic.get(question.topic) ?? [];
    indexes.push(index);
    byTopic.set(question.topic, indexes);
  });

  const assigned = [...questions];
  for (const indexes of byTopic.values()) {
    const ordered = [...indexes].sort((left, right) =>
      getComplexity(questions[left]) - getComplexity(questions[right]) || left - right,
    );
    ordered.forEach((questionIndex, position) => {
      const levelIndex = Math.min(
        difficultyLevels.length - 1,
        Math.floor(position * difficultyLevels.length / ordered.length),
      );
      assigned[questionIndex] = {
        ...questions[questionIndex],
        difficulty: difficultyLevels[levelIndex],
      };
    });
  }
  return assigned;
}

export const customQuestions = assignTopicDifficulties(questionBank);
