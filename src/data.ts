import { Quiz, Landmark } from './types';

export const INITIAL_QUIZZES: Quiz[] = [
  {
    id: 'geo-hard-1',
    title: 'Advanced African Geography',
    description: 'A deep dive into the complex tectonic and hydrologic systems of Africa.',
    category: 'geography',
    difficulty: 'hard',
    xpReward: 500,
    questions: [
      {
        question: 'Which endorheic basin in Southern Africa is one of the world\'s largest inland deltas?',
        options: ['Congo Basin', 'Okavango Delta', 'Lake Chad Basin', 'Zambezi Basin'],
        correctIndex: 1,
        explanation: 'The Okavango Delta in Botswana is a vast inland delta formed where the Okavango River reaches a tectonic trough in the central part of the endorheic basin of the Kalahari.'
      },
      {
        question: 'What is the highest point in the Atlas Mountains range?',
        options: ['Mount Toubkal', 'Mount Kenya', 'Mount Kilimanjaro', 'Ras Dashen'],
        correctIndex: 0,
        explanation: 'Mount Toubkal in Morocco stands at 4,167 meters and is the highest peak in the Atlas Mountains and North Africa.'
      },
      {
        question: 'Which African lake is the world\'s second largest freshwater lake by surface area?',
        options: ['Lake Tanganyika', 'Lake Malawi', 'Lake Victoria', 'Lake Albert'],
        correctIndex: 2,
        explanation: 'Lake Victoria is the world\'s second largest freshwater lake, after Lake Superior, and the largest tropical lake.'
      },
      {
        question: 'The Danakil Depression, one of the lowest and hottest places on Earth, is located in which country?',
        options: ['Sudan', 'Djibouti', 'Ethiopia', 'Somalia'],
        correctIndex: 2,
        explanation: 'Located in the Afar Region of Ethiopia, the Danakil Depression is a result of the presence of three tectonic plates meeting.'
      },
      {
        question: 'Which river forms the boundary between Zambia and Zimbabwe?',
        options: ['Limpopo River', 'Zambezi River', 'Orange River', 'Congo River'],
        correctIndex: 1,
        explanation: 'The Zambezi is the fourth-longest river in Africa and provides the border for several nations, including Zambia and Zimbabwe at Victoria Falls.'
      },
      {
        question: 'What is the name of the desert that covers most of Botswana and parts of Namibia?',
        options: ['Sahara Desert', 'Kalahari Desert', 'Namib Desert', 'Danakil Desert'],
        correctIndex: 1,
        explanation: 'The Kalahari Desert is a large semi-arid sandy savanna in Southern Africa covering much of Botswana.'
      },
      {
        question: 'Which African country has the longest coastline on the continent?',
        options: ['South Africa', 'Somalia', 'Nigeria', 'Morocco'],
        correctIndex: 1,
        explanation: 'Somalia has the longest coastline on Africa\'s mainland, stretching over 3,000 kilometers.'
      },
      {
        question: 'The "Table Mountain" plateau is made primarily of what type of rock?',
        options: ['Basalt', 'Sandstone', 'Granite', 'Limestone'],
        correctIndex: 1,
        explanation: 'Table Mountain consists mainly of Ordovician quartzitic sandstone, known as Table Mountain Sandstone.'
      },
      {
        question: 'Which strait separates Africa from Europe at its narrowest point?',
        options: ['Strait of Hormuz', 'Strait of Gibraltar', 'Bab-el-Mandeb', 'Suez Canal'],
        correctIndex: 1,
        explanation: 'The Strait of Gibraltar connects the Atlantic Ocean to the Mediterranean Sea and separates Spain from Morocco.'
      },
      {
        question: 'The Great Rift Valley extends from Jordan in the Middle East to which African country in the south?',
        options: ['South Africa', 'Mozambique', 'Zimbabwe', 'Tanzania'],
        correctIndex: 1,
        explanation: 'The East African Rift system extends south through Ethiopia, Kenya, Tanzania, and into Mozambique.'
      }
    ]
  },
  {
    id: 'hist-hard-1',
    title: 'The Age of African Empires',
    description: 'Master the intricate history of pre-colonial African states and resistance.',
    category: 'history',
    difficulty: 'hard',
    xpReward: 550,
    questions: [
      {
        question: 'Which 12th-century king of Aksum/Ethiopia is credited with the construction of the rock-hewn churches of Lalibela?',
        options: ['King Ezana', 'King Menelik I', 'King Gebre Mesqel Lalibela', 'Emperor Haile Selassie'],
        correctIndex: 2,
        explanation: 'King Lalibela sought to recreate Jerusalem in his own capital after Muslims captured the Holy City in 1187.'
      },
      {
        question: 'The Battle of Adwa in 1896 was a significant victory for which country against European colonization?',
        options: ['Egypt', 'Ethiopia', 'Sudan', 'Liberia'],
        correctIndex: 1,
        explanation: 'Ethiopia defeated the Italian invading force, ensuring its independence during the Scramble for Africa.'
      },
      {
        question: 'Who was the founder of the Songhai Empire who expanded it significantly in the 15th century?',
        options: ['Sundiata Keita', 'Sonni Ali', 'Askia Muhammad', 'Mansa Musa'],
        correctIndex: 1,
        explanation: 'Sonni Ali the Great turned the small kingdom of Songhai into a massive empire across West Africa.'
      },
      {
        question: 'The Kingdom of Kush was an ancient African kingdom located in which modern-day country?',
        options: ['Egypt', 'Sudan', 'Ethiopia', 'Eritrea'],
        correctIndex: 1,
        explanation: 'Kush was a powerful state centered in Nubia, north of Khartoum in modern Sudan.'
      },
      {
        question: 'Which female leader led the Ashanti rebellion against British colonialism in 1900?',
        options: ['Yaa Asantewaa', 'Queen Amina', 'Nzinga Mbande', 'Nefertiti'],
        correctIndex: 0,
        explanation: 'Yaa Asantewaa was the Queen Mother of Ejisu and led the War of the Golden Stool.'
      },
      {
        question: 'The Great Zimbabwe ruins were the capital of a kingdom that flourished between the 11th and 15th centuries. What were they known for?',
        options: ['Pyramids', 'Dry stone walls', 'Terracotta soldiers', 'Mud-brick mosques'],
        correctIndex: 1,
        explanation: 'Great Zimbabwe is famous for its massive dry stone structures built without mortar.'
      },
      {
        question: 'In which year did the Ghana Empire reach its peak, before its eventual decline in the 13th century?',
        options: ['500 AD', '1050 AD', '1250 AD', '1400 AD'],
        correctIndex: 1,
        explanation: 'The Wagadu (Ghana) Empire flourished in West Africa from roughly 300 to 1100 AD.'
      },
      {
        question: 'The Trans-Saharan trade was primarily driven by the exchange of which two commodities?',
        options: ['Silk and Spices', 'Gold and Salt', 'Copper and Iron', 'Diamond and Rubber'],
        correctIndex: 1,
        explanation: 'West African gold was traded for North African and Saharan salt, essential for preserving food.'
      },
      {
        question: 'Who was the first president of independent Ghana, often called the "Father of Pan-Africanism"?',
        options: ['Jomo Kenyatta', 'Kwame Nkrumah', 'Julius Nyerere', 'Patrice Lumumba'],
        correctIndex: 1,
        explanation: 'Kwame Nkrumah led the Gold Coast to independence from Britain in 1957, the first sub-Saharan colony to do so.'
      },
      {
        question: 'The Berlin Conference of 1884-1885 is infamous for what direct impact on Africa?',
        options: ['Ending Slavery', 'The Scramble for Africa', 'Establishing Trade Zones', 'Formation of the OAU'],
        correctIndex: 1,
        explanation: 'European powers met to regulate European colonization and trade in Africa, effectively partitioning the continent.'
      }
    ]
  },
  {
    id: 'culture-hard-1',
    title: 'Cultural Heritage & Philosophy',
    description: 'Explore the richness of African languages, arts, and traditions.',
    category: 'culture',
    difficulty: 'hard',
    xpReward: 450,
    questions: [
      {
        question: 'The concept of "Ubuntu" originates from which linguistic group in Southern Africa?',
        options: ['Yoruba', 'Bantu', 'Amharic', 'Swahili'],
        correctIndex: 1,
        explanation: 'Ubuntu is a Nguni Bantu term meaning "humanity" or "I am because we are".'
      },
      {
        question: 'Which West African ethnic group is world-renowned for their intricate Kente cloth?',
        options: ['Igbo', 'Ashanti', 'Zulu', 'Dogon'],
        correctIndex: 1,
        explanation: 'Kente is a type of silk and cotton fabric made of interwoven cloth strips and is native to the Akan people, particularly the Ashanti.'
      },
      {
        question: 'The "Nollywood" film industry is centered in which country?',
        options: ['South Africa', 'Kenya', 'Nigeria', 'Ghana'],
        correctIndex: 2,
        explanation: 'Nigeria\'s film industry is one of the largest in the world by the number of films produced per year.'
      },
      {
        question: 'Which of these is a major Afro-Asiatic language spoken predominantly in Ethiopia?',
        options: ['Wolof', 'Amharic', 'Xhosa', 'Hausa'],
        correctIndex: 1,
        explanation: 'Amharic is an Ethiopian Semitic language and the official working language of Ethiopia.'
      },
      {
        question: 'Timbuktu in the 14th century was world-famous as a center for what?',
        options: ['Gold mining', 'Islamic scholarship', 'Maritime trade', 'Military training'],
        correctIndex: 1,
        explanation: 'Timbuktu was a leading center of education and Islamic culture in the medieval world.'
      },
      {
        question: 'Which musical genre, originating in Nigeria, was pioneered by Fela Kuti?',
        options: ['Highlife', 'Afrobeat', 'Reggae', 'Soukous'],
        correctIndex: 1,
        explanation: 'Afrobeat is a music genre which involves the combination of elements of West African musical styles such as fuji music and highlife with American funk and jazz.'
      },
      {
        question: 'The "Ifé Bronzes" are masterpieces of sculpture from which ancient civilization?',
        options: ['Nok', 'Yoruba', 'Benin', 'Zulu'],
        correctIndex: 1,
        explanation: 'The Yoruba city-state of Ifé (in modern Nigeria) produced highly naturalistic bronze and terracotta heads.'
      },
      {
        question: 'Which African author was the first person from the continent to win the Nobel Prize in Literature?',
        options: ['Chinua Achebe', 'Wole Soyinka', 'Nadine Gordimer', 'Ngũgĩ wa Thiong\'o'],
        correctIndex: 1,
        explanation: 'Wole Soyinka of Nigeria won the Nobel Prize in Literature in 1986.'
      },
      {
        question: 'The "Griot" tradition in West Africa refers to what role?',
        options: ['Master Weaver', 'Oral Historian and Storyteller', 'Military General', 'Religious Leader'],
        correctIndex: 1,
        explanation: 'Griots (or jalis) are a repository of oral tradition and history in many West African cultures.'
      },
      {
        question: 'Which ancient African script was used by the Kingdom of Aksum and is still used today in modern Ethiopia?',
        options: ['Hieroglyphics', 'Ge\'ez', 'Tiffinagh', 'Vai'],
        correctIndex: 1,
        explanation: 'Ge\'ez is an ancient South Semitic script that originated in the northern Ethiopia and Eritrea region.'
      }
    ]
  }
];

export const INITIAL_LANDMARKS: Landmark[] = [
  {
    id: 'pyramids',
    name: 'Great Pyramids of Giza',
    country: 'Egypt',
    category: 'Ancient Architecture',
    description: 'The oldest of the Seven Wonders of the Ancient World.',
    location: { lat: 29.9792, lng: 31.1342 },
    imagePrompt: 'Cinematic view of the Great Pyramids of Giza at sunset, 4k'
  },
  {
    id: 'victoria-falls',
    name: 'Victoria Falls',
    country: 'Zambia/Zimbabwe',
    category: 'Natural Wonder',
    description: 'One of the world\'s largest and most famous waterfalls.',
    location: { lat: -17.9243, lng: 25.8572 },
    imagePrompt: 'Magnificent aerial view of Victoria Falls, Mosi-oa-Tunya, 4k resolution'
  },
  {
    id: 'table-mountain',
    name: 'Table Mountain',
    country: 'South Africa',
    category: 'Natural Landmark',
    description: 'A flat-topped mountain forming a prominent landmark overlooking the city of Cape Town.',
    location: { lat: -33.9628, lng: 18.4098 },
    imagePrompt: 'Table Mountain Cape Town with iconic cloud cloth, scenic landscape'
  }
];
