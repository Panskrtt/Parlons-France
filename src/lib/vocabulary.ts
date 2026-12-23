export type DrillWord = {
  fr: string;
  id: string;
  category: "Sapaan" | "Angka" | "Keluarga" | "Makan" | "Perjalanan" | "Rumah" | "Kata kerja" | "Sifat" | "Waktu" | "Sekolah & kerja" | "Umum" | "Vie courante" | "Ungkapan";
};

const rows: [DrillWord["category"], string[], string[]][] = [
  ["Sapaan", [
    "bonjour","bonsoir","salut","bonne nuit","au revoir","à bientôt","à demain","à plus","ciao","merci","merci beaucoup","de rien","s'il vous plaît","excusez-moi","désolé","désolée","comment allez-vous","comment ça va","ça va bien","très bien",
    "comme ci comme ça","pas mal","et toi","enchanté","enchantée","bienvenue","félicitations","bonne chance","joyeux anniversaire","bon appétit","bonne journée","bon voyage","pardon","je suis désolé","félicitations","bravo","bien sûr","bienvenu","heureux","sympa"
  ], [
    "selamat pagi/siang","selamat sore/malam","hai","selamat malam","sampai jumpa","sampai nanti","sampai besok","sampai nanti","selamat tinggal","terima kasih","terima kasih banyak","sama-sama","tolong/silakan","permisi","maaf","maaf (perempuan)","apa kabar Anda","apa kabar","baik-baik saja","sangat baik",
    "begitu-begitu","tidak buruk","dan kamu","senang berkenalan","senang berkenalan (perempuan)","selamat datang","selamat","semoga beruntung","selamat ulang tahun","selamat makan","semoga harimu menyenangkan","semoga perjalananmu menyenangkan","maaf","saya minta maaf","selamat","hebat","tentu saja","disambut","bahagia","ramah"
  ]],
  ["Angka", [
    "zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize","dix-sept","dix-huit","dix-neuf","vingt","vingt-et-un","trente","quarante","cinquante","soixante","soixante-dix","quatre-vingts","quatre-vingt-dix","cent",
    "premier","deuxième","troisième","dernier","beaucoup","peu","plus","moins","combien","tout","tous","chaque","aucun","plusieurs","un peu","une fois","deux fois","moins de","plus de","autant"
  ], [
    "nol","satu","dua","tiga","empat","lima","enam","tujuh","delapan","sembilan","sepuluh","sebelas","dua belas","tiga belas","empat belas","lima belas","enam belas","tujuh belas","delapan belas","sembilan belas","dua puluh","dua puluh satu","tiga puluh","empat puluh","lima puluh","enam puluh","tujuh puluh","delapan puluh","sembilan puluh","seratus",
    "pertama","kedua","ketiga","terakhir","banyak","sedikit","lebih","kurang","berapa","semua","semua (maskulin)","setiap","tidak ada","beberapa","sedikit","sekali","dua kali","kurang dari","lebih dari","sebanyak"
  ]],
  ["Keluarga", [
    "la famille","le père","la mère","le frère","la sœur","le fils","la fille","les parents","le mari","la femme","le grand-père","la grand-mère","les grands-parents","l'oncle","la tante","le cousin","la cousine","le neveu","la nièce","le bébé",
    "l'enfant","les enfants","le petit-fils","la petite-fille","le beau-père","la belle-mère","le beau-frère","la belle-sœur","le marié","la mariée","la famille proche","seul","ensemble","jeune","ancien","l'aîné","la cadette","habiter avec","mon conjoint","ma conjointe"
  ], [
    "keluarga","ayah","ibu","saudara laki-laki","saudara perempuan","anak laki-laki","anak perempuan","orang tua","suami","istri","kakek","nenek","kakek nenek","paman","bibi","sepupu laki-laki","sepupu perempuan","keponakan laki-laki","keponakan perempuan","bayi",
    "anak","anak-anak","cucu laki-laki","cucu perempuan","ayah mertua","ibu mertua","saudara ipar laki-laki","saudara ipar perempuan","pengantin pria","pengantin wanita","keluarga dekat","sendiri","bersama","muda","tua/dahulu","anak sulung","anak termuda","tinggal bersama","pasangan saya","pasangan saya (perempuan)"
  ]],
  ["Makan", [
    "le pain","la baguette","le croissant","le beurre","le fromage","le lait","l'œuf","la viande","le poulet","le poisson","le riz","les pâtes","la soupe","la salade","la pomme","la poire","la banane","l'orange","les légumes","les fruits",
    "la pomme de terre","la tomate","la carotte","l'oignon","le chocolat","le sucre","le sel","le café","le thé","l'eau","le jus","le vin","la bière","le petit-déjeuner","le déjeuner","le dîner","manger","boire","avoir faim","avoir soif"
  ], [
    "roti","roti baguette","croissant","mentega","keju","susu","telur","daging","ayam","ikan","nasi","pasta","sup","salad","apel","pir","pisang","jeruk","sayur","buah",
    "kentang","tomat","wortel","bawang","cokelat","gula","garam","kopi","teh","air","jus","anggur","bir","sarapan","makan siang","makan malam","makan","minum","lapar","haus"
  ]],
  ["Perjalanan", [
    "la gare","le train","la voiture","le bus","le métro","l'avion","le taxi","l'aéroport","la station","le quai","le billet","le départ","l'arrivée","la destination","la valise","les bagages","la route","la rue","la place","l'hôtel",
    "la chambre","la clé","la réservation","le passeport","à gauche","à droite","tout droit","près","loin","ici","là","chercher","trouver","voyager","partir","arriver","monter","descendre","tourner","continuer"
  ], [
    "stasiun kereta","kereta","mobil","bus","metro","pesawat","taksi","bandara","stasiun","peron","tiket","keberangkatan","kedatangan","tujuan","koper","bagasi","jalan raya","jalan","alun-alun","hotel",
    "kamar","kunci","reservasi","paspor","ke kiri","ke kanan","lurus","dekat","jauh","di sini","di sana","mencari","menemukan","bepergian","berangkat","tiba","naik","turun","belok","melanjutkan"
  ]],
  ["Rumah", [
    "la maison","l'appartement","la chambre","le salon","la cuisine","la salle de bains","les toilettes","la porte","la fenêtre","le mur","le sol","le plafond","la table","la chaise","le lit","l'armoire","le canapé","la lampe","le miroir","la cuisine",
    "vivre","habiter","demeurer","dormir","se lever","se coucher","rentrer","sortir","ouvrir","fermer","allumer","éteindre","nettoyer","ranger","cuisiner","préparer","manger","boire","le jardin","l'adresse"
  ], [
    "rumah","apartemen","kamar","ruang tamu","dapur","kamar mandi","toilet","pintu","jendela","dinding","lantai","langit-langit","meja","kursi","tempat tidur","lemari pakaian","sofa","lampu","cermin","memasak",
    "hidup","tinggal","berdiam","tidur","bangun","tidur (ke tempat tidur)","pulang","keluar","membuka","menutup","menyalakan","mematikan","membersihkan","merapikan","memasak","menyiapkan","makan","minum","taman","alamat"
  ]],
  ["Kata kerja", [
    "être","avoir","faire","aller","venir","prendre","mettre","dire","voir","savoir","vouloir","pouvoir","devoir","parler","écouter","lire","écrire","chercher","trouver","attendre",
    "aimer","détester","préférer","penser","croire","comprendre","apprendre","enseigner","travailler","étudier","demander","répondre","donner","recevoir","acheter","payer","manger","boire","ouvrir","fermer"
  ], [
    "menjadi","memiliki","melakukan/membuat","pergi","datang","mengambil","menaruh","berkata","melihat","tahu","ingin","bisa","harus","berbicara","mendengarkan","membaca","menulis","mencari","menemukan","menunggu",
    "suka","benci","lebih suka","berpikir","percaya","mengerti","belajar","mengajar","bekerja","belajar","bertanya","menjawab","memberi","menerima","membeli","membayar","makan","minum","membuka","menutup"
  ]],
  ["Sifat", [
    "grand","petit","long","court","beau","belle","joli","nouveau","nouvelle","vieux","vieille","jeune","bon","bonne","mauvais","mauvaise","gentil","gentille","content","contente",
    "heureux","heureuse","triste","fatigué","fatiguée","prêt","prête","fort","faible","chaud","froid","facile","difficile","important","intéressant","ennuyeux","rapide","lent","propre","sale"
  ], [
    "besar/tinggi","kecil","panjang","pendek","cantik tampan","cantik","cantik","baru","baru (perempuan)","tua","tua (perempuan)","muda","bagus","bagus (perempuan)","buruk","buruk (perempuan)","baik hati","baik hati (perempuan)","senang","senang (perempuan)",
    "bahagia","bahagia (perempuan)","sedih","lelah","lelah (perempuan)","siap","siap (perempuan)","kuat","lemah","panas","dingin","mudah","sulit","penting","menarik","membosankan","cepat","lambat","bersih","kotor"
  ]],
  ["Waktu", [
    "aujourd'hui","hier","demain","ce matin","cet après-midi","ce soir","la semaine","le mois","l'année","le jour","la nuit","la matinée","l'après-midi","le soir","le lundi","le mardi","le mercredi","le jeudi","le vendredi","le samedi",
    "le dimanche","l'heure","la minute","la seconde","maintenant","bientôt","toujours","souvent","quelquefois","jamais","parfois","avant","après","pendant","tôt","tard","le printemps","l'été","l'automne","l'hiver"
  ], [
    "hari ini","kemarin","besok","pagi ini","sore ini","malam ini","minggu","bulan","tahun","hari","malam","pagi","siang","sore","hari Senin","hari Selasa","hari Rabu","hari Kamis","hari Jumat","hari Sabtu",
    "hari Minggu","jam","menit","detik","sekarang","segera","selalu","sering","kadang-kadang","tidak pernah","kadang","sebelum","sesudah","selama","pagi/cepat","terlambat","musim semi","musim panas","musim gugur","musim dingin"
  ]],
  ["Sekolah & kerja", [
    "l'école","le collège","le lycée","l'université","la classe","le professeur","l'élève","l'étudiant","l'étudiante","le cours",
    "le livre","le cahier","le stylo","le crayon","l'examen","le devoir","la réponse","la question","la note","apprendre",
    "enseigner","étudier","réviser","écouter","écrire","répondre","demander","réussir","échouer","travailler","le bureau","le travail","le métier","l'emploi","le salaire","le collègue","la réunion","l'entreprise","le directeur","la directrice"
  ], [
    "sekolah","Sekolah menengah pertama","Sekolah menengah atas","universitas","kelas","guru","murid","mahasiswa laki-laki","mahasiswa perempuan","mata pelajaran",
    "buku","buku tulis","pulpen","pensil","ujian","pekerjaan rumah","jawaban","pertanyaan","nilai","belajar",
    "mengajar","belajar","mengulang","mendengarkan","menulis","menjawab","bertanya","berhasil","gagal","bekerja","kantor","pekerjaan","profesi","pekerjaan","gaji","rekan kerja","rapat","perusahaan","direktur","direktris"
  ]],
  ["Umum", [
    "avec","sans","pour","contre","chez","dans","sur","sous","entre","vers","par","depuis","pendant","avant","après","comme","mais","ou","donc","alors",
    "parce que","pourquoi","qui","quoi","où","quand","comment","quel","quelle","quels","quelles","un autre","une autre","même","seul","ensemble","possible","important","différent","pareil",
    "vrai","faux","bon","mauvais","nouveau","ancien","premier","dernier","simple","facile","difficile","utile","inutile","proche","loin","vite","lentement","déjà","encore","jamais",
    "toujours","souvent","rarement","quelquefois","bientôt","maintenant","aujourd'hui","hier","demain","ensemble","ensemble","bien","mal","beaucoup","peu","assez","très","trop","plus","moins",
    "ici","là","dedans","dehors","en haut","en bas","tout","rien","quelque chose","quelqu'un","personne","chaque","aucun","plusieurs","quelques","nombreux","tellement","ainsi","donc","pourtant"
  ], [
    "dengan","tanpa","untuk","melawan","di rumah/pada","di dalam","di atas","di bawah","di antara","menuju","melalui","sejak","selama","sebelum","sesudah","seperti","tetapi","atau","jadi","jadi",
    "karena","mengapa","siapa","apa","di mana","kapan","bagaimana","yang mana","yang mana (perempuan)","yang mana (jamak)","yang mana (perempuan jamak)","lain laki-laki","lain perempuan","sama","sendirian","bersama","mungkin","penting","berbeda","serupa",
    "benar","salah","baik","buruk","baru","lama/dahulu","pertama","terakhir","sederhana","mudah","sulit","berguna","tidak berguna","dekat","jauh","cepat","pelan","sudah","lagi","tidak pernah",
    "selalu","sering","jarang","kadang-kadang","sebentar lagi","sekarang","hari ini","kemarin","besok","bersama","bersama","baik","buruk","banyak","sedikit","cukup","sangat","terlalu","lebih","kurang",
    "di sini","di sana","di dalam","di luar","di atas","di bawah","semua","tidak ada","sesuatu","seseorang","tidak seorang pun","setiap","tidak ada","beberapa","beberapa","banyak","begitu","begitu/dengan demikian","jadi","namun"
  ]],
  ["Vie courante", [
    "la santé","le médecin","le dentiste","la douleur","la maladie","le médicament","la pharmacie","se sentir","se réveiller","se laver",
    "se brosser les dents","se maquiller","s'habiller","se déshabiller","se raser","prendre une douche","avoir mal","le corps","la tête","le visage",
    "les yeux","les oreilles","le nez","la bouche","les dents","le bras","la main","le doigt","la jambe","le pied",
    "le dos","le cœur","l'estomac","s'en aller","aller bien","aller mal","malade","guérir","guérir","les urgences",
    "la météo","le soleil","la pluie","la neige","le vent","le ciel","nuageux","orageux","chaud","froid",
    "une fête","une célébration","un cadeau","une surprise","un anniversaire","la musique","une chanson","danser","chanter","écouter",
    "un film","une série","un livre","un journal","une photo","une application","l'internet","le téléphone","un message","envoyer",
    "recevoir","téléphoner","appeler","rappeler","répondre","connecter","déconnecter","chercher","trouver","partager",
    "acheter","payer","coûter","gratuit","cher","cher","une vente","une promotion","la taille","la couleur","essayer",
    "porter","changer","rendre","garder","perdre","retrouver","commander","réserver","livrer","le prix",
    "une police","un ticket","une amende","la sécurité","danger","interdit","autorisé","perdu","retrouvé","urgent",
    "la ville","le village","le paysage","la campagne","la forêt","la montagne","la mer","la plage","la rivière","l'île",
    "le parc","le jardin","l'église","le musée","la bibliothèque","le cinéma","le théâtre","le stade","le restaurant","le supermarché",
    "le quartier","le centre-ville","une rue","une avenue","un pont","une place","un carrefour","un feu","le trottoir","l'arrêt",
    "la direction","la carte","une adresse","un numéro","l'âge","l'identité","la nationalité","professionnel","personnel","correct"
  ], [
    "kesehatan","dokter","dokter gigi","sakit/nyeri","penyakit","obat","apotik","merasa","bangun","mencuci",
    "menggosok gigi","berdandan","berpakaian","menanggalkan pakaian","mencukur","mandi","sakit","tubuh","kepala","wajah",
    "mata","telinga","hidung","mulut","gigi","lengan","tangan","jari","kaki","kaki",
    "punggung","jantung","perut","pergi","baik-baik saja","tidak baik","sakit","sembuh","sembuh","unit gawat darurat",
    "cuaca","matahari","hujan","salju","angin","langit","berawan","badai","panas","dingin",
    "pesta","perayaan","hadiah","kejutan","ulang tahun","musik","lagu","menari","bernyanyi","mendengarkan",
    "film","serial","buku","surat kabar","foto","aplikasi","internet","telepon","pesan","mengirim",
    "menerima","menelpon","memanggil","menelpon kembali","menjawab","menghubungkan","memutuskan koneksi","mencari","menemukan","berbagi",
    "membeli","membayar","berharga","gratis","mahal","mahal","obral","promosi","ukuran","warna","mencoba",
    "memakai","mengganti","mengembalikan","menjaga","kehilangan","menemukan kembali","memesan","memesan tempat","mengirim","harga",
    "polisi","tiket","denda","keamanan","bahaya","dilarang","diizinkan","hilang","ditemukan","urgent",
    "kota","desa","pemandangan","pedesaan","hutan","gunung","laut","pantai","sungai","pulau",
    "taman","taman rumah","gereja","museum","perpustakaan","bioskop","teater","stadion","restoran","supermarket",
    "lingkungan","pusat kota","jalan","jalan raya","jembatan","alun-alun","persimpangan","lampu lalu lintas","trotoar","halte",
    "arah","peta","alamat","nomor","usia","identitas","kewarganegaraan","profesional","pribadi","benar"
  ]],
];

