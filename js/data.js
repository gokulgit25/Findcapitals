const QUIZ_DATA = {
  africa: {
    label: "Africa",
    emoji: "🌍",
    color: "#E8A838",
    questions: [
      // Easy
      { country: "Egypt", capital: "Cairo", options: ["Alexandria", "Cairo", "Luxor", "Aswan"], difficulty: "easy" },
      { country: "South Africa", capital: "Pretoria", options: ["Cape Town", "Johannesburg", "Pretoria", "Durban"], difficulty: "easy" },
      { country: "Nigeria", capital: "Abuja", options: ["Lagos", "Kano", "Abuja", "Ibadan"], difficulty: "easy" },
      { country: "Kenya", capital: "Nairobi", options: ["Mombasa", "Kisumu", "Nairobi", "Nakuru"], difficulty: "easy" },
      { country: "Morocco", capital: "Rabat", options: ["Casablanca", "Marrakech", "Fez", "Rabat"], difficulty: "easy" },
      { country: "Ethiopia", capital: "Addis Ababa", options: ["Dire Dawa", "Addis Ababa", "Gondar", "Mekelle"], difficulty: "easy" },
      // Medium
      { country: "Ghana", capital: "Accra", options: ["Kumasi", "Accra", "Tamale", "Takoradi"], difficulty: "medium" },
      { country: "Tanzania", capital: "Dodoma", options: ["Dar es Salaam", "Dodoma", "Zanzibar", "Arusha"], difficulty: "medium" },
      { country: "Senegal", capital: "Dakar", options: ["Thiès", "Saint-Louis", "Dakar", "Ziguinchor"], difficulty: "medium" },
      { country: "Cameroon", capital: "Yaoundé", options: ["Douala", "Yaoundé", "Bamenda", "Garoua"], difficulty: "medium" },
      { country: "Zimbabwe", capital: "Harare", options: ["Bulawayo", "Mutare", "Harare", "Gweru"], difficulty: "medium" },
      { country: "Ivory Coast", capital: "Yamoussoukro", options: ["Abidjan", "Bouaké", "Yamoussoukro", "Daloa"], difficulty: "medium" },
      // Hard
      { country: "Burkina Faso", capital: "Ouagadougou", options: ["Bobo-Dioulasso", "Ouagadougou", "Koudougou", "Banfora"], difficulty: "hard" },
      { country: "Equatorial Guinea", capital: "Malabo", options: ["Bata", "Malabo", "Ebebiyín", "Mongomo"], difficulty: "hard" },
      { country: "Djibouti", capital: "Djibouti City", options: ["Djibouti City", "Ali Sabieh", "Tadjoura", "Obock"], difficulty: "hard" },
      { country: "Eritrea", capital: "Asmara", options: ["Massawa", "Keren", "Asmara", "Assab"], difficulty: "hard" },
      { country: "Lesotho", capital: "Maseru", options: ["Teyateyaneng", "Maseru", "Mafeteng", "Mohale's Hoek"], difficulty: "hard" },
      { country: "São Tomé and Príncipe", capital: "São Tomé", options: ["São Tomé", "Trindade", "Santana", "Neves"], difficulty: "hard" },
    ]
  },

  asia: {
    label: "Asia",
    emoji: "🌏",
    color: "#E84A4A",
    questions: [
      // Easy
      { country: "Japan", capital: "Tokyo", options: ["Osaka", "Kyoto", "Tokyo", "Hiroshima"], difficulty: "easy" },
      { country: "China", capital: "Beijing", options: ["Shanghai", "Beijing", "Guangzhou", "Shenzhen"], difficulty: "easy" },
      { country: "India", capital: "New Delhi", options: ["Mumbai", "Kolkata", "New Delhi", "Chennai"], difficulty: "easy" },
      { country: "South Korea", capital: "Seoul", options: ["Busan", "Incheon", "Seoul", "Daegu"], difficulty: "easy" },
      { country: "Thailand", capital: "Bangkok", options: ["Chiang Mai", "Phuket", "Bangkok", "Pattaya"], difficulty: "easy" },
      { country: "Saudi Arabia", capital: "Riyadh", options: ["Jeddah", "Mecca", "Riyadh", "Medina"], difficulty: "easy" },
      // Medium
      { country: "Pakistan", capital: "Islamabad", options: ["Karachi", "Lahore", "Islamabad", "Rawalpindi"], difficulty: "medium" },
      { country: "Vietnam", capital: "Hanoi", options: ["Ho Chi Minh City", "Hanoi", "Da Nang", "Hue"], difficulty: "medium" },
      { country: "Bangladesh", capital: "Dhaka", options: ["Chittagong", "Dhaka", "Sylhet", "Rajshahi"], difficulty: "medium" },
      { country: "Myanmar", capital: "Naypyidaw", options: ["Yangon", "Mandalay", "Naypyidaw", "Bago"], difficulty: "medium" },
      { country: "Kazakhstan", capital: "Astana", options: ["Almaty", "Astana", "Shymkent", "Karaganda"], difficulty: "medium" },
      { country: "Sri Lanka", capital: "Sri Jayawardenepura Kotte", options: ["Colombo", "Sri Jayawardenepura Kotte", "Kandy", "Galle"], difficulty: "medium" },
      // Hard
      { country: "Kyrgyzstan", capital: "Bishkek", options: ["Osh", "Bishkek", "Jalal-Abad", "Karakol"], difficulty: "hard" },
      { country: "Tajikistan", capital: "Dushanbe", options: ["Khujand", "Dushanbe", "Kulob", "Qurghonteppa"], difficulty: "hard" },
      { country: "Bhutan", capital: "Thimphu", options: ["Paro", "Thimphu", "Punakha", "Phuntsholing"], difficulty: "hard" },
      { country: "Timor-Leste", capital: "Dili", options: ["Dili", "Baucau", "Maliana", "Suai"], difficulty: "hard" },
      { country: "Turkmenistan", capital: "Ashgabat", options: ["Türkmenabat", "Ashgabat", "Daşoguz", "Mary"], difficulty: "hard" },
      { country: "Mongolia", capital: "Ulaanbaatar", options: ["Erdenet", "Ulaanbaatar", "Darkhan", "Choibalsan"], difficulty: "hard" },
    ]
  },

  europe: {
    label: "Europe",
    emoji: "🌍",
    color: "#4A90D9",
    questions: [
      // Easy
      { country: "France", capital: "Paris", options: ["Lyon", "Marseille", "Paris", "Toulouse"], difficulty: "easy" },
      { country: "Germany", capital: "Berlin", options: ["Munich", "Hamburg", "Berlin", "Frankfurt"], difficulty: "easy" },
      { country: "Spain", capital: "Madrid", options: ["Barcelona", "Madrid", "Valencia", "Seville"], difficulty: "easy" },
      { country: "Italy", capital: "Rome", options: ["Milan", "Naples", "Rome", "Turin"], difficulty: "easy" },
      { country: "United Kingdom", capital: "London", options: ["Manchester", "London", "Birmingham", "Edinburgh"], difficulty: "easy" },
      { country: "Portugal", capital: "Lisbon", options: ["Porto", "Lisbon", "Braga", "Coimbra"], difficulty: "easy" },
      // Medium
      { country: "Netherlands", capital: "Amsterdam", options: ["Rotterdam", "Amsterdam", "The Hague", "Utrecht"], difficulty: "medium" },
      { country: "Poland", capital: "Warsaw", options: ["Krakow", "Warsaw", "Lodz", "Wroclaw"], difficulty: "medium" },
      { country: "Sweden", capital: "Stockholm", options: ["Gothenburg", "Malmo", "Stockholm", "Uppsala"], difficulty: "medium" },
      { country: "Czech Republic", capital: "Prague", options: ["Brno", "Prague", "Ostrava", "Pilsen"], difficulty: "medium" },
      { country: "Hungary", capital: "Budapest", options: ["Debrecen", "Miskolc", "Budapest", "Pécs"], difficulty: "medium" },
      { country: "Romania", capital: "Bucharest", options: ["Cluj-Napoca", "Timișoara", "Bucharest", "Iași"], difficulty: "medium" },
      // Hard
      { country: "Andorra", capital: "Andorra la Vella", options: ["Escaldes-Engordany", "Andorra la Vella", "Encamp", "Sant Julià de Lòria"], difficulty: "hard" },
      { country: "Liechtenstein", capital: "Vaduz", options: ["Schaan", "Vaduz", "Balzers", "Triesen"], difficulty: "hard" },
      { country: "Moldova", capital: "Chișinău", options: ["Tiraspol", "Chișinău", "Bălți", "Bender"], difficulty: "hard" },
      { country: "Montenegro", capital: "Podgorica", options: ["Nikšić", "Podgorica", "Herceg Novi", "Bar"], difficulty: "hard" },
      { country: "North Macedonia", capital: "Skopje", options: ["Bitola", "Skopje", "Kumanovo", "Ohrid"], difficulty: "hard" },
      { country: "Kosovo", capital: "Pristina", options: ["Prizren", "Pristina", "Peja", "Gjakova"], difficulty: "hard" },
    ]
  },

  americas: {
    label: "Americas",
    emoji: "🌎",
    color: "#4CAF50",
    questions: [
      // Easy
      { country: "USA", capital: "Washington D.C.", options: ["New York", "Los Angeles", "Washington D.C.", "Chicago"], difficulty: "easy" },
      { country: "Canada", capital: "Ottawa", options: ["Toronto", "Vancouver", "Ottawa", "Montreal"], difficulty: "easy" },
      { country: "Brazil", capital: "Brasília", options: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"], difficulty: "easy" },
      { country: "Mexico", capital: "Mexico City", options: ["Guadalajara", "Monterrey", "Mexico City", "Cancún"], difficulty: "easy" },
      { country: "Argentina", capital: "Buenos Aires", options: ["Cordoba", "Rosario", "Buenos Aires", "Mendoza"], difficulty: "easy" },
      { country: "Colombia", capital: "Bogotá", options: ["Medellín", "Cali", "Bogotá", "Cartagena"], difficulty: "easy" },
      // Medium
      { country: "Chile", capital: "Santiago", options: ["Valparaíso", "Santiago", "Concepción", "Antofagasta"], difficulty: "medium" },
      { country: "Peru", capital: "Lima", options: ["Arequipa", "Lima", "Cusco", "Trujillo"], difficulty: "medium" },
      { country: "Venezuela", capital: "Caracas", options: ["Maracaibo", "Valencia", "Caracas", "Barquisimeto"], difficulty: "medium" },
      { country: "Cuba", capital: "Havana", options: ["Santiago de Cuba", "Camagüey", "Havana", "Holguín"], difficulty: "medium" },
      { country: "Ecuador", capital: "Quito", options: ["Guayaquil", "Quito", "Cuenca", "Ambato"], difficulty: "medium" },
      { country: "Bolivia", capital: "Sucre", options: ["La Paz", "Cochabamba", "Sucre", "Santa Cruz"], difficulty: "medium" },
      // Hard
      { country: "Suriname", capital: "Paramaribo", options: ["Lelydorp", "Paramaribo", "Nieuw Nickerie", "Moengo"], difficulty: "hard" },
      { country: "Belize", capital: "Belmopan", options: ["Belize City", "Belmopan", "San Ignacio", "Dangriga"], difficulty: "hard" },
      { country: "Trinidad and Tobago", capital: "Port of Spain", options: ["San Fernando", "Port of Spain", "Arima", "Chaguanas"], difficulty: "hard" },
      { country: "Guyana", capital: "Georgetown", options: ["Linden", "Georgetown", "New Amsterdam", "Anna Regina"], difficulty: "hard" },
      { country: "Haiti", capital: "Port-au-Prince", options: ["Cap-Haïtien", "Port-au-Prince", "Gonaïves", "Les Cayes"], difficulty: "hard" },
      { country: "Dominica", capital: "Roseau", options: ["Portsmouth", "Roseau", "Marigot", "Berekua"], difficulty: "hard" },
    ]
  },

  oceania: {
    label: "Oceania",
    emoji: "🌏",
    color: "#9C59D1",
    questions: [
      // Easy
      { country: "Australia", capital: "Canberra", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], difficulty: "easy" },
      { country: "New Zealand", capital: "Wellington", options: ["Auckland", "Wellington", "Christchurch", "Hamilton"], difficulty: "easy" },
      { country: "Fiji", capital: "Suva", options: ["Nadi", "Suva", "Lautoka", "Labasa"], difficulty: "easy" },
      { country: "Papua New Guinea", capital: "Port Moresby", options: ["Lae", "Port Moresby", "Mount Hagen", "Madang"], difficulty: "easy" },
      // Medium
      { country: "Samoa", capital: "Apia", options: ["Apia", "Salelologa", "Faleasiu", "Vaitele"], difficulty: "medium" },
      { country: "Vanuatu", capital: "Port Vila", options: ["Luganville", "Port Vila", "Norsup", "Lakatoro"], difficulty: "medium" },
      { country: "Solomon Islands", capital: "Honiara", options: ["Auki", "Honiara", "Gizo", "Buala"], difficulty: "medium" },
      { country: "Tonga", capital: "Nukuʻalofa", options: ["Neiafu", "Nukuʻalofa", "Pangai", "Ohonua"], difficulty: "medium" },
      // Hard
      { country: "Kiribati", capital: "South Tarawa", options: ["South Tarawa", "Butaritari", "Abemama", "Maiana"], difficulty: "hard" },
      { country: "Nauru", capital: "Yaren", options: ["Yaren", "Aiwo", "Baiti", "Meneng"], difficulty: "hard" },
      { country: "Palau", capital: "Ngerulmud", options: ["Koror", "Ngerulmud", "Melekeok", "Airai"], difficulty: "hard" },
      { country: "Tuvalu", capital: "Funafuti", options: ["Funafuti", "Savave", "Tanrake", "Toga"], difficulty: "hard" },
      { country: "Micronesia", capital: "Palikir", options: ["Weno", "Palikir", "Kolonia", "Tofol"], difficulty: "hard" },
      { country: "Marshall Islands", capital: "Majuro", options: ["Ebeye", "Majuro", "Jaluit", "Wotje"], difficulty: "hard" },
    ]
  },

  all: {
    label: "All Continents",
    emoji: "🌐",
    color: "#FF6B6B",
    questions: [] // dynamically filled
  }
};

// Fill "all" continent
(function() {
  const all = [];
  ["africa", "asia", "europe", "americas", "oceania"].forEach(c => {
    QUIZ_DATA[c].questions.forEach(q => all.push({ ...q, continent: c }));
  });
  // shuffle
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  QUIZ_DATA.all.questions = all;
})();
