/**
 * Structured historical dataset for Myanmar.
 * Each era object defines a date range, map center/zoom, simplified territorial polygon,
 * historical summary, and notable cities/sites clickable on the map.
 */
const MYANMAR_ERAS = [
  {
    id: "prehistory",
    name: "Prehistory & Early Settlements",
    startYear: -800,
    endYear: -200,
    displayDates: "c. 800 BCE – 200 BCE",
    color: "#8d6e63",
    mapCenter: [21.5, 95.5],
    mapZoom: 6,
    summary:
      "Bronze and Iron Age agricultural communities emerged along the Ayeyarwady, Chindwin, and Samon river valleys, developing metallurgy, wet-rice cultivation, and regional trade networks.",
    events: [
      "Development of the Samon Valley bronze-iron culture south of Mandalay.",
      "Early megalithic burials and high-tin bronze ornament production.",
      "Establishment of overland exchange routes linking Yunnan, Assam, and Lower Myanmar."
    ],
    figures: [
      "Early agrarian and metallurgical chiefdoms (pre-literate period)"
    ],
    culture:
      "Archaeological finds at Nyaunggan and Samon sites reveal sophisticated bronze weapons, mother-goddess plaques, and carnelian bead networks.",
    imageCaption: "Placeholder: Samon Valley Bronze Artifacts & Nyaunggan Excavation",
    // Simplified illustrative zone (Irrawaddy/Chindwin core)
    territory: [
      [23.2, 94.8],
      [23.0, 96.4],
      [20.2, 96.3],
      [20.3, 94.6]
    ],
    cities: [
      {
        name: "Nyaunggan Site",
        lat: 22.41,
        lng: 95.06,
        isCapital: false,
        role: "Bronze Age Cemetery & Settlement",
        description: "One of Myanmar's key Bronze Age archaeological sites in the Chindwin valley, yielding bronze axes, pottery, and stone rings."
      },
      {
        name: "Samon Valley Settlements",
        lat: 21.15,
        lng: 96.12,
        isCapital: true,
        role: "Iron Age Cultural Hub",
        description: "Cluster of fertile valley settlements famous for high-craft iron tools and bronze ceremonial goods."
      }
    ]
  },
  {
    id: "pyu-mon",
    name: "Pyu City-States & Early Mon Polities",
    startYear: -199,
    endYear: 849,
    displayDates: "c. 200 BCE – 849 CE",
    color: "#b85d19",
    mapCenter: [19.8, 95.8],
    mapZoom: 6,
    summary:
      "Tibeto-Burman-speaking Pyu peoples founded walled, brick urban centers across the Dry Zone, while Mon-speaking polities flourished along the southern coastal plains of Thaton and Bago.",
    events: [
      "Rise of Beikthano, Halin, and Sri Ksetra with advanced water-management systems.",
      "Early adoption of Theravada and Mahayana Buddhism alongside Indic scripts.",
      "832 CE: Nanzhao raids weaken upper Pyu city-states, shifting regional power."
    ],
    figures: [
      "Vikrama Dynasty rulers of Sri Ksetra",
      "Pyu diplomatic envoys to the Tang Imperial Court (801–802 CE)"
    ],
    culture:
      "UNESCO-listed Pyu cities pioneered massive cylindrical stupas (such as Bawbawgyi), silver coinage stamped with auspicious symbols, and intricate urn inscriptions.",
    imageCaption: "Placeholder: Bawbawgyi Stupa at Sri Ksetra (Pyay)",
    territory: [
      [22.8, 94.8],
      [22.6, 96.5],
      [16.8, 97.6],
      [16.7, 94.7]
    ],
    cities: [
      {
        name: "Sri Ksetra (Thayekhittaya)",
        lat: 18.81,
        lng: 95.29,
        isCapital: true,
        role: "Largest Pyu Urban Center",
        description: "Surrounded by massive brick walls and moats near modern Pyay; a major center of Buddhist scholarship and trade."
      },
      {
        name: "Beikthano",
        lat: 20.01,
        lng: 95.38,
        isCapital: false,
        role: "Early Pyu City-State",
        description: "One of the earliest fortified urban sites in Southeast Asia, featuring monastery foundations and irrigation tanks."
      },
      {
        name: "Halin",
        lat: 22.45,
        lng: 95.82,
        isCapital: false,
        role: "Northern Pyu Center",
        description: "Known for salt production, hot springs, and early Pyu inscriptions."
      },
      {
        name: "Thaton (Suvannabhumi)",
        lat: 16.92,
        lng: 97.37,
        isCapital: false,
        role: "Early Mon Coastal Center",
        description: "Maritime trading polity in Lower Myanmar tied to early Mon Buddhist traditions."
      }
    ]
  },
  {
    id: "bagan",
    name: "Pagan (Bagan) Kingdom",
    startYear: 850,
    endYear: 1287,
    displayDates: "849 – 1287 CE",
    color: "#c59b27",
    mapCenter: [20.5, 95.5],
    mapZoom: 6,
    summary:
      "Founded as a fortified settlement on the Ayeyarwady, Bagan unified the Irrawaddy valley and coastal regions into the first empire covering most of modern Myanmar, ushering in a classical golden age.",
    events: [
      "1044–1077 CE: King Anawrahta consolidates the central plains and conquers Thaton.",
      "Over 10,000 Buddhist temples, pagodas, and monasteries constructed on the Bagan plain.",
      "1277–1287 CE: Mongol invasions under Kublai Khan fracture imperial authority."
    ],
    figures: [
      "King Anawrahta (Founder of the First Burmese Empire)",
      "King Kyansittha (Builder of Ananda Temple)",
      "Shin Arahan (Monk who helped standardize Theravada Buddhism)"
    ],
    culture:
      "Standardization of the Burmese script, monumental brick temple architecture, and mural painting flourished alongside Mon and Pali literary traditions.",
    imageCaption: "Placeholder: Ananda Temple & Plain of Bagan",
    territory: [
      [24.5, 94.2],
      [24.2, 97.2],
      [15.8, 98.2],
      [16.0, 94.2]
    ],
    cities: [
      {
        name: "Bagan (Pagan)",
        lat: 21.17,
        lng: 94.86,
        isCapital: true,
        role: "Imperial Capital",
        description: "Heart of the kingdom; over 2,200 brick monuments still survive across its arid plain."
      },
      {
        name: "Kyaukse",
        lat: 21.61,
        lng: 96.13,
        isCapital: false,
        role: "Agricultural Granary",
        description: "Irrigated rice-bowl district essential to feeding Bagan's population."
      },
      {
        name: "Bago (Pegu)",
        lat: 17.32,
        lng: 96.48,
        isCapital: false,
        role: "Southern Provincial Center",
        description: "Key Lower Myanmar river port linking Bagan to Bay of Bengal commerce."
      }
    ]
  },
  {
    id: "fragmented",
    name: "Post-Pagan Fragmentation (Ava, Hanthawaddy, Arakan, Shan)",
    startYear: 1288,
    endYear: 1530,
    displayDates: "1287 – 1531 CE",
    color: "#6a4c93",
    mapCenter: [19.8, 95.6],
    mapZoom: 6,
    summary:
      "Following Bagan's collapse, Myanmar divided into competing regional powers: Ava in Upper Myanmar, Mon-speaking Hanthawaddy in the south, Mrauk-U in Arakan, and Shan states in the hills.",
    events: [
      "1364 CE: Founding of Ava (Inwa) at the confluence of the Ayeyarwady and Myitnge rivers.",
      "1385–1424 CE: The Forty Years' War between Ava and Hanthawaddy Pegu.",
      "1430 CE: Founding of Mrauk-U, inaugurating Arakan's golden maritime era."
    ],
    figures: [
      "King Razadarit of Hanthawaddy",
      "Queen Shin Sawbu & King Dhammazedi of Pegu",
      "King Min Saw Mon of Mrauk-U"
    ],
    culture:
      "Vernacular Burmese poetry (pyo) flourished at Ava, while Hanthawaddy Bago prospered as a wealthy Indian Ocean trading hub.",
    imageCaption: "Placeholder: Mrauk-U Stone Temples & Inwa Watchtower",
    territory: [
      [23.8, 93.2],
      [23.5, 97.5],
      [16.2, 98.0],
      [16.5, 93.8]
    ],
    cities: [
      {
        name: "Inwa (Ava)",
        lat: 21.85,
        lng: 95.98,
        isCapital: true,
        role: "Upper Myanmar Capital",
        description: "Dominated Upper Myanmar politics and Burmese literature for centuries."
      },
      {
        name: "Hanthawaddy (Bago)",
        lat: 17.33,
        lng: 96.49,
        isCapital: true,
        role: "Mon Kingdom Capital",
        description: "Prosperous maritime kingdom under Razadarit, Shin Sawbu, and Dhammazedi."
      },
      {
        name: "Mrauk-U",
        lat: 20.59,
        lng: 93.19,
        isCapital: true,
        role: "Capital of Arakan (Rakhine)",
        description: "Fortified coastal capital famous for stone temples and Bay of Bengal trade."
      },
      {
        name: "Taungoo",
        lat: 18.94,
        lng: 96.43,
        isCapital: false,
        role: "Autonomous Frontier Principality",
        description: "Refuge for Burmese nobles that would soon reunify the region."
      }
    ]
  },
  {
    id: "toungoo",
    name: "Toungoo Dynasty",
    startYear: 1531,
    endYear: 1751,
    displayDates: "1531 – 1752 CE",
    color: "#9e2a2b",
    mapCenter: [19.5, 96.5],
    mapZoom: 5,
    summary:
      "Originating from Taungoo, Kings Tabinshwehti and Bayinnaung forged the largest empire in Southeast Asian history, briefly spanning from Manipur to Lan Xang and Ayutthaya, before later consolidating as the Restored Toungoo Kingdom at Ava.",
    events: [
      "1539–1555 CE: Reunification of Lower and Upper Myanmar under Tabinshwehti and Bayinnaung.",
      "1560s CE: Imperial expansion across the Shan states, Lan Na, Ayutthaya, and Laos.",
      "1599–1635 CE: Collapse of Pegu; King Anaukpetlun and Thalun rebuild the state at Ava."
    ],
    figures: [
      "King Tabinshwehti",
      "King Bayinnaung (Architect of the Second Empire)",
      "King Thalun (Reformed administration and conducted the 1635 census)"
    ],
    culture:
      "Codification of customary law (Dhammathat), administrative census-taking, and early encounters with Portuguese and Dutch traders.",
    imageCaption: "Placeholder: Kanbawzathadi Palace Reconstruction in Bago",
    territory: [
      [25.5, 93.5],
      [24.5, 100.5],
      [14.5, 99.5],
      [15.8, 94.0]
    ],
    cities: [
      {
        name: "Bago (Pegu)",
        lat: 17.33,
        lng: 96.49,
        isCapital: true,
        role: "First Toungoo Imperial Capital",
        description: "Site of Bayinnaung's grand Kanbawzathadi Palace and diplomatic center."
      },
      {
        name: "Taungoo",
        lat: 18.94,
        lng: 96.43,
        isCapital: false,
        role: "Dynastic Cradle",
        description: "Original stronghold where Mingyinyo and Tabinshwehti launched reunification."
      },
      {
        name: "Inwa (Ava)",
        lat: 21.85,
        lng: 95.98,
        isCapital: true,
        role: "Restored Toungoo Capital (from 1635)",
        description: "Inland capital chosen by King Thalun for administrative stability."
      }
    ]
  },
  {
    id: "konbaung",
    name: "Konbaung Dynasty",
    startYear: 1752,
    endYear: 1885,
    displayDates: "1752 – 1885 CE",
    color: "#b5830d",
    mapCenter: [21.5, 95.8],
    mapZoom: 6,
    summary:
      "Myanmar's last royal dynasty, founded by Alaungpaya, repelled Qing Chinese invasions, expanded into Arakan, Manipur, and Assam, and later pursued administrative modernization before falling in three Anglo-Burmese Wars.",
    events: [
      "1752–1760 CE: Alaungpaya reunifies the country and founds Yangon (1755).",
      "1824–1826 CE: First Anglo-Burmese War; Treaty of Yandabo cedes Arakan and Tenasserim.",
      "1857 CE: King Mindon builds Mandalay; 1885 Third Anglo-Burmese War ends the monarchy."
    ],
    figures: [
      "King Alaungpaya (Dynasty Founder)",
      "King Bodawpaya",
      "King Mindon & Crown Prince Kanaung (Modernizers of Mandalay)"
    ],
    culture:
      "Golden age of Burmese classical drama (Yama Zatdaw), Mandalay Palace craftsmanship, the Fifth Buddhist Council, and early printing presses.",
    imageCaption: "Placeholder: Mandalay Palace Moat & Walls (Founded 1857)",
    territory: [
      [26.2, 93.2],
      [25.5, 98.5],
      [15.5, 98.8],
      [16.0, 94.0]
    ],
    cities: [
      {
        name: "Mandalay",
        lat: 21.97,
        lng: 96.08,
        isCapital: true,
        role: "Last Royal Capital (1859–1885)",
        description: "Planned royal city at the foot of Mandalay Hill built by King Mindon."
      },
      {
        name: "Shwebo",
        lat: 22.57,
        lng: 95.70,
        isCapital: true,
        role: "Birthplace of Konbaung Dynasty",
        description: "Alaungpaya's home town and initial capital in the 1750s."
      },
      {
        name: "Amarapura",
        lat: 21.90,
        lng: 96.05,
        isCapital: false,
        role: "Former Konbaung Capital",
        description: "Capital under Bodawpaya and Bagyidaw, famous for U Bein Bridge and silk weaving."
      },
      {
        name: "Yangon (Rangoon)",
        lat: 16.80,
        lng: 96.15,
        isCapital: false,
        role: "Named by Alaungpaya (1755)",
        description: "Grew rapidly around Shwedagon Pagoda into Myanmar's primary seaport."
      }
    ]
  },
  {
    id: "colonial-wwii",
    name: "British Colonial Rule & WWII",
    startYear: 1886,
    endYear: 1947,
    displayDates: "1886 – 1947 CE",
    color: "#3d5a80",
    mapCenter: [19.5, 96.2],
    mapZoom: 6,
    summary:
      "Administered initially as a province of British India until 1937, Burma became the world's largest rice exporter while experiencing rapid demographic change, nationalist mobilization, and devastating WWII campaigns (1942–1945).",
    events: [
      "1886 CE: Annexation into British India; Frontier Areas administered separately from Ministerial Burma.",
      "1920s–1930s: University strikes, Saya San rebellion, and rise of the Dobama Asiayone (Thakin) movement.",
      "1942–1945: Japanese occupation, Burma Independence Army, and Allied reconquest."
    ],
    figures: [
      "General Aung San (Architect of Independence & Panglong Agreement)",
      "U Ottama & U Wisara (Early nationalist monks)",
      "Dr. Ba Maw"
    ],
    culture:
      "Colonial port architecture in Yangon, expansion of railways and Irrawaddy Flotilla steamers, alongside modern Burmese journalism and political literature.",
    imageCaption: "Placeholder: Secretariat Building in Yangon & WWII Burma Campaign",
    territory: [
      [28.2, 92.5],
      [27.5, 99.0],
      [10.0, 99.2],
      [16.0, 94.2]
    ],
    cities: [
      {
        name: "Yangon (Rangoon)",
        lat: 16.78,
        lng: 96.16,
        isCapital: true,
        role: "Colonial Administrative Capital",
        description: "Hub of colonial administration, trade, and the 1920/1936 student movements."
      },
      {
        name: "Panglong",
        lat: 20.89,
        lng: 97.53,
        isCapital: false,
        role: "1947 Panglong Conference Site",
        description: "Shan State town where Aung San and ethnic leaders signed the historic unity accord."
      },
      {
        name: "Maymyo (Pyin Oo Lwin)",
        lat: 22.03,
        lng: 96.46,
        isCapital: false,
        role: "Colonial Hill Station",
        description: "Summer administrative headquarters in the Shan hills."
      }
    ]
  },
  {
    id: "independence-postwar",
    name: "Independence, Parliamentary Era & Military Rule (1948–2010)",
    startYear: 1948,
    endYear: 2010,
    displayDates: "1948 – 2010 CE",
    color: "#5c677d",
    mapCenter: [19.7, 96.2],
    mapZoom: 6,
    summary:
      "Following independence on January 4, 1948, Myanmar experienced a parliamentary democracy challenged by civil insurgencies, followed by General Ne Win's 1962 coup, the 1988 pro-democracy uprising, the 2005 move of the capital to Naypyidaw, and the 2007 Saffron Revolution.",
    events: [
      "Jan 4, 1948: Independence from Britain; U Nu becomes first Prime Minister.",
      "1962: Military coup establishes the Revolutionary Council and 'Burmese Way to Socialism'.",
      "1988 & 2007: Nationwide pro-democracy protests (8888 Uprising) and monk-led demonstrations; 2005 capital relocation to Naypyidaw."
    ],
    figures: [
      "Prime Minister U Nu",
      "General Ne Win",
      "Daw Aung San Suu Kyi (Emerges as NLD leader in 1988)"
    ],
    culture:
      "Post-independence literary and film golden age in the 1950s, followed by decades of international isolation and resilient underground arts and journalism.",
    imageCaption: "Placeholder: Independence Monument (Yangon) & Naypyidaw",
    territory: [
      [28.5, 92.2],
      [27.8, 100.8],
      [10.0, 99.5],
      [16.0, 94.2]
    ],
    cities: [
      {
        name: "Yangon",
        lat: 16.80,
        lng: 96.15,
        isCapital: true,
        role: "Capital (1948–2005)",
        description: "Center of parliamentary government and the 1988 and 2007 civic movements."
      },
      {
        name: "Naypyidaw",
        lat: 19.76,
        lng: 96.07,
        isCapital: true,
        role: "Administrative Capital (from 2005)",
        description: "Purpose-built central capital inaugurated in 2005–2006."
      }
    ]
  },
  {
    id: "modern-era",
    name: "2011–2020 Reforms & 2021–Present",
    startYear: 2011,
    endYear: 2026,
    displayDates: "2011 – Present",
    color: "#2a6f97",
    mapCenter: [19.7, 96.2],
    mapZoom: 6,
    summary:
      "A decade of political liberalization, telecommunications expansion, and civilian-led governance (2011–2020) was abruptly halted by the February 2021 military takeover, sparking nationwide civil resistance and ongoing multi-front conflict.",
    events: [
      "2011–2015: Quasi-civilian reforms, lifting of media pre-censorship, and 2015 general election victory by the NLD.",
      "2017: Major humanitarian crisis in Rakhine State resulting in mass Rohingya displacement.",
      "Feb 1, 2021 – Present: Military coup d'état, Civil Disobedience Movement (CDM), and widespread armed conflict across multiple states and regions."
    ],
    figures: [
      "President U Thein Sein (2011–2016 reform administration)",
      "State Counsellor Daw Aung San Suu Kyi (2016–2021)",
      "Senior General Min Aung Hlaing & National Unity Government (NUG) leaders"
    ],
    culture:
      "Rapid digital transformation after 2013 connected Myanmar's youth to global media, contemporary art, and civic activism.",
    imageCaption: "Placeholder: Hluttaw Complex in Naypyidaw & Contemporary Yangon",
    territory: [
      [28.5, 92.2],
      [27.8, 100.8],
      [10.0, 99.5],
      [16.0, 94.2]
    ],
    cities: [
      {
        name: "Naypyidaw",
        lat: 19.76,
        lng: 96.07,
        isCapital: true,
        role: "Seat of Government",
        description: "Location of the Union Parliament (Pyidaungsu Hluttaw) and ministries."
      },
      {
        name: "Yangon",
        lat: 16.84,
        lng: 96.17,
        isCapital: false,
        role: "Commercial Metropolis",
        description: "Largest city and economic hub of modern Myanmar."
      },
      {
        name: "Mandalay",
        lat: 21.95,
        lng: 96.08,
        isCapital: false,
        role: "Upper Myanmar Hub",
        description: "Cultural capital and vital commercial link to northern trade corridors."
      }
    ]
  }
];
