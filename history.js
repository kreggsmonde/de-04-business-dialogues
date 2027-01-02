// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "Navigating the 'No': Mastering Constructive Refusals in High-Stakes Deals",
    "date": "2026-10-16T03:48:14.882148",
    "duration_sec": 1387.78,
    "duration_min": 23.13,
    "video_file": "podcast_ep1_20261016_032704.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "Die Kunst des Kompromisses: Verhandlungstaktiken für nachhaltige Partnerschaften",
    "date": "2026-10-17T11:59:09.853608",
    "duration_sec": 1358.45,
    "duration_min": 22.64,
    "video_file": "podcast_ep2_20261017_113814.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "Die Kunst der kritischen Rückmeldung: Konstruktiv führen, exzellent entwickeln",
    "date": "2026-10-18T05:59:19.295381",
    "duration_sec": 1479.79,
    "duration_min": 24.66,
    "video_file": "podcast_ep3_20261018_053635.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "Die Macht der Überzeugung: Strategien für wirkungsvolle Argumentation im Business",
    "date": "2026-10-19T06:13:47.469388",
    "duration_sec": 1481.52,
    "duration_min": 24.69,
    "video_file": "podcast_ep4_20261019_055522.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "Die Kunst der stillen Zustimmung: Nonverbale Signale im internationalen Geschäftsleben meistern",
    "date": "2026-10-20T06:07:48.199649",
    "duration_sec": 1485.17,
    "duration_min": 24.75,
    "video_file": "podcast_ep5_20261020_054655.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "Die Kunst des stillen Einwand: Subtile Stimmungsänderungen und nonverbale Signale in wichtigen Verhandlungen erkennen und steuern",
    "date": "2026-10-21T06:15:10.041008",
    "duration_sec": 1501.15,
    "duration_min": 25.02,
    "video_file": "podcast_ep6_20261021_055059.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "Die Kunst der strategischen Schweigsamkeit: Wann Reden Silber und Schweigen Gold ist",
    "date": "2026-10-22T06:18:55.468127",
    "duration_sec": 1562.83,
    "duration_min": 26.05,
    "video_file": "podcast_ep7_20261022_055348.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "Die Kunst der strategischen Antwort: Präzision und Wirkung in entscheidenden Momenten",
    "date": "2026-10-23T06:16:10.030157",
    "duration_sec": 1388.95,
    "duration_min": 23.15,
    "video_file": "podcast_ep8_20261023_055208.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "Die Kunst der strategischen Vorlage: Wie Sie Ihre Agenda proaktiv gestalten",
    "date": "2026-10-24T05:57:11.818403",
    "duration_sec": 1283.9,
    "duration_min": 21.4,
    "video_file": "podcast_ep9_20261024_053507.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "Die Kunst des strategischen Rückzugs: Wann Loslassen Stärke beweist",
    "date": "2026-10-25T06:13:40.561194",
    "duration_sec": 1467.86,
    "duration_min": 24.46,
    "video_file": "podcast_ep10_20261025_055045.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "Die Kunst der diplomatischen Eskalation: Konflikte souverän nach oben tragen",
    "date": "2026-10-26T06:19:01.236669",
    "duration_sec": 1522.8,
    "duration_min": 25.38,
    "video_file": "podcast_ep11_20261026_055333.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "Die Kunst der strategischen Unterbrechung: Klare Grenzen setzen, Gespräche lenken",
    "date": "2026-10-27T06:28:12.713781",
    "duration_sec": 1404.45,
    "duration_min": 23.41,
    "video_file": "podcast_ep12_20261027_060645.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "Die Kunst der indirekten Einflussnahme: Strategien subtiler Überzeugung im Führungsalltag",
    "date": "2026-10-29T07:05:49.054280",
    "duration_sec": 1303.8,
    "duration_min": 21.73,
    "video_file": "podcast_ep13_20261029_065204.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "Die Kunst der strategischen Allianz: Partnerschaften knüpfen und pflegen für gemeinsamen Erfolg",
    "date": "2026-10-30T07:20:09.581488",
    "duration_sec": 1473.14,
    "duration_min": 24.55,
    "video_file": "podcast_ep14_20261030_065603.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "Die Kunst der strategischen Entschuldigung: Vertrauen wiederherstellen nach Fehlern im Management",
    "date": "2026-10-31T07:10:45.109727",
    "duration_sec": 1341.36,
    "duration_min": 22.36,
    "video_file": "podcast_ep15_20261031_065008.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "Die Kunst der strategischen Geduld: Erfolg durch bewusstes Zuwarten in Verhandlungen",
    "date": "2026-11-01T07:30:19.451202",
    "duration_sec": 1389.84,
    "duration_min": 23.16,
    "video_file": "podcast_ep16_20261101_071612.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "Die Kunst des strategischen 'Nein-Sagens': Grenzen setzen, ohne zu verletzen",
    "date": "2026-11-02T07:44:40.750051",
    "duration_sec": 1437.41,
    "duration_min": 23.96,
    "video_file": "podcast_ep17_20261102_073026.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "Die Kunst der strategischen Akzeptanz: Zustimmung formell und informell meistern",
    "date": "2026-11-03T08:07:39.243565",
    "duration_sec": 1460.64,
    "duration_min": 24.34,
    "video_file": "podcast_ep18_20261103_074512.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "Die Kunst des strategischen Nachhakens: Beharrlichkeit trifft Eleganz im Geschäftsleben",
    "date": "2026-11-04T07:44:22.518266",
    "duration_sec": 1463.71,
    "duration_min": 24.4,
    "video_file": "podcast_ep19_20261104_072237.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "Die Kunst der strategischen Zugeständnisse: Souverän verhandeln, ohne zu viel zu geben",
    "date": "2026-11-05T08:10:55.196557",
    "duration_sec": 1351.82,
    "duration_min": 22.53,
    "video_file": "podcast_ep20_20261105_074915.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "Die Kunst der strategischen Informationskontrolle: Wissen als Waffe im Geschäftsleben",
    "date": "2026-11-06T08:07:20.453288",
    "duration_sec": 1372.58,
    "duration_min": 22.88,
    "video_file": "podcast_ep21_20261106_074826.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "Die Kunst der strategischen Positionierung: Ihre Agenda erfolgreich im Top-Management platzieren",
    "date": "2026-11-07T07:15:59.772473",
    "duration_sec": 1370.73,
    "duration_min": 22.85,
    "video_file": "podcast_ep22_20261107_065611.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "Die Kunst der strategischen Distanzierung: Emotionen managen und professionelle Grenzen wahren",
    "date": "2026-11-08T07:24:33.323204",
    "duration_sec": 1366.2,
    "duration_min": 22.77,
    "video_file": "podcast_ep23_20261108_070250.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "Die Kunst der strategischen Annahme: Erfolgreiche Positionierung durch geschicktes Ja-Sagen",
    "date": "2026-11-09T08:08:56.652053",
    "duration_sec": 1366.87,
    "duration_min": 22.78,
    "video_file": "podcast_ep24_20261109_074811.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "Die Kunst der strategischen Agenda-Umleitung: Wenn Pläne scheitern, wie Sie das Ruder herumreißen",
    "date": "2026-11-10T08:21:08.327000",
    "duration_sec": 1290.07,
    "duration_min": 21.5,
    "video_file": "podcast_ep25_20261110_080818.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "Die Kunst des strategischen Nachgebens: Wann Zurückhaltung zum Sieg führt",
    "date": "2026-11-11T07:55:49.530437",
    "duration_sec": 1365.93,
    "duration_min": 22.77,
    "video_file": "podcast_ep26_20261111_073813.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "Die Kunst des strategischen Schweigens: Die Macht der Pause in entscheidenden Momenten",
    "date": "2026-11-12T08:19:19.788409",
    "duration_sec": 1434.79,
    "duration_min": 23.91,
    "video_file": "podcast_ep27_20261112_080457.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "Die Kunst des strategischen Vorbehalts: Zustimmung mit Hintertür",
    "date": "2026-11-13T07:57:48.729614",
    "duration_sec": 1446.77,
    "duration_min": 24.11,
    "video_file": "podcast_ep28_20261113_074307.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "Die Kunst der strategischen Lücke: Unsicherheit als Verhandlungsinstrument meistern",
    "date": "2026-11-14T07:42:43.430551",
    "duration_sec": 1316.97,
    "duration_min": 21.95,
    "video_file": "podcast_ep29_20261114_072909.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "Die Kunst der diplomatischen Abweichung: Wie Sie Ziele neu definieren, ohne das Vertrauen zu verlieren",
    "date": "2026-11-15T07:58:10.547284",
    "duration_sec": 1367.11,
    "duration_min": 22.79,
    "video_file": "podcast_ep30_20261115_074202.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "Die Kunst der strategischen Brückenbauer: Konflikte in Meetings deeskalieren und Konsens schaffen",
    "date": "2026-11-16T08:08:26.664107",
    "duration_sec": 1306.85,
    "duration_min": 21.78,
    "video_file": "podcast_ep31_20261116_074720.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "Die Kunst der strategischen Neuausrichtung: Flexibel auf Kursänderungen im Top-Management reagieren",
    "date": "2026-11-17T09:16:23.171912",
    "duration_sec": 1282.65,
    "duration_min": 21.38,
    "video_file": "podcast_ep32_20261117_085620.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "Die Kunst der strategischen Neuverhandlung: Wenn das erste 'Ja' zum neuen Ausgangspunkt wird",
    "date": "2026-11-18T08:35:32.428893",
    "duration_sec": 1440.45,
    "duration_min": 24.01,
    "video_file": "podcast_ep33_20261118_082117.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "Die Kunst der strategischen Vorwarnung: Krisenkommunikation im Top-Management meistern",
    "date": "2026-11-19T08:53:06.568846",
    "duration_sec": 1357.25,
    "duration_min": 22.62,
    "video_file": "podcast_ep34_20261119_083602.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "Die Kunst der strategischen Informationsstreuung: Gezieltes Teilen von Wissen im Top-Management",
    "date": "2026-11-20T08:33:33.558711",
    "duration_sec": 1444.51,
    "duration_min": 24.08,
    "video_file": "podcast_ep35_20261120_081502.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "Die Kunst der strategischen Umdeutung: Positive Narrative im Krisenmanagement etablieren",
    "date": "2026-11-21T08:27:16.858649",
    "duration_sec": 1412.49,
    "duration_min": 23.54,
    "video_file": "podcast_ep36_20261121_080906.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "Die Kunst der strategischen Einladung: Wie Sie Stakeholder proaktiv ins Boot holen",
    "date": "2026-11-22T08:10:25.375303",
    "duration_sec": 1362.98,
    "duration_min": 22.72,
    "video_file": "podcast_ep37_20261122_075324.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 38,
    "topic": "Die Kunst der strategischen Informationsasymmetrie: Wissen als Machtinstrument im Top-Management",
    "date": "2026-11-23T09:05:06.164067",
    "duration_sec": 1338.38,
    "duration_min": 22.31,
    "video_file": "podcast_ep38_20261123_084738.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "Die Kunst der strategischen Stille: Die Macht des Nicht-Sagens im Top-Management",
    "date": "2026-11-24T11:03:11.576618",
    "duration_sec": 1391.49,
    "duration_min": 23.19,
    "video_file": "podcast_ep39_20261124_104628.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "Die Kunst der strategischen Kurskorrektur: Wie Sie mit unerwarteten Wendungen souverän umgehen",
    "date": "2026-11-25T09:57:38.567138",
    "duration_sec": 1237.82,
    "duration_min": 20.63,
    "video_file": "podcast_ep40_20261125_094201.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 41,
    "topic": "Die Kunst der strategischen Lösungsfindung: Unerwartete Probleme in Erfolge verwandeln",
    "date": "2026-11-26T09:39:51.530698",
    "duration_sec": 1344.12,
    "duration_min": 22.4,
    "video_file": "podcast_ep41_20261126_091741.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "Die Kunst der strategischen Eskalation: Wann und wie man Probleme nach oben trägt",
    "date": "2026-11-27T09:51:06.062132",
    "duration_sec": 1411.82,
    "duration_min": 23.53,
    "video_file": "podcast_ep42_20261127_093242.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 43,
    "topic": "Die Kunst der strategischen Projektion: Zukunftsbilder entwerfen und Stakeholder überzeugen",
    "date": "2026-11-28T08:59:18.569633",
    "duration_sec": 1449.36,
    "duration_min": 24.16,
    "video_file": "podcast_ep43_20261128_084601.mp4",
    "platform": "None"
  },
  {
    "episode": 44,
    "topic": "Die Kunst der strategischen Brückenbildung: Konsens über Abgründe hinweg schaffen",
    "date": "2026-11-29T08:45:12.537067",
    "duration_sec": 1308.58,
    "duration_min": 21.81,
    "video_file": "podcast_ep44_20261129_082926.mp4",
    "platform": "None"
  },
  {
    "episode": 45,
    "topic": "Die Kunst der strategischen Allianzen: Partnerschaften schmieden und nutzen für maximalen Einfluss",
    "date": "2026-11-30T09:58:55.469338",
    "duration_sec": 1328.28,
    "duration_min": 22.14,
    "video_file": "podcast_ep45_20261130_093829.mp4",
    "platform": "None"
  },
  {
    "episode": 46,
    "topic": "Die Kunst der strategischen Agenda-Verschiebung: Den Kurs diskret neu definieren",
    "date": "2026-12-01T17:36:00.962863",
    "duration_sec": 1378.25,
    "duration_min": 22.97,
    "video_file": "podcast_ep46_20261201_171914.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "Die Kunst der strategischen Subtext-Entschlüsselung: Verborgene Botschaften im Top-Management erkennen",
    "date": "2026-12-02T22:56:17.875736",
    "duration_sec": 1454.57,
    "duration_min": 24.24,
    "video_file": "podcast_ep47_20261202_223312.mp4",
    "platform": "None"
  },
  {
    "episode": 48,
    "topic": "The High-Stakes Negotiation Playbook",
    "date": "2026-12-04T02:13:45.855749",
    "duration_sec": 1540.94,
    "duration_min": 25.68,
    "video_file": "podcast_ep48_20261204_015253.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "Die Kunst der strategischen Rückendeckung: Wie Sie Verbündete im Top-Management gewinnen und sichern",
    "date": "2026-12-05T09:10:40.560184",
    "duration_sec": 1440.55,
    "duration_min": 24.01,
    "video_file": "podcast_ep49_20261205_085422.mp4",
    "platform": "None"
  },
  {
    "episode": 50,
    "topic": "Die Kunst der strategischen Symbiose: Win-Win-Situationen im Machtkampf schaffen",
    "date": "2026-12-06T09:00:46.837424",
    "duration_sec": 1314.74,
    "duration_min": 21.91,
    "video_file": "podcast_ep50_20261206_083952.mp4",
    "platform": "None"
  },
  {
    "episode": 51,
    "topic": "Die Kunst der strategischen Nicht-Verhandlung: Wann Schweigen und Abwarten Gold wert ist",
    "date": "2026-12-07T09:53:37.127234",
    "duration_sec": 1258.1,
    "duration_min": 20.97,
    "video_file": "podcast_ep51_20261207_093752.mp4",
    "platform": "None"
  },
  {
    "episode": 52,
    "topic": "Die Kunst der strategischen Rückeroberung: Verlorenes Terrain im Projekt zurückgewinnen",
    "date": "2026-12-08T11:58:52.605847",
    "duration_sec": 1468.22,
    "duration_min": 24.47,
    "video_file": "podcast_ep52_20261208_114520.mp4",
    "platform": "None"
  },
  {
    "episode": 53,
    "topic": "Die Kunst der strategischen Einflussnahme: Überzeugungskraft jenseits der Hierarchie",
    "date": "2026-12-09T12:50:29.706402",
    "duration_sec": 1371.86,
    "duration_min": 22.86,
    "video_file": "podcast_ep53_20261209_122936.mp4",
    "platform": "None"
  },
  {
    "episode": 54,
    "topic": "Die Kunst der strategischen Informationsbremse: Wann weniger Wissen mehr Macht bedeutet",
    "date": "2026-12-10T15:24:21.503592",
    "duration_sec": 1320.19,
    "duration_min": 22.0,
    "video_file": "podcast_ep54_20261210_151123.mp4",
    "platform": "None"
  },
  {
    "episode": 55,
    "topic": "Die Kunst der strategischen Vorwärtsverteidigung: Proaktives Krisenmanagement in der Chefetage",
    "date": "2026-12-11T16:32:13.865538",
    "duration_sec": 1481.88,
    "duration_min": 24.7,
    "video_file": "podcast_ep55_20261211_161342.mp4",
    "platform": "None"
  },
  {
    "episode": 56,
    "topic": "Die Kunst der strategischen Ankündigung: Souveränität in der Kommunikation von Veränderungen",
    "date": "2026-12-12T15:51:03.682132",
    "duration_sec": 1435.56,
    "duration_min": 23.93,
    "video_file": "podcast_ep56_20261212_152906.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "Die Kunst der strategischen Ankersetzung: Wie Sie Erwartungen im Vorfeld steuern",
    "date": "2026-12-13T14:30:32.403819",
    "duration_sec": 1404.6,
    "duration_min": 23.41,
    "video_file": "podcast_ep57_20261213_141639.mp4",
    "platform": "None"
  },
  {
    "episode": 58,
    "topic": "Die Kunst der strategischen Einhegung: Grenzen setzen im Dialog ohne zu verletzen",
    "date": "2026-12-14T15:42:53.217091",
    "duration_sec": 1382.57,
    "duration_min": 23.04,
    "video_file": "podcast_ep58_20261214_152553.mp4",
    "platform": "None"
  },
  {
    "episode": 59,
    "topic": "Die Kunst der strategischen Agenda-Moderation: Den Diskurs im Top-Management lenken",
    "date": "2026-12-15T20:26:03.445662",
    "duration_sec": 1425.12,
    "duration_min": 23.75,
    "video_file": "podcast_ep59_20261215_200806.mp4",
    "platform": "None"
  },
  {
    "episode": 60,
    "topic": "Die Kunst der strategischen Impulsgebung: Subtile Impulse zur Lenkung von Top-Management-Diskussionen",
    "date": "2026-12-16T12:29:40.498822",
    "duration_sec": 1384.46,
    "duration_min": 23.07,
    "video_file": "podcast_ep60_20261216_121124.mp4",
    "platform": "None"
  },
  {
    "episode": 61,
    "topic": "Die Kunst der strategischen Reflexion: Aus Fehlern lernen und Innovationen im Top-Management fördern",
    "date": "2026-12-17T07:20:33.555615",
    "duration_sec": 1416.45,
    "duration_min": 23.61,
    "video_file": "podcast_ep61_20261217_065933.mp4",
    "platform": "None"
  },
  {
    "episode": 62,
    "topic": "Die Kunst der strategischen Nachverhandlung: Wenn das Erreichte nur der Anfang ist",
    "date": "2026-12-18T06:43:12.647874",
    "duration_sec": 1347.0,
    "duration_min": 22.45,
    "video_file": "podcast_ep62_20261218_062253.mp4",
    "platform": "None"
  },
  {
    "episode": 63,
    "topic": "Die Kunst der strategischen Informationsfilterung: Relevanz im Informationsüberfluss neu definieren",
    "date": "2026-12-19T06:18:29.137996",
    "duration_sec": 1381.15,
    "duration_min": 23.02,
    "video_file": "podcast_ep63_20261219_060030.mp4",
    "platform": "None"
  },
  {
    "episode": 64,
    "topic": "Executive Presentations That Command the Room",
    "date": "2026-12-20T06:15:20.200728",
    "duration_sec": 1546.27,
    "duration_min": 25.77,
    "video_file": "podcast_ep64_20261220_055855.mp4",
    "platform": "None"
  },
  {
    "episode": 65,
    "topic": "Navigating Office Politics and Difficult Bosses",
    "date": "2026-12-21T07:16:45.400486",
    "duration_sec": 1548.34,
    "duration_min": 25.81,
    "video_file": "podcast_ep65_20261221_070037.mp4",
    "platform": "None"
  },
  {
    "episode": 66,
    "topic": "Die Kunst der strategischen Abgrenzung: Grenzen setzen im Top-Management ohne Gesichtsverlust",
    "date": "2026-12-22T07:39:14.192043",
    "duration_sec": 1332.89,
    "duration_min": 22.21,
    "video_file": "podcast_ep66_20261222_072603.mp4",
    "platform": "None"
  },
  {
    "episode": 67,
    "topic": "Die Kunst der strategischen Gegenfrage: Souveränität im Verhör der Chefetage meistern",
    "date": "2026-12-23T07:15:37.799665",
    "duration_sec": 1380.96,
    "duration_min": 23.02,
    "video_file": "podcast_ep67_20261223_065850.mp4",
    "platform": "None"
  },
  {
    "episode": 68,
    "topic": "Die Kunst der strategischen Gegenofferte: Den Spieß im Verhandlungsraum umdrehen",
    "date": "2026-12-24T07:31:16.273991",
    "duration_sec": 1373.04,
    "duration_min": 22.88,
    "video_file": "podcast_ep68_20261224_071239.mp4",
    "platform": "None"
  },
  {
    "episode": 69,
    "topic": "Die Kunst der strategischen Vorstoßentscheidung: Wann und wie man die Initiative ergreift",
    "date": "2026-12-25T07:50:54.652657",
    "duration_sec": 1310.26,
    "duration_min": 21.84,
    "video_file": "podcast_ep69_20261225_073048.mp4",
    "platform": "None"
  },
  {
    "episode": 70,
    "topic": "Die Kunst der strategischen Stille: Wann Zurückhaltung mehr Einfluss bringt als Worte",
    "date": "2026-12-26T07:26:27.332338",
    "duration_sec": 1498.82,
    "duration_min": 24.98,
    "video_file": "podcast_ep70_20261226_070459.mp4",
    "platform": "None"
  },
  {
    "episode": 71,
    "topic": "Die Kunst der strategischen Implikationsprüfung: Risiken und Chancen hinter formellen Anfragen erkennen",
    "date": "2026-12-27T07:09:29.463154",
    "duration_sec": 1305.19,
    "duration_min": 21.75,
    "video_file": "podcast_ep71_20261227_065652.mp4",
    "platform": "None"
  },
  {
    "episode": 72,
    "topic": "Die Kunst der strategischen Falltür: Unerwartete Wendungen im Management-Dialog meistern",
    "date": "2026-12-28T08:14:30.746088",
    "duration_sec": 1385.4,
    "duration_min": 23.09,
    "video_file": "podcast_ep72_20261228_075311.mp4",
    "platform": "None"
  },
  {
    "episode": 73,
    "topic": "Die Kunst der strategischen Antizipation: Zukünftige Herausforderungen im Management voraussehen und gestalten",
    "date": "2026-12-29T08:13:10.028493",
    "duration_sec": 1460.59,
    "duration_min": 24.34,
    "video_file": "podcast_ep73_20261229_075844.mp4",
    "platform": "None"
  },
  {
    "episode": 74,
    "topic": "Die Kunst der strategischen Projektübernahme: Souveräner Übergang und Neuausrichtung kritischer Initiativen",
    "date": "2026-12-30T08:04:30.649222",
    "duration_sec": 1321.39,
    "duration_min": 22.02,
    "video_file": "podcast_ep74_20261230_074511.mp4",
    "platform": "None"
  },
  {
    "episode": 75,
    "topic": "Die Kunst der strategischen Ausweichmanöver: Souveränität in heiklen Führungssituationen",
    "date": "2026-12-31T08:08:26.669165",
    "duration_sec": 1573.49,
    "duration_min": 26.22,
    "video_file": "podcast_ep75_20261231_074804.mp4",
    "platform": "None"
  },
  {
    "episode": 76,
    "topic": "Die Kunst der strategischen Informations-Selektion: Der wertvollste Rohstoff im Top-Management",
    "date": "2027-01-01T08:19:51.445962",
    "duration_sec": 1466.23,
    "duration_min": 24.44,
    "video_file": "podcast_ep76_20270101_075842.mp4",
    "platform": "None"
  },
  {
    "episode": 77,
    "topic": "Die Kunst der strategischen Rückversicherung: Vertrauen aufbauen und Absicherung in entscheidenden Momenten schaffen",
    "date": "2027-01-02T07:57:38.254782",
    "duration_sec": 1507.17,
    "duration_min": 25.12,
    "video_file": "podcast_ep77_20270102_073747.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
