(function () {
  "use strict";

  let currentLang = "fr";
  let announcementData = null;

  /* 1. Lightweight FR / EN Translations */
  const i18n = {
    en: {
      skip: "Skip to main content",
      brandSub: "Carpentras • Since 2013",
      navAbout: "About",
      navMenu: "Menu",
      navGallery: "Gallery",
      navHours: "Hours & Access",
      navReviews: "Reviews",
      bookShort: "Book",
      bookOnline: "Book online",
      bookTable: "Book a table",
      viewMenu: "Explore the menu",
      heroBadge: "Italian Restaurant & Pizzeria • Carpentras",
      heroTitle: "All of Italy,<br>in a cozy spot",
      heroLead: "Established in Carpentras since 2013, Little Italy serves simple, authentic Italian cuisine: homemade fresh pasta, pizzas, risotti, and desserts cooked to order with fresh ingredients.",
      serviceMode: "Dine-in or takeaway (no delivery)",
      aboutCaption: "<strong>Our dining room in Carpentras</strong> — Warm atmosphere, cooked to order for dine-in or takeaway.",
      aboutEyebrow: "Our story",
      aboutTitle: "Authentic Italian cuisine, cooked to order",
      aboutText: "At Little Italy, every dish celebrates genuine Italian flavors: carefully selected ingredients, homemade fresh pasta and desserts, served in a friendly atmosphere.",
      feat1Title: "High-quality ingredients",
      feat1Desc: "Fresh produce and authentic Italian specialties selected with care.",
      feat2Title: "Homemade & cooked to order",
      feat2Desc: "Fresh pasta, bruschettas, pizzas, and risotti prepared on the spot.",
      feat3Title: "Homemade desserts",
      feat3Desc: "Amaretto tiramisu, citrus panna cotta, Piedmontese bunet & chocolate fondant.",
      feat4Title: "Great value for money",
      feat4Desc: "Generous, approachable Italian cooking for every appetite.",
      feat5Title: "Attentive service",
      feat5Desc: "A warm welcome and genuine care for every guest.",
      feat6Title: "Dine-in or takeaway",
      feat6Desc: "Enjoy in our dining room or take home (no delivery service).",
      menuEyebrow: "The Menu",
      menuTitle: "Our Italian specialties",
      menuLead: "Every dish is freshly cooked to order with quality ingredients.",
      tabEntrees: "Starters & Bruschettas",
      tabPates: "Fresh Pasta",
      tabRisotti: "Risotti",
      tabPizzas: "31 cm Pizzas",
      tabDesserts: "Desserts & Ice Cream",
      tabBoissons: "Drinks & Wines",
      titlePates: "Homemade Fresh Pasta",
      titlePizzas: "31 cm Pizzas",
      titleDesserts: "Homemade Desserts",
      titleBoissons: "Drinks & Italian Wines",
      filterAll: "All",
      filterVeg: "Vegetarian",
      filterTruffe: "Truffle",
      filterFav: "House favorites",
      printMenu: "Print / PDF",
      menuEmpty: "No dishes match your search or filter.",
      noteEntrees: "Toasted bread generously topped, oven-gratinated and served with fresh arugula.",
      notePates: "All our pasta is fresh, homemade, and cooked to order.",
      noteRisotti: "Creamy risotti prepared to order following Italian tradition.",
      notePizzas: "On request, the pizza base (crème fraîche or tomato sauce) can be swapped at no extra charge.",
      subGlaces: "Ice Cream",
      noteGlaces: "Available flavors: vanilla, strawberry, chocolate, coffee, lemon.",
      subSofts: "Soft Drinks & Italian Beer",
      subHot: "Hot Drinks",
      subAperitifs: "Aperitifs & Digestifs",
      subVins: "Italian Wines",
      wineCol: "Wine",
      bottleCol: "Bottle 75cl",
      pitcher50Col: "Pitcher 50cl",
      pitcher25Col: "Pitcher 25cl",
      glassCol: "Glass 12.5cl",
      alcoholWarn: "Alcohol abuse is dangerous for your health, please consume in moderation.",
      paymentNote: "<strong>Payment methods:</strong> Bank cards (CB, Visa, Mastercard) and cash accepted. Checks and meal vouchers (Titres-Restaurant) are not accepted.",
      originalMenuLabel: "View the original French menu pages (click to enlarge):",
      galleryEyebrow: "Gallery",
      galleryTitle: "Our dishes & dining room",
      galleryLead: "A glimpse of our freshly prepared Italian specialties and our cozy dining room in Carpentras.",
      galleryFeatured: "Signature dishes",
      galleryMoreDishes: "More specialties",
      galleryRoom: "The restaurant",
      infoEyebrow: "Practical info",
      infoTitle: "Opening Hours & Access",
      infoLead: "Find us in Carpentras, for dine-in or takeaway.",
      hoursHeading: "Opening Hours",
      dayMon: "Monday",
      dayTue: "Tuesday",
      dayWed: "Wednesday",
      dayThu: "Thursday",
      dayFri: "Friday",
      daySat: "Saturday",
      daySun: "Sunday",
      closed: "Closed",
      labelAddress: "Address:",
      labelPhone: "Phone:",
      labelServices: "Services:",
      servicesVal: "Dine-in or takeaway • No delivery",
      copyAddress: "Copy",
      callBtn: "Call",
      directionsBtn: "Directions",
      openMaps: "Open in Google Maps →",
      storefrontTitle: "Easy to spot on Avenue Pétrarque",
      storefrontDesc: "Our corner storefront is at 58 Avenue Pétrarque, steps from Carpentras historic center.",
      hl1Title: "Fresh pasta & homemade desserts",
      hl1Desc: "Cooked to order with fresh Italian ingredients, from fresh pasta to homemade tiramisu.",
      hl2Title: "Warm hospitality",
      hl2Desc: "A friendly dining room and attentive team serving Carpentras since 2013.",
      hl3Title: "Generous & approachable",
      hl3Desc: "31 cm pizzas starting at €6.50 and truffle specialties, dine-in or takeaway.",
      reviewsTitle: "Share your review of Little Italy",
      reviewsText: "Your feedback means a lot to us and helps us keep improving. Take a moment to share your experience on your favorite platform.",
      revGoogle: "Google Reviews",
      revTripAdvisor: "TripAdvisor",
      revFacebook: "Facebook Page",
      awardPill: "Restaurant Guru 2026 • Best Italian Restaurant in Carpentras",
      awardZoom: "Enlarge certificate",
      footerTagline: "All of Italy in a cozy spot. Italian restaurant & pizzeria in Carpentras since 2013.",
      footerNav: "Navigation",
      footerFollow: "Follow us",
      footerRights: "© Little Italy Carpentras — All rights reserved.",
      footerPayment: "Dine-in or takeaway • Checks & meal vouchers not accepted",
      bookEyebrow: "Reservations",
      bookTitle: "Book a table",
      bookLead: "Send your request in seconds — we'll confirm your table by email shortly. For groups of more than 8 guests, please call 04 90 28 18 62.",
      fieldDate: "Date",
      fieldTime: "Time",
      fieldGuests: "Guests",
      fieldName: "Full name",
      fieldPhone: "Phone",
      fieldEmail: "Email",
      fieldNotes: "Message or special request (optional)",
      bookSubmit: "Send request",
      bookPhoneAlt: "Same-day or 8+ guests: <a href=\"tel:+33490281862\">04 90 28 18 62</a>",
    },
    it: {
      skip: "Vai al contenuto principale",
      brandSub: "Carpentras • Dal 2013",
      navAbout: "Chi siamo",
      navMenu: "Il Menu",
      navGallery: "Galleria",
      navHours: "Orari e Dove siamo",
      navReviews: "Recensioni",
      bookShort: "Prenota",
      bookOnline: "Prenota online",
      bookTable: "Prenota un tavolo",
      viewMenu: "Scopri il menu",
      heroBadge: "Ristorante Pizzeria Italiano • Carpentras",
      heroTitle: "Tutta l’Italia,<br>in piccolo",
      heroLead: "A Carpentras dal 2013, Little Italy propone una cucina italiana semplice e autentica: pasta fresca fatta in casa, pizze, risotti e dolci preparati al momento con ingredienti freschi.",
      serviceMode: "Al tavolo o da asporto (nessuna consegna)",
      aboutCaption: "<strong>La nostra sala a Carpentras</strong> — Atmosfera accogliente, cucina preparata al momento al tavolo o da asporto.",
      aboutEyebrow: "La nostra casa",
      aboutTitle: "Cucina tipica italiana, preparata al momento",
      aboutText: "Da Little Italy ogni piatto celebra i veri sapori dell’Italia: ingredienti selezionati con cura, pasta fresca e dolci fatti in casa, serviti in un’atmosfera familiare.",
      feat1Title: "Ingredienti di alta qualità",
      feat1Desc: "Prodotti freschi e specialità italiane selezionati con cura.",
      feat2Title: "Fatto in casa & al momento",
      feat2Desc: "Pasta fresca, bruschette, pizze e risotti cucinati sul momento.",
      feat3Title: "Dolci fatti in casa",
      feat3Desc: "Tiramisù all’Amaretto, panna cotta agli agrumi, bunet e tortino al cioccolato.",
      feat4Title: "Ottimo rapporto qualità-prezzo",
      feat4Desc: "Una cucina generosa e accessibile per tutti i gusti.",
      feat5Title: "Servizio attento",
      feat5Desc: "Grande attenzione all’accoglienza e alla cura dei nostri ospiti.",
      feat6Title: "Al tavolo o da asporto",
      feat6Desc: "Gusta in sala o porta a casa (servizio consegna non disponibile).",
      menuEyebrow: "Il Menu",
      menuTitle: "Le nostre specialità italiane",
      menuLead: "Tutti i nostri piatti sono preparati al momento con prodotti freschi.",
      tabEntrees: "Antipasti & Bruschette",
      tabPates: "Pasta Fresca",
      tabRisotti: "Risotti",
      tabPizzas: "Pizze Ø 31 cm",
      tabDesserts: "Dolci & Gelati",
      tabBoissons: "Bevande & Vini",
      titlePates: "Pasta Fresca Fatta in Casa",
      titlePizzas: "Pizze Ø 31 cm",
      titleDesserts: "Dolci Fatti in Casa",
      titleBoissons: "Bevande & Vini Italiani",
      filterAll: "Tutto",
      filterVeg: "Vegetariano",
      filterTruffe: "Al tartufo",
      filterFav: "Consigliati",
      printMenu: "Stampa / PDF",
      menuEmpty: "Nessun piatto corrisponde alla tua ricerca.",
      noteEntrees: "Pane tostato generosamente farcito, gratinato al forno e servito con rucola fresca.",
      notePates: "Tutta la nostra pasta è fresca, fatta in casa e cucinata al momento.",
      noteRisotti: "Risotti cremosi preparati al momento secondo la tradizione italiana.",
      notePizzas: "Su richiesta, la base della pizza (panna o salsa di pomodoro) può essere modificata senza supplemento.",
      subGlaces: "Gelati",
      noteGlaces: "Gusti disponibili: vaniglia, fragola, cioccolato, caffè, limone.",
      subSofts: "Bibite & Birre Italiane",
      subHot: "Bevande calde",
      subAperitifs: "Aperitivi & Digestivi",
      subVins: "Vini Italiani",
      wineCol: "Vino",
      bottleCol: "Bottiglia 75cl",
      pitcher50Col: "Caraffa 50cl",
      pitcher25Col: "Caraffa 25cl",
      glassCol: "Calice 12,5cl",
      alcoholWarn: "L’abuso di alcol è pericoloso per la salute, consumare con moderazione.",
      paymentNote: "<strong>Metodi di pagamento:</strong> Carte bancarie (CB, Visa, Mastercard) e contanti accettati. Assegni e buoni pasto (Titres-Restaurant) non accettati.",
      originalMenuLabel: "Consulta le pagine originali del menu (clicca per ingrandire):",
      galleryEyebrow: "Galleria",
      galleryTitle: "I nostri piatti & la sala",
      galleryLead: "Uno sguardo alle nostre specialità preparate al momento e alla nostra sala accogliente a Carpentras.",
      galleryFeatured: "I nostri piatti simbolo",
      galleryMoreDishes: "Altre specialità",
      galleryRoom: "Il ristorante",
      infoEyebrow: "Info pratiche",
      infoTitle: "Orari di apertura & Dove siamo",
      infoLead: "Vieni a trovarci nel cuore di Carpentras, al tavolo o da asporto.",
      hoursHeading: "Orari",
      dayMon: "Lunedì",
      dayTue: "Martedì",
      dayWed: "Mercoledì",
      dayThu: "Giovedì",
      dayFri: "Venerdì",
      daySat: "Sabato",
      daySun: "Domenica",
      closed: "Chiuso",
      labelAddress: "Indirizzo:",
      labelPhone: "Telefono:",
      labelServices: "Servizi:",
      servicesVal: "Al tavolo o da asporto • Nessuna consegna",
      copyAddress: "Copia",
      callBtn: "Chiama",
      directionsBtn: "Indicazioni",
      openMaps: "Apri in Google Maps →",
      storefrontTitle: "Trova facilmente l’ingresso",
      storefrontDesc: "La nostra vetrina d’angolo si trova al 58 Avenue Pétrarque, a due passi dal centro storico di Carpentras.",
      hl1Title: "Pasta fresca & dolci fatti in casa",
      hl1Desc: "Piatti cucinati al momento con ingredienti italiani freschi, dalla pasta fresca al tiramisù.",
      hl2Title: "Accoglienza familiare",
      hl2Desc: "Una sala calda e un servizio attento per un vero momento all’italiana dal 2013.",
      hl3Title: "Generoso & accessibile",
      hl3Desc: "Pizze Ø 31 cm da 6,50 € e specialità al tartufo, al tavolo o da asporto.",
      reviewsTitle: "Lascia la tua recensione su Little Italy",
      reviewsText: "Le vostre opinioni sono preziose per migliorare ogni giorno. Dedicateci un momento sulla vostra piattaforma preferita.",
      revGoogle: "Recensioni Google",
      revTripAdvisor: "TripAdvisor",
      revFacebook: "Pagina Facebook",
      awardPill: "Restaurant Guru 2026 • Miglior Ristorante Italiano a Carpentras",
      awardZoom: "Ingrandisci certificato",
      footerTagline: "Tutta l’Italia in piccolo. Ristorante pizzeria italiano a Carpentras dal 2013.",
      footerNav: "Navigazione",
      footerFollow: "Seguici",
      footerRights: "© Little Italy Carpentras — Tutti i diritti riservati.",
      footerPayment: "Al tavolo o da asporto • Assegni e buoni pasto non accettati",
      bookEyebrow: "Prenotazioni",
      bookTitle: "Prenota un tavolo",
      bookLead: "Invia la tua richiesta in pochi secondi — ti confermeremo il tavolo via e-mail. Per gruppi oltre 8 persone, chiama lo 04 90 28 18 62.",
      fieldDate: "Data",
      fieldTime: "Orario",
      fieldGuests: "Persone",
      fieldName: "Nome e cognome",
      fieldPhone: "Telefono",
      fieldEmail: "E-mail",
      fieldNotes: "Note o richieste particolari (facoltativo)",
      bookSubmit: "Invia richiesta",
      bookPhoneAlt: "Per oggi o +8 pers.: <a href=\"tel:+33490281862\">04 90 28 18 62</a>",
    },
  };

  // English menu translations (names, descriptions, badges, wines, gallery captions)
  const menuEnNames = {
    "Petite assiette de salade roquette": "Small Arugula Salad",
    "Bruschetta tomates, mozzarella": "Tomato & Mozzarella Bruschetta",
    "Bruschetta aux légumes": "Vegetable Bruschetta",
    "Bruschetta avec mortadella": "Mortadella Bruschetta",
    "Bruschetta chèvre et chorizo": "Goat Cheese & Chorizo Bruschetta",
    "Bruschetta aux champignons, jambon et gorgonzola": "Mushroom, Ham & Gorgonzola Bruschetta",
    "Bruschetta au saumon": "Salmon Bruschetta",
    "Bruschetta aux fromages italiens": "Italian Cheeses Bruschetta",
    "Bruschetta au magret": "Smoked Duck Breast Bruschetta",
    "Bruschetta à la truffe et jambon cru": "Truffle & Cured Ham Bruschetta",
    "Pâtes avec chorizo": "Pasta with Chorizo",
    "Pâtes primavera": "Pasta Primavera",
    "Pâtes aux anchois": "Pasta with Anchovies",
    "Pâtes aux fromages italiens": "Four Italian Cheeses Pasta",
    "Pâtes à la méditerranéenne": "Mediterranean Pasta",
    "Pâtes ortolana": "Pasta Ortolana",
    "Pâtes à la forestiera": "Pasta alla Forestiera",
    "Pâtes Parma": "Pasta Parma",
    "Pâtes saumon, courgettes et pistaches": "Salmon, Zucchini & Pistachio Pasta",
    "Pâtes à la matesina": "Pasta alla Matesina",
    "Pâtes à la truffe": "Truffle Pasta",
    "Pâtes tartufata": "Pasta Tartufata",
    "Risotto aux légumes": "Vegetable Risotto",
    "Risotto magret de canard fumé et champignons": "Smoked Duck Breast & Mushroom Risotto",
    "Risotto au saumon et anchois": "Salmon & Anchovy Risotto",
    "Risotto speck et gorgonzola": "Speck & Gorgonzola Risotto",
    "Risotto à la truffe": "Truffle Risotto",
    "Pizza Jambon": "Ham Pizza",
    "Pizza Champignons et Jambon": "Mushroom & Ham Pizza",
    "Pizza Végétarienne": "Vegetarian Pizza",
    "Pizza Trois Fromages": "Three Cheese Pizza",
    "Pizza Roquette": "Arugula & Parma Ham Pizza (Roquette)",
    "Pizza 3 Viandes": "Three Meats Pizza",
    "Pizza Saumon": "Smoked Salmon Pizza",
    "Pizza au magret": "Smoked Duck Breast Pizza",
    "Pizza à la truffe": "Truffle Pizza",
    "Panna Cotta à l’ancienne": "Traditional Panna Cotta",
    "Fondant au chocolat à la noisette": "Hazelnut Chocolate Fondant",
    "Assiette de fromages italiens": "Italian Cheese Plate",
    "Coupe de glace 2 boules": "2-Scoop Ice Cream Sundae",
    "Coupe de glace 3 boules": "3-Scoop Ice Cream Sundae",
    "Sirop de fruits 20 cl": "Fruit Syrup 20cl",
    "Jus de fruits (Multi-fruits) 20 cl": "Fruit Juice (Multi-fruit) 20cl",
    "Bière italienne 33 cl": "Italian Beer 33cl",
    "Café 6 cl": "Espresso 6cl",
    "Thé 20 cl": "Tea 20cl",
    "Pâtes montanara": "Pasta Montanara",
    "Risotto au magret": "Smoked Duck Risotto",
    "Bruschetta à la truffe": "Truffle Bruschetta",
    "Tiramisù maison": "Homemade Tiramisù",
    "Fondant au chocolat": "Chocolate Fondant",
  };

  const menuEnDescs = {
    "Pain grillé garni de mozzarella et tomates, gratiné et accompagné de roquette.": "Toasted bread topped with mozzarella and tomatoes, oven-gratinated and served with arugula.",
    "Pain grillé garni de légumes, gratiné et accompagné de roquette.": "Toasted bread topped with vegetables, oven-gratinated and served with arugula.",
    "Pain grillé garni de mortadelle, tapenade d’olives, ricotta et pistaches, gratiné et accompagné de roquette.": "Toasted bread topped with mortadella, olive tapenade, ricotta and pistachios, gratinated and served with arugula.",
    "Pain grillé garni de fromage de chèvre et chorizo, gratiné et accompagné de roquette.": "Toasted bread topped with goat cheese and chorizo, oven-gratinated and served with arugula.",
    "Pain grillé garni de champignons, jambon et gorgonzola, gratiné et accompagné de roquette.": "Toasted bread topped with mushrooms, ham and gorgonzola, oven-gratinated and served with arugula.",
    "Pain grillé garni de saumon et mozzarella, gratiné et accompagné de roquette.": "Toasted bread topped with salmon and mozzarella, oven-gratinated and served with arugula.",
    "Pain grillé garni de gorgonzola, mozzarella et ricotta, gratiné et accompagné de roquette.": "Toasted bread topped with gorgonzola, mozzarella and ricotta, oven-gratinated and served with arugula.",
    "Pain grillé garni de magret fumé, tomates séchées et mozzarella, gratiné et accompagné de roquette.": "Toasted bread topped with smoked duck breast, sun-dried tomatoes and mozzarella, gratinated and served with arugula.",
    "Pain grillé garni de purée de champignons et truffe, jambon cru et mozzarella, gratiné et accompagné de roquette.": "Toasted bread topped with mushroom & truffle cream, cured ham and mozzarella, gratinated and served with arugula.",
    "Chorizo, gorgonzola, sauce tomate et parmesan.": "Chorizo, gorgonzola, tomato sauce and parmesan.",
    "Légumes de saison.": "Seasonal vegetables.",
    "Anchois, tapenade d’olives et câpres.": "Anchovies, olive tapenade and capers.",
    "Gorgonzola, ricotta, parmesan et mozzarella.": "Gorgonzola, ricotta, parmesan and mozzarella.",
    "Courgettes, fromage de chèvre et tomates fraîches.": "Zucchini, goat cheese and fresh tomatoes.",
    "Speck, artichauts, tomates séchées et câpres.": "Speck cured ham, artichokes, sun-dried tomatoes and capers.",
    "Champignons, jambon cru et gorgonzola.": "Mushrooms, cured ham and gorgonzola.",
    "Jambon cru, tomates séchées, chèvre et parmesan.": "Cured ham, sun-dried tomatoes, goat cheese and parmesan.",
    "Saumon fumé, courgettes et pistaches.": "Smoked salmon, zucchini and pistachios.",
    "Magret de canard fumé, ricotta et copeaux de parmesan.": "Smoked duck breast, ricotta and parmesan shavings.",
    "Purée de champignons et truffe, copeaux de parmesan.": "Mushroom & truffle cream, parmesan shavings.",
    "Purée de champignons et truffe, tomates séchées et pancetta.": "Mushroom & truffle cream, sun-dried tomatoes and pancetta.",
    "Légumes frais de saison.": "Fresh seasonal vegetables.",
    "Magret de canard fumé et champignons.": "Smoked duck breast and mushrooms.",
    "Pancetta, artichauts, tapenade d’olives et parmesan.": "Pancetta, artichokes, olive tapenade and parmesan.",
    "Saumon et anchois.": "Salmon and anchovies.",
    "Speck et gorgonzola fondant.": "Speck cured ham and creamy gorgonzola.",
    "Purée de champignons et truffe, parmesan et ricotta.": "Mushroom & truffle cream, parmesan and ricotta.",
    "Sauce tomate, mozzarella.": "Tomato sauce, mozzarella.",
    "Sauce tomate, mozzarella, jambon.": "Tomato sauce, mozzarella, ham.",
    "Sauce tomate, mozzarella, jambon, champignons.": "Tomato sauce, mozzarella, ham, mushrooms.",
    "Sauce tomate, mozzarella, jambon, œuf.": "Tomato sauce, mozzarella, ham, egg.",
    "Sauce tomate, mozzarella, jambon, pancetta, oignons.": "Tomato sauce, mozzarella, ham, pancetta, onions.",
    "Sauce tomate, mozzarella, chèvre, jambon, œuf.": "Tomato sauce, mozzarella, goat cheese, ham, egg.",
    "Sauce tomate, mozzarella, gorgonzola, chorizo, champignons.": "Tomato sauce, mozzarella, gorgonzola, chorizo, mushrooms.",
    "Sauce tomate, mozzarella, oignons, chorizo, poivrons.": "Tomato sauce, mozzarella, onions, chorizo, bell peppers.",
    "Sauce tomate, mozzarella, courgettes, champignons, poivrons, oignons.": "Tomato sauce, mozzarella, zucchini, mushrooms, bell peppers, onions.",
    "Sauce tomate, mozzarella, ricotta, gorgonzola.": "Tomato sauce, mozzarella, ricotta, gorgonzola.",
    "Sauce tomate, mozzarella, jambon cru, roquette, copeaux de parmesan.": "Tomato sauce, mozzarella, cured ham, arugula, parmesan shavings.",
    "Crème fraîche, mozzarella, jambon cru, jambon, chorizo.": "Crème fraîche, mozzarella, cured ham, ham, chorizo.",
    "Crème fraîche, mozzarella, ricotta, speck, champignons, oignons.": "Crème fraîche, mozzarella, ricotta, speck, mushrooms, onions.",
    "Crème fraîche, mozzarella, saumon fumé, tomate fraîche.": "Crème fraîche, mozzarella, smoked salmon, fresh tomato.",
    "Sauce tomate, mozzarella, speck, gorgonzola, artichaut.": "Tomato sauce, mozzarella, speck, gorgonzola, artichoke.",
    "Crème fraîche, mozzarella, pancetta, gorgonzola, courgettes, roquette.": "Crème fraîche, mozzarella, pancetta, gorgonzola, zucchini, arugula.",
    "Crème fraîche, mozzarella, tapenade d’olives, courgettes, roquette et mortadelle.": "Crème fraîche, mozzarella, olive tapenade, zucchini, arugula and mortadella.",
    "Sauce tomate, mozzarella, magret de canard fumé, chèvre, oignons, parmesan.": "Tomato sauce, mozzarella, smoked duck breast, goat cheese, onions, parmesan.",
    "Crème fraîche, mozzarella, champignons, purée de champignons et truffe.": "Crème fraîche, mozzarella, mushrooms, mushroom & truffle cream.",
    "Crème fraîche, mozzarella, saumon fumé, ricotta, roquette, courgettes et pistaches.": "Crème fraîche, mozzarella, smoked salmon, ricotta, arugula, zucchini and pistachios.",
    "Crème fraîche, mozzarella, purée de champignons et truffe, chèvre, jambon cru, roquette.": "Crème fraîche, mozzarella, mushroom & truffle cream, goat cheese, cured ham, arugula.",
    "Aromatisée aux agrumes.": "Infused with citrus.",
    "Flan italien fait maison avec amaretti, amandes, raisins secs et rhum.": "Homemade Piedmontese custard with amaretti cookies, almonds, raisins and rum.",
    "Aromatisé au café et Amaretto.": "Flavored with espresso and Amaretto.",
    "Servi avec sa boule de glace vanille.": "Served with a scoop of vanilla ice cream.",
    "Fraise, Pêche, Grenadine.": "Strawberry, Peach, Grenadine.",
    "Peroni ou Moretti selon disponibilité.": "Peroni or Moretti subject to availability.",
    "Le café décaféiné n’est pas disponible.": "Decaf coffee is not available.",
    "Vin pétillant Lambrusco et sirop de pêche.": "Sparkling Lambrusco wine and peach syrup.",
    "Vin pétillant Lambrusco et sirop de fraise.": "Sparkling Lambrusco wine and strawberry syrup.",
    "Vin pétillant Lambrusco et sirop de grenadine.": "Sparkling Lambrusco wine and grenadine syrup.",
    "Aperol Spritz et Prosecco.": "Aperol Spritz and Prosecco.",
    "Eau-de-vie italienne.": "Italian grape brandy.",
  };

  const badgeEn = {
    "Végétarien": "Vegetarian",
    "Truffe": "Truffle",
    "Coup de cœur": "Favorite",
  };

  const wineEn = {
    "<strong>Rouge</strong> — Chianti D.O.C.G. « Torre degli Eremi » 2022": "<strong>Red</strong> — Chianti D.O.C.G. “Torre degli Eremi” 2022",
    "<strong>Rouge</strong> — Montepulciano d’Abruzzo D.O.C. « Torre degli Eremi » 2021": "<strong>Red</strong> — Montepulciano d’Abruzzo D.O.C. “Torre degli Eremi” 2021",
    "<strong>Rouge</strong> — Vin rouge italien « Vallefiore »": "<strong>Red</strong> — Italian Red Wine “Vallefiore”",
    "<strong>Blanc</strong> — Pinot Grigio delle Venezie I.G.T. « Le Colline dei Filari » 2023": "<strong>White</strong> — Pinot Grigio delle Venezie I.G.T. “Le Colline dei Filari” 2023",
    "<strong>Blanc</strong> — Vin blanc italien « Vallefiore »": "<strong>White</strong> — Italian White Wine “Vallefiore”",
    "<strong>Rosé</strong> — Rosato delle Venezie I.G.T. « Le Colline dei Filari » 2023": "<strong>Rosé</strong> — Rosato delle Venezie I.G.T. “Le Colline dei Filari” 2023",
  };

  // Italian menu translations
  const menuItNames = {
    "Petite assiette de salade roquette": "Insalatina di rucola",
    "Bruschetta tomates, mozzarella": "Bruschetta pomodoro e mozzarella",
    "Bruschetta aux légumes": "Bruschetta alle verdure",
    "Bruschetta avec mortadella": "Bruschetta alla mortadella",
    "Bruschetta chèvre et chorizo": "Bruschetta caprino e chorizo",
    "Bruschetta aux champignons, jambon et gorgonzola": "Bruschetta funghi, prosciutto e gorgonzola",
    "Bruschetta au saumon": "Bruschetta al salmone",
    "Bruschetta aux fromages italiens": "Bruschetta ai formaggi italiani",
    "Bruschetta au magret": "Bruschetta al petto d’anatra affumicato",
    "Bruschetta à la truffe et jambon cru": "Bruschetta al tartufo e prosciutto crudo",
    "Pâtes avec chorizo": "Pasta con chorizo",
    "Pâtes primavera": "Pasta primavera",
    "Pâtes aux anchois": "Pasta alle acciughe",
    "Pâtes aux fromages italiens": "Pasta ai quattro formaggi italiani",
    "Pâtes à la méditerranéenne": "Pasta alla mediterranea",
    "Pâtes ortolana": "Pasta ortolana",
    "Pâtes à la forestiera": "Pasta alla forestiera",
    "Pâtes Parma": "Pasta Parma",
    "Pâtes saumon, courgettes et pistaches": "Pasta salmone, zucchine e pistacchi",
    "Pâtes à la matesina": "Pasta alla matesina",
    "Pâtes à la truffe": "Pasta al tartufo",
    "Pâtes tartufata": "Pasta tartufata",
    "Risotto aux légumes": "Risotto alle verdure",
    "Risotto magret de canard fumé et champignons": "Risotto petto d’anatra affumicato e funghi",
    "Risotto au saumon et anchois": "Risotto al salmone e acciughe",
    "Risotto speck et gorgonzola": "Risotto speck e gorgonzola",
    "Risotto à la truffe": "Risotto al tartufo",
    "Pizza Jambon": "Pizza Prosciutto",
    "Pizza Champignons et Jambon": "Pizza Funghi e Prosciutto",
    "Pizza Végétarienne": "Pizza Vegetariana",
    "Pizza Trois Fromages": "Pizza Tre Formaggi",
    "Pizza Roquette": "Pizza Rucola e Crudo",
    "Pizza 3 Viandes": "Pizza 3 Carni",
    "Pizza Saumon": "Pizza al Salmone",
    "Pizza au magret": "Pizza al petto d’anatra",
    "Pizza à la truffe": "Pizza al tartufo",
    "Panna Cotta à l’ancienne": "Panna Cotta artigianale",
    "Fondant au chocolat à la noisette": "Tortino al cioccolato e nocciole",
    "Assiette de fromages italiens": "Tagliere di formaggi italiani",
    "Coupe de glace 2 boules": "Coppa gelato 2 palline",
    "Coupe de glace 3 boules": "Coppa gelato 3 palline",
    "Sirop de fruits 20 cl": "Sciroppo di frutta 20 cl",
    "Jus de fruits (Multi-fruits) 20 cl": "Succo di frutta (Multifrutta) 20 cl",
    "Bière italienne 33 cl": "Birra italiana 33 cl",
    "Café 6 cl": "Caffè espresso 6 cl",
    "Thé 20 cl": "Tè 20 cl",
    "Pâtes montanara": "Pasta montanara",
    "Risotto au magret": "Risotto al petto d’anatra",
    "Bruschetta à la truffe": "Bruschetta al tartufo",
    "Tiramisù maison": "Tiramisù fatto in casa",
    "Fondant au chocolat": "Tortino al cioccolato",
  };

  const menuItDescs = {
    "Pain grillé garni de mozzarella et tomates, gratiné et accompagné de roquette.": "Pane tostato con mozzarella e pomodoro, gratinato al forno con rucola.",
    "Pain grillé garni de légumes, gratiné et accompagné de roquette.": "Pane tostato con verdure, gratinato al forno con rucola.",
    "Pain grillé garni de mortadelle, tapenade d’olives, ricotta et pistaches, gratiné et accompagné de roquette.": "Pane tostato con mortadella, paté di olive, ricotta e pistacchi, gratinato con rucola.",
    "Pain grillé garni de fromage de chèvre et chorizo, gratiné et accompagné de roquette.": "Pane tostato con formaggio di capra e chorizo, gratinato al forno con rucola.",
    "Pain grillé garni de champignons, jambon et gorgonzola, gratiné et accompagné de roquette.": "Pane tostato con funghi, prosciutto e gorgonzola, gratinato al forno con rucola.",
    "Pain grillé garni de saumon et mozzarella, gratiné et accompagné de roquette.": "Pane tostato con salmone e mozzarella, gratinato al forno con rucola.",
    "Pain grillé garni de gorgonzola, mozzarella et ricotta, gratiné et accompagné de roquette.": "Pane tostato con gorgonzola, mozzarella e ricotta, gratinato al forno con rucola.",
    "Pain grillé garni de magret fumé, tomates séchées et mozzarella, gratiné et accompagné de roquette.": "Pane tostato con petto d’anatra affumicato, pomodori secchi e mozzarella, gratinato con rucola.",
    "Pain grillé garni de purée de champignons et truffe, jambon cru et mozzarella, gratiné et accompagné de roquette.": "Pane tostato con crema di funghi e tartufo, prosciutto crudo e mozzarella, gratinato con rucola.",
    "Chorizo, gorgonzola, sauce tomate et parmesan.": "Chorizo, gorgonzola, salsa di pomodoro e parmigiano.",
    "Légumes de saison.": "Verdure di stagione.",
    "Anchois, tapenade d’olives et câpres.": "Acciughe, paté di olive e capperi.",
    "Gorgonzola, ricotta, parmesan et mozzarella.": "Gorgonzola, ricotta, parmigiano e mozzarella.",
    "Courgettes, fromage de chèvre et tomates fraîches.": "Zucchine, formaggio di capra e pomodori freschi.",
    "Speck, artichauts, tomates séchées et câpres.": "Speck, carciofi, pomodori secchi e capperi.",
    "Champignons, jambon cru et gorgonzola.": "Funghi, prosciutto crudo e gorgonzola.",
    "Jambon cru, tomates séchées, chèvre et parmesan.": "Prosciutto crudo, pomodori secchi, caprino e parmigiano.",
    "Saumon fumé, courgettes et pistaches.": "Salmone affumicato, zucchine e pistacchi.",
    "Magret de canard fumé, ricotta et copeaux de parmesan.": "Petto d’anatra affumicato, ricotta e scaglie di parmigiano.",
    "Purée de champignons et truffe, copeaux de parmesan.": "Crema di funghi e tartufo, scaglie di parmigiano.",
    "Purée de champignons et truffe, tomates séchées et pancetta.": "Crema di funghi e tartufo, pomodori secchi e pancetta.",
    "Légumes frais de saison.": "Verdure fresche di stagione.",
    "Magret de canard fumé et champignons.": "Petto d’anatra affumicato e funghi.",
    "Pancetta, artichauts, tapenade d’olives et parmesan.": "Pancetta, carciofi, paté di olive e parmigiano.",
    "Saumon et anchois.": "Salmone e acciughe.",
    "Speck et gorgonzola fondant.": "Speck e gorgonzola cremoso.",
    "Purée de champignons et truffe, parmesan et ricotta.": "Crema di funghi e tartufo, parmigiano e ricotta.",
    "Sauce tomate, mozzarella.": "Salsa di pomodoro, mozzarella.",
    "Sauce tomate, mozzarella, jambon.": "Salsa di pomodoro, mozzarella, prosciutto cotto.",
    "Sauce tomate, mozzarella, jambon, champignons.": "Salsa di pomodoro, mozzarella, prosciutto cotto, funghi.",
    "Sauce tomate, mozzarella, jambon, œuf.": "Salsa di pomodoro, mozzarella, prosciutto cotto, uovo.",
    "Sauce tomate, mozzarella, jambon, pancetta, oignons.": "Salsa di pomodoro, mozzarella, prosciutto, pancetta, cipolle.",
    "Sauce tomate, mozzarella, chèvre, jambon, œuf.": "Salsa di pomodoro, mozzarella, caprino, prosciutto, uovo.",
    "Sauce tomate, mozzarella, gorgonzola, chorizo, champignons.": "Salsa di pomodoro, mozzarella, gorgonzola, chorizo, funghi.",
    "Sauce tomate, mozzarella, oignons, chorizo, poivrons.": "Salsa di pomodoro, mozzarella, cipolle, chorizo, peperoni.",
    "Sauce tomate, mozzarella, courgettes, champignons, poivrons, oignons.": "Salsa di pomodoro, mozzarella, zucchine, funghi, peperoni, cipolle.",
    "Sauce tomate, mozzarella, ricotta, gorgonzola.": "Salsa di pomodoro, mozzarella, ricotta, gorgonzola.",
    "Sauce tomate, mozzarella, jambon cru, roquette, copeaux de parmesan.": "Salsa di pomodoro, mozzarella, prosciutto crudo, rucola, scaglie di parmigiano.",
    "Crème fraîche, mozzarella, jambon cru, jambon, chorizo.": "Panna fresca, mozzarella, prosciutto crudo, prosciutto cotto, chorizo.",
    "Crème fraîche, mozzarella, ricotta, speck, champignons, oignons.": "Panna fresca, mozzarella, ricotta, speck, funghi, cipolle.",
    "Crème fraîche, mozzarella, saumon fumé, tomate fraîche.": "Panna fresca, mozzarella, salmone affumicato, pomodoro fresco.",
    "Sauce tomate, mozzarella, speck, gorgonzola, artichaut.": "Salsa di pomodoro, mozzarella, speck, gorgonzola, carciofi.",
    "Crème fraîche, mozzarella, pancetta, gorgonzola, courgettes, roquette.": "Panna fresca, mozzarella, pancetta, gorgonzola, zucchine, rucola.",
    "Crème fraîche, mozzarella, tapenade d’olives, courgettes, roquette et mortadelle.": "Panna fresca, mozzarella, paté di olive, zucchine, rucola e mortadella.",
    "Sauce tomate, mozzarella, magret de canard fumé, chèvre, oignons, parmesan.": "Salsa di pomodoro, mozzarella, petto d’anatra affumicato, caprino, cipolle, parmigiano.",
    "Crème fraîche, mozzarella, champignons, purée de champignons et truffe.": "Panna fresca, mozzarella, funghi, crema di funghi e tartufo.",
    "Crème fraîche, mozzarella, saumon fumé, ricotta, roquette, courgettes et pistaches.": "Panna fresca, mozzarella, salmone affumicato, ricotta, rucola, zucchine e pistacchi.",
    "Crème fraîche, mozzarella, purée de champignons et truffe, chèvre, jambon cru, roquette.": "Panna fresca, mozzarella, crema di funghi e tartufo, caprino, prosciutto crudo, rucola.",
    "Aromatisée aux agrumes.": "Aromatizzata agli agrumi.",
    "Flan italien fait maison avec amaretti, amandes, raisins secs et rhum.": "Budino piemontese fatto in casa con amaretti, mandorle, uvetta e rum.",
    "Aromatisé au café et Amaretto.": "Aromatizzato al caffè e Amaretto.",
    "Servi avec sa boule de glace vanille.": "Servito con una pallina di gelato alla vaniglia.",
    "Fraise, Pêche, Grenadine.": "Fragola, Pesca, Granatina.",
    "Peroni ou Moretti selon disponibilité.": "Peroni o Moretti secondo disponibilità.",
    "Le café décaféiné n’est pas disponible.": "Il caffè decaffeinato non è disponibile.",
    "Vin pétillant Lambrusco et sirop de pêche.": "Lambrusco frizzante e sciroppo di pesca.",
    "Vin pétillant Lambrusco et sirop de fraise.": "Lambrusco frizzante e sciroppo di fragola.",
    "Vin pétillant Lambrusco et sirop de grenadine.": "Lambrusco frizzante e sciroppo di granatina.",
    "Aperol Spritz et Prosecco.": "Aperol Spritz e Prosecco.",
    "Eau-de-vie italienne.": "Grappa italiana.",
  };

  const badgeIt = {
    "Végétarien": "Vegetariano",
    "Truffe": "Tartufo",
    "Coup de cœur": "Consigliato",
  };

  const wineIt = {
    "<strong>Rouge</strong> — Chianti D.O.C.G. « Torre degli Eremi » 2022": "<strong>Rosso</strong> — Chianti D.O.C.G. «Torre degli Eremi» 2022",
    "<strong>Rouge</strong> — Montepulciano d’Abruzzo D.O.C. « Torre degli Eremi » 2021": "<strong>Rosso</strong> — Montepulciano d’Abruzzo D.O.C. «Torre degli Eremi» 2021",
    "<strong>Rouge</strong> — Vin rouge italien « Vallefiore »": "<strong>Rosso</strong> — Vino rosso italiano «Vallefiore»",
    "<strong>Blanc</strong> — Pinot Grigio delle Venezie I.G.T. « Le Colline dei Filari » 2023": "<strong>Bianco</strong> — Pinot Grigio delle Venezie I.G.T. «Le Colline dei Filari» 2023",
    "<strong>Blanc</strong> — Vin blanc italien « Vallefiore »": "<strong>Bianco</strong> — Vino bianco italiano «Vallefiore»",
    "<strong>Rosé</strong> — Rosato delle Venezie I.G.T. « Le Colline dei Filari » 2023": "<strong>Rosato</strong> — Rosato delle Venezie I.G.T. «Le Colline dei Filari» 2023",
  };

  // Save original French HTML/text for reversible FR <-> EN toggling
  const frOriginals = new Map();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    frOriginals.set(el, el.innerHTML);
  });

  const menuTextOriginals = [];
  document.querySelectorAll(".menu-item-name").forEach((el) => {
    const firstNode = el.firstChild;
    if (firstNode && firstNode.nodeType === Node.TEXT_NODE) {
      const fr = firstNode.nodeValue.trim();
      if (menuEnNames[fr] || menuItNames[fr]) {
        menuTextOriginals.push({ type: "textNode", node: firstNode, fr, en: menuEnNames[fr] || fr, it: menuItNames[fr] || fr, trail: el.children.length ? " " : "" });
      }
    }
  });
  document.querySelectorAll(".menu-item-desc").forEach((el) => {
    const fr = el.textContent.trim();
    if (menuEnDescs[fr] || menuItDescs[fr]) {
      menuTextOriginals.push({ type: "text", el, fr, en: menuEnDescs[fr] || fr, it: menuItDescs[fr] || fr });
    }
  });
  document.querySelectorAll(".dish-badge").forEach((el) => {
    const fr = el.textContent.trim();
    if (badgeEn[fr] || badgeIt[fr]) {
      menuTextOriginals.push({ type: "text", el, fr, en: badgeEn[fr] || fr, it: badgeIt[fr] || fr });
    }
  });
  document.querySelectorAll(".wine-table tbody td:first-child").forEach((el) => {
    const fr = el.innerHTML.trim();
    if (wineEn[fr] || wineIt[fr]) {
      menuTextOriginals.push({ type: "html", el, fr, en: wineEn[fr] || fr, it: wineIt[fr] || fr });
    }
  });
  document.querySelectorAll(".gallery-card-caption").forEach((el) => {
    const fr = el.textContent.trim();
    if (menuEnNames[fr] || menuItNames[fr]) {
      menuTextOriginals.push({ type: "text", el, fr, en: menuEnNames[fr] || fr, it: menuItNames[fr] || fr });
    }
  });

  function renderAnnouncement() {
    const bar = document.getElementById("announcement-bar");
    if (!bar || !announcementData || !announcementData.enabled) return;
    const text = currentLang === "en" && announcementData.text_en
      ? announcementData.text_en
      : currentLang === "it" && announcementData.text_it
        ? announcementData.text_it
        : announcementData.text_fr;
    if (text) {
      bar.textContent = text;
      bar.hidden = false;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : lang === "it" ? "it" : "fr";
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (currentLang !== "fr" && i18n[currentLang] && i18n[currentLang][key]) {
        el.innerHTML = i18n[currentLang][key];
      } else if (frOriginals.has(el)) {
        el.innerHTML = frOriginals.get(el);
      }
    });

    menuTextOriginals.forEach((item) => {
      const val = currentLang === "en" ? item.en : currentLang === "it" ? item.it : item.fr;
      if (item.type === "textNode") {
        item.node.nodeValue = val + item.trail;
      } else if (item.type === "html") {
        item.el.innerHTML = val;
      } else {
        item.el.textContent = val;
      }
    });

    const searchInputEl = document.getElementById("menu-search");
    if (searchInputEl) {
      searchInputEl.placeholder = currentLang === "en"
        ? "Search a dish or ingredient (truffle, duck, salmon…)"
        : currentLang === "it"
          ? "Cerca un piatto o ingrediente (tartufo, salmone…)"
          : "Rechercher un plat ou ingrédient (truffe, saumon…)";
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    try {
      localStorage.setItem("littleitaly_lang", currentLang);
    } catch (_) {}

    updateOpeningStatus();
    renderAnnouncement();
    populateTimeSlots();
    if (searchInput && searchInput.value.trim() !== "") {
      applyMenuFilters();
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* 2. Optional Announcement Banner (/assets/announcement.json) */
  fetch("/assets/announcement.json")
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      announcementData = data;
      renderAnnouncement();
    })
    .catch(() => {});

  /* 3. Mobile Navigation */
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("primary-nav");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("is-open", !expanded);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("is-open");
      });
    });
  }

  /* 4. Live Open / Closed Status (Europe/Paris timezone) */
  function updateOpeningStatus() {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Paris",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(now);

      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      const dayMap = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 };
      const day = dayMap[map.weekday];
      const mins = parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10);

      document.querySelectorAll(".hours-list li[data-day]").forEach((li) => {
        li.classList.toggle("is-today", Number(li.dataset.day) === day);
      });

      const tr = (fr, en, it) => (currentLang === "en" ? en : currentLang === "it" ? it : fr);
      let isOpen = false;
      let label = tr("Fermé actuellement", "Currently closed", "Attualmente chiuso");

      if (day >= 2 && day <= 6) {
        if (mins >= 12 * 60 && mins < 14 * 60) {
          isOpen = true;
          label = tr("Ouvert • jusqu'à 14h00", "Open now • until 2:00 PM", "Aperto • fino alle 14:00");
        } else if (mins >= 18 * 60 + 30 && mins < 22 * 60) {
          isOpen = true;
          label = tr("Ouvert • jusqu'à 22h00", "Open now • until 10:00 PM", "Aperto • fino alle 22:00");
        } else if (mins < 12 * 60) {
          label = tr("Fermé • ouvre à 12h00", "Closed • opens at 12:00 PM", "Chiuso • apre alle 12:00");
        } else if (mins < 18 * 60 + 30) {
          label = tr("Fermé • ouvre à 18h30", "Closed • opens at 6:30 PM", "Chiuso • apre alle 18:30");
        } else {
          label = tr("Fermé • réouverture demain", "Closed • reopens tomorrow", "Chiuso • riapre domani");
        }
      } else if (day === 0) {
        if (mins >= 18 * 60 + 30 && mins < 22 * 60) {
          isOpen = true;
          label = tr("Ouvert • jusqu'à 22h00", "Open now • until 10:00 PM", "Aperto • fino alle 22:00");
        } else if (mins < 18 * 60 + 30) {
          label = tr("Fermé • ouvre à 18h30", "Closed • opens at 6:30 PM", "Chiuso • apre alle 18:30");
        } else {
          label = tr("Fermé • réouverture mardi 12h00", "Closed • reopens Tue 12:00 PM", "Chiuso • riapre martedì alle 12:00");
        }
      } else {
        label = tr("Fermé le lundi • ouvre mardi 12h00", "Closed Mondays • opens Tue 12:00 PM", "Chiuso il lunedì • apre martedì alle 12:00");
      }

      document.querySelectorAll("[data-open-status]").forEach((el) => {
        el.textContent = label;
        el.classList.toggle("is-open", isOpen);
        el.classList.toggle("is-closed", !isOpen);
      });
    } catch (_) {}
  }

  /* 5. Interactive Menu Tabs, Dietary Filters, Search & Print */
  const tabs = document.querySelectorAll(".menu-tab");
  const panels = document.querySelectorAll(".menu-panel");
  const filterChips = document.querySelectorAll(".filter-chip");
  const searchInput = document.getElementById("menu-search");
  const emptyState = document.getElementById("menu-empty");
  let activeTabId = tabs[0]?.dataset.tab || "entrees";
  let activeFilter = "all";

  function showTab(tabId) {
    activeTabId = tabId;
    tabs.forEach((t) => {
      const active = t.dataset.tab === tabId;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    panels.forEach((p) => {
      p.classList.toggle("is-active", p.id === `panel-${tabId}`);
    });
  }

  function normalizeText(str) {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function applyMenuFilters() {
    const q = normalizeText((searchInput?.value || "").trim());
    const filtering = q !== "" || activeFilter !== "all";

    if (!filtering) {
      panels.forEach((panel) => {
        panel.querySelectorAll(".menu-group").forEach((g) => (g.style.display = ""));
        panel.querySelectorAll(".menu-item, .wine-table tbody tr").forEach((row) => (row.style.display = ""));
      });
      showTab(activeTabId);
      if (emptyState) emptyState.style.display = "none";
      return;
    }

    let totalMatches = 0;
    panels.forEach((panel) => {
      let panelMatches = 0;
      const matchesRow = (row) => {
        const textOk = !q || normalizeText(row.textContent).includes(q);
        const tags = (row.dataset.tags || "").split(/\s+/);
        const tagOk = activeFilter === "all" || tags.includes(activeFilter);
        return textOk && tagOk;
      };

      const groups = panel.querySelectorAll(".menu-group");
      if (groups.length > 0) {
        groups.forEach((group) => {
          let groupMatches = 0;
          group.querySelectorAll(".menu-item, .wine-table tbody tr").forEach((row) => {
            const ok = matchesRow(row);
            row.style.display = ok ? "" : "none";
            if (ok) groupMatches++;
          });
          group.style.display = groupMatches > 0 ? "" : "none";
          panelMatches += groupMatches;
        });
      } else {
        panel.querySelectorAll(".menu-item, .wine-table tbody tr").forEach((row) => {
          const ok = matchesRow(row);
          row.style.display = ok ? "" : "none";
          if (ok) panelMatches++;
        });
      }

      panel.classList.toggle("is-active", panelMatches > 0);
      totalMatches += panelMatches;
    });

    tabs.forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });

    if (emptyState) {
      emptyState.style.display = totalMatches === 0 ? "block" : "none";
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeTabId = tab.dataset.tab;
      if (searchInput) searchInput.value = "";
      activeFilter = "all";
      filterChips.forEach((c) => c.classList.toggle("is-active", c.dataset.filter === "all"));
      applyMenuFilters();
    });
  });

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter || "all";
      filterChips.forEach((c) => c.classList.toggle("is-active", c === chip));
      applyMenuFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyMenuFilters);
  }

  const printBtn = document.getElementById("print-menu-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  /* 6. One-tap Copy Address */
  const copyBtn = document.getElementById("copy-address-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const text = copyBtn.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(text);
        const orig = copyBtn.textContent;
        copyBtn.textContent = currentLang === "en" ? "Copied!" : currentLang === "it" ? "Copiato!" : "Copié !";
        copyBtn.classList.add("is-copied");
        setTimeout(() => {
          copyBtn.textContent = currentLang === "en" ? "Copy" : currentLang === "it" ? "Copia" : orig;
          copyBtn.classList.remove("is-copied");
        }, 1800);
      } catch (_) {}
    });
  }

  /* 7. Lightbox with Prev/Next Navigation & Keyboard/Swipe */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.querySelector(".lightbox-close");
  const lightboxPrev = document.querySelector(".lightbox-prev");
  const lightboxNext = document.querySelector(".lightbox-next");

  let galleryItems = [];
  let currentIndex = 0;
  let lastFocused = null;
  let touchStartX = 0;

  function renderLightboxItem() {
    const item = galleryItems[currentIndex];
    if (!item || !lightboxImg) return;
    lightboxImg.src = item.dataset.lightbox;
    lightboxImg.alt = item.dataset.caption || "";
    if (lightboxCaption) lightboxCaption.textContent = item.dataset.caption || "";
    if (lightboxCounter) {
      lightboxCounter.textContent = galleryItems.length > 1
        ? `${currentIndex + 1} / ${galleryItems.length}`
        : "";
    }
    const showNav = galleryItems.length > 1;
    if (lightboxPrev) lightboxPrev.style.display = showNav ? "flex" : "none";
    if (lightboxNext) lightboxNext.style.display = showNav ? "flex" : "none";
  }

  function openLightbox(trigger) {
    if (!lightbox) return;
    lastFocused = document.activeElement;
    const group = trigger.dataset.gallery;
    galleryItems = group
      ? Array.from(document.querySelectorAll(`[data-lightbox][data-gallery="${group}"]`))
      : [trigger];
    currentIndex = Math.max(0, galleryItems.indexOf(trigger));
    renderLightboxItem();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }

  function stepLightbox(delta) {
    if (galleryItems.length < 2) return;
    currentIndex = (currentIndex + delta + galleryItems.length) % galleryItems.length;
    renderLightboxItem();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocused?.focus();
  }

  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => stepLightbox(-1));
  lightboxNext?.addEventListener("click", () => stepLightbox(1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  lightbox?.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  lightbox?.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) stepLightbox(dx > 0 ? -1 : 1);
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  /* 8. Native Reservation Form (Option 1A — /api/reserve) */
  const bookingForm = document.getElementById("booking-form");
  const bookingDate = document.getElementById("booking-date");
  const bookingTime = document.getElementById("booking-time");
  const bookingDateHint = document.getElementById("booking-date-hint");
  const bookingFeedback = document.getElementById("booking-feedback");
  const bookingSubmit = document.getElementById("booking-submit");

  const LUNCH_SLOTS = ["12:00", "12:30", "13:00", "13:30"];
  const DINNER_SLOTS = ["18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];

  function getParisDateIso(offsetDays = 0) {
    const d = new Date(Date.now() + offsetDays * 86_400_000);
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Paris",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(d);
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    return `${map.year}-${map.month}-${map.day}`;
  }

  function populateTimeSlots() {
    if (!bookingDate || !bookingTime) return;
    const val = bookingDate.value;
    const tr = (fr, en, it) => (currentLang === "en" ? en : currentLang === "it" ? it : fr);
    bookingTime.innerHTML = "";
    if (bookingDateHint) bookingDateHint.textContent = "";

    if (!val) return;
    const [y, m, d] = val.split("-").map(Number);
    const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();

    if (dow === 1) {
      bookingTime.disabled = true;
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = tr("Fermé le lundi", "Closed on Mondays", "Chiuso il lunedì");
      bookingTime.appendChild(opt);
      if (bookingDateHint) {
        bookingDateHint.textContent = tr(
          "Le restaurant est fermé le lundi. Choisissez un autre jour.",
          "We are closed on Mondays. Please pick another day.",
          "Il ristorante è chiuso il lunedì. Scegli un altro giorno."
        );
      }
      return;
    }

    bookingTime.disabled = false;
    if (dow !== 0) {
      const lunchGroup = document.createElement("optgroup");
      lunchGroup.label = tr("Midi (12h00 – 13h30)", "Lunch (12:00 – 1:30 PM)", "Pranzo (12:00 – 13:30)");
      LUNCH_SLOTS.forEach((slot) => {
        const opt = document.createElement("option");
        opt.value = slot;
        opt.textContent = slot.replace(":", "h");
        lunchGroup.appendChild(opt);
      });
      bookingTime.appendChild(lunchGroup);
    } else if (bookingDateHint) {
      bookingDateHint.textContent = tr(
        "Dimanche : ouvert uniquement le soir.",
        "Sundays: open for dinner only.",
        "Domenica: aperto solo a cena."
      );
    }

    const dinnerGroup = document.createElement("optgroup");
    dinnerGroup.label = tr("Soir (18h30 – 21h30)", "Dinner (6:30 – 9:30 PM)", "Cena (18:30 – 21:30)");
    DINNER_SLOTS.forEach((slot) => {
      const opt = document.createElement("option");
      opt.value = slot;
      opt.textContent = slot.replace(":", "h");
      dinnerGroup.appendChild(opt);
    });
    bookingTime.appendChild(dinnerGroup);
    bookingTime.value = "19:30";
  }

  if (bookingDate) {
    const todayIso = getParisDateIso(0);
    const maxIso = getParisDateIso(60);
    bookingDate.min = todayIso;
    bookingDate.max = maxIso;

    // Default to today, or Tuesday if today is Monday
    const [y, m, d] = todayIso.split("-").map(Number);
    const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    bookingDate.value = dow === 1 ? getParisDateIso(1) : todayIso;
    populateTimeSlots();
    bookingDate.addEventListener("change", populateTimeSlots);
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const en = currentLang === "en";
      if (!bookingFeedback || !bookingSubmit) return;

      bookingFeedback.hidden = true;
      bookingFeedback.className = "booking-feedback";

      const fd = new FormData(bookingForm);
      const turnstileToken = String(fd.get("cf-turnstile-response") || "").trim();
      const payload = {
        date: String(fd.get("date") || ""),
        time: String(fd.get("time") || ""),
        guests: parseInt(String(fd.get("guests") || "2"), 10),
        name: String(fd.get("name") || "").trim(),
        phone: String(fd.get("phone") || "").trim(),
        email: String(fd.get("email") || "").trim(),
        notes: String(fd.get("notes") || "").trim(),
        website: String(fd.get("website") || ""),
        turnstileToken,
        lang: currentLang,
      };

      if (!payload.date || !payload.time || !payload.name || !payload.phone || !payload.email) {
        bookingFeedback.textContent = en
          ? "Please fill in all required fields."
          : "Veuillez remplir tous les champs obligatoires.";
        bookingFeedback.classList.add("is-error");
        bookingFeedback.hidden = false;
        return;
      }

      if (bookingForm.querySelector(".cf-turnstile") && !turnstileToken) {
        bookingFeedback.textContent = en
          ? "Please complete the security check before sending."
          : "Veuillez patienter ou valider la vérification de sécurité avant d'envoyer.";
        bookingFeedback.classList.add("is-error");
        bookingFeedback.hidden = false;
        return;
      }

      const origLabel = bookingSubmit.textContent;
      bookingSubmit.disabled = true;
      bookingSubmit.textContent = en ? "Sending…" : "Envoi en cours…";

      try {
        const res = await fetch("/api/reserve", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));

        if (res.ok && data.ok) {
          bookingFeedback.textContent = en
            ? `Request #${data.id || ""} received! You will receive a confirmation email shortly.`
            : `Demande #${data.id || ""} envoyée ! Vous recevrez un e-mail de confirmation très prochainement.`;
          bookingFeedback.classList.add("is-success");
          bookingFeedback.hidden = false;
          bookingForm.reset();
          bookingDate.value = getParisDateIso(0);
          populateTimeSlots();
        } else {
          bookingFeedback.textContent =
            data.error ||
            (en
              ? "Unable to send your request. Please call 04 90 28 18 62."
              : "Impossible d'envoyer votre demande. Veuillez appeler le 04 90 28 18 62.");
          bookingFeedback.classList.add("is-error");
          bookingFeedback.hidden = false;
        }
      } catch (_) {
        bookingFeedback.textContent = en
          ? "Connection error. Please call 04 90 28 18 62 to book."
          : "Erreur de connexion. Merci d'appeler le 04 90 28 18 62 pour réserver.";
        bookingFeedback.classList.add("is-error");
        bookingFeedback.hidden = false;
      } finally {
        bookingSubmit.disabled = false;
        bookingSubmit.textContent = origLabel;
        if (window.turnstile && typeof window.turnstile.reset === "function") {
          window.turnstile.reset();
        }
      }
    });
  }

  /* Initialize saved language & opening status */
  try {
    const saved = localStorage.getItem("littleitaly_lang");
    if (saved === "en" || saved === "it") {
      applyLanguage(saved);
    } else {
      updateOpeningStatus();
    }
  } catch (_) {
    updateOpeningStatus();
  }
})();