export const vocabulary500 = rows.flatMap(([category, french, indonesian]) =>
  french.map((fr, index) => ({ fr, id: indonesian[index] ?? "", category })),
);

const actions = [
  ["je parle avec", "Saya berbicara dengan"],
  ["je cherche", "Saya mencari"],
  ["je prends", "Saya mengambil"],
  ["je regarde", "Saya melihat"],
  ["j'écoute", "Saya mendengarkan"],
  ["je mange", "Saya makan"],
  ["je bois", "Saya minum"],
  ["je visite", "Saya mengunjungi"],
  ["je prépare", "Saya menyiapkan"],
  ["j'achète", "Saya membeli"],
  ["je paie", "Saya membayar"],
  ["je demande", "Saya bertanya tentang"],
  ["je réponds à", "Saya menjawab"],
  ["je comprends", "Saya memahami"],
  ["j'appelle", "Saya menelepon"],
  ["j'attends", "Saya menunggu"],
  ["j'ouvre", "Saya membuka"],
  ["je ferme", "Saya menutup"],
  ["je porte", "Saya memakai atau membawa"],
  ["je garde", "Saya menyimpan"],
  ["je trouve", "Saya menemukan"],
  ["je perds", "Saya kehilangan"],
  ["j'oublie", "Saya melupakan"],
  ["je peux utiliser", "Saya bisa menggunakan"],
  ["je veux", "Saya ingin"],
  ["j'aime", "Saya suka"],
  ["je déteste", "Saya tidak suka"],
  ["je travaille sur", "Saya mengerjakan"],
  ["je lis", "Saya membaca"],
  ["j'écris à propos de", "Saya menulis tentang"],
  ["je choisis", "Saya memilih"],
  ["je vérifie", "Saya memeriksa"],
  ["je range", "Saya merapikan"],
  ["je nettoie", "Saya membersihkan"],
  ["je change", "Saya mengganti"],
  ["j'utilise", "Saya menggunakan"],
  ["je découvre", "Saya menemukan"],
  ["je connais", "Saya mengenal"],
  ["je reconnais", "Saya mengenali"],
  ["je partage", "Saya membagikan"],
  ["je dessine", "Saya menggambar"],
  ["je photographie", "Saya memotret"],
  ["je filme", "Saya merekam"],
  ["je décris", "Saya mendeskripsikan"],
  ["je raconte", "Saya menceritakan"],
  ["j'explique", "Saya menjelaskan"],
  ["je recommande", "Saya merekomendasikan"],
  ["je réserve", "Saya memesan"],
  ["je commande", "Saya memesan"],
  ["je sélectionne", "Saya memilih"],
  ["je note", "Saya mencatat"],
  ["je corrige", "Saya mengoreksi"],
  ["je copie", "Saya menyalin"],
  ["je traduis", "Saya menerjemahkan"],
  ["je retrouve", "Saya menemukan kembali"],
  ["je déplace", "Saya memindahkan"],
  ["j'apporte", "Saya membawa"],
  ["j'emporte", "Saya membawa"],
  ["je transporte", "Saya mengangkut"],
  ["je répare", "Saya memperbaiki"],
  ["je termine", "Saya menyelesaikan"],
  ["j'évite", "Saya menghindari"],
  ["j'accepte", "Saya menerima"],
  ["je refuse", "Saya menolak"],
  ["je confirme", "Saya mengonfirmasi"],
  ["j'annule", "Saya membatalkan"],
  ["je règle", "Saya membayar"],
  ["j'imprime", "Saya mencetak"],
  ["je protège", "Saya melindungi"],
  ["je vois", "Saya melihat"],
  ["je montre", "Saya menunjukkan"],
  ["je préfère", "Saya lebih suka"],
  ["j'imagine", "Saya membayangkan"],
  ["je goûte", "Saya mencicipi"],
  ["je sens", "Saya mencium atau merasakan"],
  ["je mesure", "Saya mengukur"],
  ["je pèse", "Saya menimbang"],
  ["j'emballe", "Saya membungkus"],
  ["je lave", "Saya mencuci"],
  ["je remplis", "Saya mengisi"],
  ["je vide", "Saya mengosongkan"],
  ["je pose", "Saya meletakkan"],
  ["je retire", "Saya mengambil atau melepaskan"],
  ["je décore", "Saya menghias"],
  ["je construis", "Saya membangun"],
  ["je présente", "Saya memperkenalkan atau menyajikan"],
  ["j'enregistre", "Saya merekam"],
  ["je contacte", "Saya menghubungi"],
  ["je consulte", "Saya melihat atau berkonsultasi"],
  ["je tiens", "Saya memegang"],
  ["je pose une question sur", "Saya mengajukan pertanyaan tentang"],
  ["je fais réparer", "Saya meminta untuk memperbaiki"],
  ["je peux choisir", "Saya bisa memilih"],
  ["je veux acheter", "Saya ingin membeli"],
] as const;

