
/**
 * Nigerian states and their major cities / towns.
 * Used by the order form on the Poke-Infused Castor Oil landing page to power
 * the advanced delivery-address picker (state → city) so customers can only
 * choose real, delivery-relevant locations across Nigeria.
 */

export const NIGERIAN_STATES = [
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Edo',
  'Ekiti',
  'Enugu',
  'FCT - Abuja',
  'Gombe',
  'Imo',
  'Jigawa',
  'Kaduna',
  'Kano',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Kwara',
  'Lagos',
  'Nasarawa',
  'Niger',
  'Ogun',
  'Ondo',
  'Osun',
  'Oyo',
  'Plateau',
  'Rivers',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
] as const;

export type NigerianState = (typeof NIGERIAN_STATES)[number];

/**
 * Major cities, towns and LGA headquarters per state, ordered for quick scanning.
 */
export const STATE_CITIES: Record<NigerianState, string[]> = {
  Abia: [
    "Aba", "Umuahia", "Arochukwu", "Ohafia", "Abiriba", "Bende", "Isuikwuato",
    "Ikwuano", "Isiala Ngwa", "Ugwunagbo", "Ukwa", "Nbawsi", "Mbalano",
    "Akwete", "Ozu Abam", "Umu Nneochi", "Item", "Nkporo", "Umuahia North",
    "Umuahia South",
  ],
  Adamawa: [
    "Yola", "Jimeta", "Mubi", "Numan", "Ganye", "Guyuk", "Hong", "Mayo Belwa",
    "Michika", "Madagali", "Shelleng", "Song", "Toungo", "Fufore", "Demsa",
    "Lamurde", "Girei", "Jada", "Gombi",
  ],
  "Akwa Ibom": [
    "Uyo", "Ikot Ekpene", "Eket", "Oron", "Abak", "Etinan", "Itu", "Ikot Abasi",
    "Ikono", "Essien Udim", "Ini", "Mkpat Enin", "Nsit Ibom", "Nsit Ubium",
    "Okobo", "Onna", "Ukanafun", "Ibeno", "Ibesikpo Asutan", "Ibiono Ibom",
    "Uruan", "Mbo", "Obot Akara", "Eastern Obolo",
  ],
  Anambra: [
    "Awka", "Onitsha", "Nnewi", "Ekwulobia", "Ihiala", "Nsugbe", "Obosi",
    "Ogbaru", "Umunze", "Abagana", "Aguleri", "Alor", "Atani", "Uli", "Adazi",
    "Nnobi", "Nteje", "Otuocha", "Achalla", "Amansea", "Enugwu-Ukwu", "Fegge",
  ],
  Bauchi: [
    "Bauchi", "Azare", "Misau", "Ningi", "Tafawa Balewa", "Jama'are", "Dass",
    "Alkaleri", "Bogoro", "Darazo", "Damban", "Gamawa", "Ganjuwa", "Giade",
    "Katagum", "Kirfi", "Shira", "Toro", "Warji", "Zaki", "Itas/Gadau",
  ],
  Bayelsa: [
    "Yenagoa", "Ogbia", "Sagbama", "Brass", "Nembe", "Ekeremor", "Amassoma",
    "Odi", "Kaiama", "Biseni", "Okpoama", "Twon-Brass", "Oloibiri",
  ],
  Benue: [
    "Makurdi", "Gboko", "Otukpo", "Katsina-Ala", "Vandeikya", "Adikpo", "Aliade",
    "Ugba", "Naka", "Wannune", "Lessel", "Zaki Biam", "Igumale", "Oju", "Ugbokpo",
    "Otukpa", "Ihugh", "Agatu", "Obi", "Tarka", "Buruku", "Guma", "Kwande",
    "Logo", "Ohimini", "Ogbadibo",
  ],
  Borno: [
    "Maiduguri", "Biu", "Bama", "Dikwa", "Gwoza", "Konduga", "Monguno", "Ngala",
    "Shani", "Askira", "Chibok", "Damboa", "Gubio", "Hawul", "Jere",
    "Kaga", "Kala/Balge", "Kukawa", "Kwaya Kusar", "Mafa", "Magumeri", "Marte",
    "Mobbar", "Nganzai",
  ],
  "Cross River": [
    "Calabar", "Ugep", "Ogoja", "Ikom", "Obudu", "Obanliku", "Akamkpa",
    "Bakassi", "Bekwarra", "Biase", "Boki", "Etung", "Abi", "Akpabuyo",
    "Odukpani", "Yakuur", "Yala",
  ],
  Delta: [
    "Asaba", "Warri", "Sapele", "Ughelli", "Agbor", "Abraka", "Kwale", "Oleh",
    "Oghara", "Ozoro", "Burutu", "Patani", "Bomadi", "Obiaruku", "Ibusa",
    "Issele-Uku", "Ogwashi-Uku", "Ashaka", "Koko", "Effurun", "Otor-Udu",
  ],
  Ebonyi: [
    "Abakaliki", "Afikpo", "Onueke", "Nkalagu", "Uburu", "Ishiagu", "Ezza",
    "Ikwo", "Izzi", "Ohaozara", "Ohaukwu", "Onicha", "Ivo", "Amasiri", "Edda",
    "Effium", "Ntezi", "Agba", "Unwana",
  ],
  Edo: [
    "Benin City", "Auchi", "Ekpoma", "Uromi", "Igarra", "Sabongida-Ora",
    "Ubiaja", "Fugar", "Ewu", "Igueben", "Abudu", "Agenebode", "Irrua",
    "Obadan", "Ehor", "Ugo", "Iguobazuwa", "Ikhin",
  ],
  Ekiti: [
    "Ado-Ekiti", "Ikere-Ekiti", "Ijero-Ekiti", "Ikole-Ekiti", "Omuo-Ekiti",
    "Emure-Ekiti", "Efon-Alaaye", "Ifaki-Ekiti", "Ilawe-Ekiti", "Ise-Ekiti",
    "Ode-Ekiti", "Otun-Ekiti", "Igede-Ekiti", "Aramoko-Ekiti", "Ido-Ekiti",
    "Oye-Ekiti", "Ijan-Ekiti", "Are-Ekiti",
  ],
  Enugu: [
    "Enugu", "Nsukka", "Oji River", "Awgu", "Udi", "Agbani", "Emene", "Ngwo",
    "Amechi", "9th Mile", "Nkanu West", "Nkanu East", "Igbo-Eze", "Igbo-Etiti",
    "Isi-Uzo", "Uzo-Uwani", "Aninri", "Ezeagu", "Obolo-Afor", "Ndeaboh",
    "Oduma", "Aku",
  ],
  "FCT - Abuja": [
    "Abuja Municipal", "Gwagwalada", "Kuje", "Kwali", "Bwari", "Abaji",
    "Nyanya", "Karu", "Lugbe", "Kubwa", "Wuse", "Garki", "Maitama", "Asokoro",
    "Gwarinpa", "Jabi", "Life Camp", "Zuba", "Dei-Dei", "Dutse Alhaji", "Apo",
    "Dawaki", "Lokogoma", "Karshi", "Orozo",
  ],
  Gombe: [
    "Gombe", "Kaltungo", "Billiri", "Bajoga", "Dukku", "Nafada", "Deba",
    "Kwami", "Shongom", "Akko", "Balanga", "Funakaye", "Tula", "Talasse",
    "Bojude", "Kumo", "Pindiga",
  ],
  Imo: [
    "Owerri", "Orlu", "Okigwe", "Mbaise", "Nkwerre", "Oguta", "Ehime Mbano",
    "Ideato", "Isu", "Njaba", "Nwangele", "Aboh Mbaise", "Ahiazu Mbaise",
    "Ezinihitte", "Ikeduru", "Mbaitoli", "Ngor Okpala", "Ohaji/Egbema",
    "Onuimo", "Orsu", "Oru East", "Oru West", "Unuimo", "Mgbidi", "Emekuku",
  ],
  Jigawa: [
    "Dutse", "Hadejia", "Gumel", "Kazaure", "Ringim", "Birnin Kudu", "Babura",
    "Garki", "Gwaram", "Jahun", "Kafin Hausa", "Kiri Kasama", "Maigatari",
    "Mallam Madori", "Miga", "Roni", "Sule Tankarkar", "Taura", "Yankwashi",
    "Auyo", "Birniwa", "Buji",
  ],
  Kaduna: [
    "Kaduna", "Zaria", "Kafanchan", "Zonkwa", "Sabon Gari", "Kagoro", "Kachia",
    "Birnin Gwari", "Saminaka", "Ikara", "Makarfi", "Giwa", "Kudan", "Kubau",
    "Lere", "Jaba", "Chikun", "Igabi", "Kajuru", "Jema'a", "Kaura", "Sanga",
    "Zangon Kataf",
  ],
  Kano: [
    "Kano", "Wudil", "Gaya", "Dambatta", "Bichi", "Rano", "Gwarzo", "Karaye",
    "Kiru", "Madobi", "Minjibir", "Sumaila", "Takai", "Tsanyawa", "Tudun Wada",
    "Warawa", "Gabasawa", "Doguwa", "Albasu", "Bebeji", "Dawakin Kudu",
    "Dawakin Tofa", "Kabo", "Kunchi", "Kura", "Makoda", "Rogo", "Shanono", "Tofa",
  ],
  Katsina: [
    "Katsina", "Daura", "Funtua", "Malumfashi", "Dutsin-Ma", "Bakori", "Kankia",
    "Mani", "Mashi", "Zango", "Baure", "Bindawa", "Charanchi", "Dan Musa",
    "Dandume", "Danja", "Faskari", "Ingawa", "Jibia", "Kafur", "Kaita",
    "Kankara", "Kurfi", "Kusada", "Mai'Adua", "Matazu", "Musawa", "Rimi",
    "Sabuwa", "Safana",
  ],
  Kebbi: [
    "Birnin Kebbi", "Argungu", "Yauri", "Zuru", "Jega", "Koko", "Bagudo",
    "Dandi", "Fakai", "Gwandu", "Kalgo", "Maiyama", "Ngaski", "Sakaba", "Shanga",
    "Suru", "Arewa", "Aliero", "Bunza", "Kamba",
  ],
  Kogi: [
    "Lokoja", "Idah", "Okene", "Kabba", "Anyigba", "Ankpa", "Dekina", "Ajaokuta",
    "Isanlu", "Egbe", "Mopa", "Ogaminana", "Okehi", "Olamaboro", "Omala",
    "Yagba", "Igalamela", "Bassa", "Ibaji", "Ofu", "Ogori-Magongo", "Adavi",
    "Koton Karfe",
  ],
  Kwara: [
    "Ilorin", "Offa", "Omu-Aran", "Jebba", "Kaiama", "Patigi", "Lafiagi",
    "Share", "Iloffa", "Oro", "Erin-Ile", "Ajase-Ipo", "Igbaja", "Erin-Osun",
    "Oke-Ode", "Bacita", "Afon", "Isanlu-Isin", "Ilesha-Baruba", "Bode Saadu",
  ],
  Lagos: [
    "Ikeja", "Lekki", "Victoria Island", "Ikoyi", "Yaba", "Surulere", "Apapa",
    "Agege", "Alimosho", "Ikorodu", "Epe", "Badagry", "Ojo", "Amuwo-Odofin",
    "Ajeromi-Ifelodun", "Mushin", "Oshodi", "Shomolu", "Kosofe", "Ifako-Ijaiye",
    "Ibeju-Lekki", "Eti-Osa", "Lagos Island", "Lagos Mainland", "Festac Town",
    "Ajah", "Iyana Ipaja", "Ogba",
  ],
  Nasarawa: [
    "Lafia", "Keffi", "Akwanga", "Karu", "Nasarawa", "Wamba", "Doma", "Awe",
    "Obi", "Toto", "Kokona", "Nasarawa Egon", "Keana", "Masaka", "Mararaba",
    "Uke", "Gadabuke",
  ],
  Niger: [
    "Minna", "Bida", "Suleja", "Kontagora", "Lapai", "New Bussa", "Kuta",
    "Mokwa", "Rijau", "Agaie", "Agwara", "Borgu", "Chanchaga", "Edati", "Gbako",
    "Gurara", "Katcha", "Lavun", "Magama", "Mariga", "Mashegu", "Paikoro",
    "Rafi", "Shiroro", "Tafa", "Wushishi",
  ],
  Ogun: [
    "Abeokuta", "Sagamu", "Ijebu-Ode", "Ota", "Ilaro", "Ijebu-Igbo", "Ifo",
    "Iperu", "Ayetoro", "Owode", "Mowe", "Ibafo", "Ogijo", "Imeko", "Isara",
    "Ago-Iwoye", "Odeda", "Obafemi Owode", "Ogun Waterside", "Ado-Odo",
    "Ijebu Mushin", "Remo", "Yewa", "Ewekoro",
  ],
  Ondo: [
    "Akure", "Ondo City", "Ore", "Ikare-Akoko", "Owo", "Okitipupa", "Igbokoda",
    "Ile-Oluji", "Oka-Akoko", "Isua-Akoko", "Emure-Ile", "Iju", "Ode-Aye",
    "Ajowa", "Ifon", "Idanre", "Ese-Odo", "Ilaje", "Irele", "Odigbo", "Supare",
    "Arigidi",
  ],
  Osun: [
    "Osogbo", "Ile-Ife", "Ilesa", "Ede", "Iwo", "Ikirun", "Ila Orangun",
    "Ejigbo", "Ifon Osun", "Gbongan", "Apomu", "Ipetumodu", "Modakeke",
    "Ibokun", "Iragbiji", "Oke-Ila", "Okuku", "Otan Ayegbaju", "Erin Osun",
    "Esa-Oke", "Ago-Owu", "Iree", "Ada",
  ],
  Oyo: [
    "Ibadan", "Ogbomoso", "Oyo", "Iseyin", "Saki", "Igboho", "Kishi", "Eruwa",
    "Igbo-Ora", "Igbeti", "Lanlate", "Okeho", "Fiditi", "Awe", "Ago-Amodu",
    "Ajaawa", "Iwere-Ile", "Tede", "Ilero", "Otu", "Sepeteri",
  ],
  Plateau: [
    "Jos", "Bukuru", "Barkin Ladi", "Pankshin", "Shendam", "Vom", "Kuru",
    "Mangu", "Bassa", "Bokkos", "Kanam", "Kanke", "Langtang", "Mikang",
    "Qua'an Pan", "Riyom", "Wase", "Jos East", "Jos North", "Jos South",
    "Dengi", "Wase Tofa",
  ],
  Rivers: [
    "Port Harcourt", "Bonny", "Eleme", "Okrika", "Oyigbo", "Bori", "Ahoada",
    "Degema", "Buguma", "Omoku", "Elele", "Igwuruta", "Choba", "Emohua",
    "Etche", "Gokana", "Ikwerre", "Khana", "Obio/Akpor", "Ogba/Egbema/Ndoni",
    "Ogu/Bolo", "Opobo", "Tai", "Andoni", "Abua/Odual", "Abonnema",
    "Rumuokoro", "Nkpolu",
  ],
  Sokoto: [
    "Sokoto", "Tambuwal", "Gwadabawa", "Ilela", "Wurno", "Bodinga",
    "Dange Shuni", "Gada", "Goronyo", "Gudu", "Isa", "Kebbe", "Kware", "Rabah",
    "Sabon Birni", "Shagari", "Silame", "Tangaza", "Tureta", "Wamako", "Yabo",
    "Binji",
  ],
  Taraba: [
    "Jalingo", "Wukari", "Bali", "Serti", "Bambur", "Mutum Biyu", "Takum",
    "Donga", "Gembu", "Baissa", "Ibi", "Lau", "Karim Lamido", "Ardo-Kola",
    "Kurmi", "Ussa", "Yorro", "Zing", "Gashaka", "Gassol",
  ],
  Yobe: [
    "Damaturu", "Potiskum", "Gashua", "Nguru", "Geidam", "Bade", "Bursari",
    "Fika", "Fune", "Gujba", "Gulani", "Jakusko", "Karasuwa", "Machina",
    "Nangere", "Tarmuwa", "Yunusari", "Yusufari",
  ],
  Zamfara: [
    "Gusau", "Kaura Namoda", "Talata Mafara", "Anka", "Bakura", "Bungudu",
    "Birnin Magaji", "Bukkuyum", "Gummi", "Maradun", "Maru", "Shinkafi",
    "Tsafe", "Zurmi",
  ]
};

/**
 * Returns the list of known cities for a state, or an empty array when the state
 * is unknown / not selected yet.
 */
export const getCitiesForState = (state: string): string[] => {
  if (!state) return [];
  return STATE_CITIES[state as NigerianState] ?? [];
};