const objects = [
  ["ma famille", "keluarga saya"],
  ["mon ami", "teman laki-laki saya"],
  ["ma sœur", "saudara perempuan saya"],
  ["mon frère", "saudara laki-laki saya"],
  ["la gare", "stasiun"],
  ["le train", "kereta"],
  ["le bus", "bus"],
  ["l'aéroport", "bandara"],
  ["l'hôtel", "hotel"],
  ["la chambre", "kamar"],
  ["la maison", "rumah"],
  ["l'appartement", "apartemen"],
  ["le jardin", "taman"],
  ["la cuisine", "dapur"],
  ["la table", "meja"],
  ["la chaise", "kursi"],
  ["le livre", "buku"],
  ["le cahier", "buku tulis"],
  ["le stylo", "pulpen"],
  ["l'examen", "ujian"],
  ["le travail", "pekerjaan"],
  ["le bureau", "kantor"],
  ["la réunion", "rapat"],
  ["le téléphone", "telepon"],
  ["l'application", "aplikasi"],
  ["l'ordinateur", "komputer"],
  ["internet", "internet"],
  ["la fenêtre", "jendela"],
  ["le vélo", "sepeda"],
  ["le cinéma", "bioskop"],
  ["le musée", "museum"],
  ["le restaurant", "restoran"],
  ["le supermarché", "supermarket"],
  ["la boulangerie", "toko roti"],
  ["le marché", "pasar"],
  ["la pharmacie", "apotik"],
  ["l'hôpital", "rumah sakit"],
  ["le pain", "roti"],
  ["le fromage", "keju"],
  ["la pomme", "apel"],
  ["l'eau", "air"],
  ["le café", "kopi"],
  ["le thé", "teh"],
  ["la salade", "salad"],
  ["les légumes", "sayuran"],
  ["le film", "film"],
  ["la musique", "musik"],
] as const;

const baseVocabulary = vocabulary500 as { fr: string; id: string; category: DrillWord["category"] }[];
const practicalVocabulary = actions.flatMap(([fr, frId]) =>
  objects.map(([objectFr, objectId]) => ({
    fr: `${fr} ${objectFr}`
      .replace(/\bà le /g, "au ")
      .replace(/\bà les /g, "aux ")
      .replace(/\bde le /g, "du ")
      .replace(/\bde les /g, "des "),
    id: `${frId} ${objectId}`,
    category: "Ungkapan" as const,
  })),
);

const uniqueVocabulary = new Map<string, { fr: string; id: string; category: DrillWord["category"] }>();
for (const word of [...baseVocabulary, ...practicalVocabulary]) {
  const key = word.fr.trim().toLocaleLowerCase();
  if (!uniqueVocabulary.has(key)) uniqueVocabulary.set(key, word);
}

export const vocabulary4000 = [...uniqueVocabulary.values()].slice(0, 4000);
