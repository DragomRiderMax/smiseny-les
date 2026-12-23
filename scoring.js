// ==========================================
// AUTOMATICKÉ BODOVÁNÍ – SMÍŠENÝ LES (+ ALPY, POMEZÍ, PROMO, KASKÁDIE)
// Vygenerováno přímo z CSV tabulek (c70–c161, a15–a36, b1–b36, p1–p30, k15–k36, stromy)
// ==========================================
const CARD_DB = {
    "back.png": {"split": "full", "name": "Zadní strana – sazenice", "color": null},
    "back exp.png": {"split": "full", "name": "Zadní strana vysvětlovacích karet (liška)", "color": null},
    "cave x5.png": {"split": "full", "name": "Jeskyně", "color": null},
    "zima x3.png": {"split": "full", "name": "Přichází zima", "color": null},
    "borovice L x7.png": {"split": "full", "name": "Borovice limba", "color": "růžová"},
    "borovice x7.png": {"split": "full", "name": "Borovice", "color": "světle modrá"},
    "briza x10.png": {"split": "full", "name": "Bříza", "color": "zelená"},
    "buk x10.png": {"split": "full", "name": "Buk", "color": "tmavě zelená"},
    "dub x7.png": {"split": "full", "name": "Dub", "color": "hnědá"},
    "javor x6.png": {"split": "full", "name": "Javor", "color": "červená"},
    "jedle x6.png": {"split": "full", "name": "Jedle", "color": "tmavě modrá"},
    "kastan x11.png": {"split": "full", "name": "Kaštan", "color": "oranžová"},
    "lipa x9.png": {"split": "full", "name": "Lípa", "color": "žlutá"},
    "modrin x7.png": {"split": "full", "name": "Modřín", "color": "fialová"},
    "sekvoj x7.png": {"split": "full", "name": "Sekvoj", "color": "šedá"},
    "zerav obrovský x7.png": {"split": "full", "name": "Zerav obrovský", "color": "vínová"},
    "c114.png": {"split": "horizontal", "top": {"name": "Jestřáb", "color": "světle modrá"}, "bottom": {"name": "Mech", "color": "žlutá"}},
    "c115.png": {"split": "horizontal", "top": {"name": "Strakapoud", "color": "žlutá"}, "bottom": {"name": "Mravenec", "color": "zelená"}},
    "c116.png": {"split": "horizontal", "top": {"name": "Pěnkava", "color": "zelená"}, "bottom": {"name": "Mravenec", "color": "tmavě zelená"}},
    "c117.png": {"split": "horizontal", "top": {"name": "Puštík", "color": "tmavě zelená"}, "bottom": {"name": "Roháč", "color": "červená"}},
    "c118.png": {"split": "horizontal", "top": {"name": "Perleťovec stříbropásek", "color": "hnědá"}, "bottom": {"name": "Mlok", "color": "oranžová"}},
    "c119.png": {"split": "horizontal", "top": {"name": "Batolec duhový", "color": "oranžová"}, "bottom": {"name": "Želva", "color": "červená"}},
    "c120.png": {"split": "horizontal", "top": {"name": "Babočka osiková", "color": "červená"}, "bottom": {"name": "Želva", "color": "zelená"}},
    "c121.png": {"split": "horizontal", "top": {"name": "Babočka jilmová", "color": "tmavě modrá"}, "bottom": {"name": "Mlok", "color": "světle modrá"}},
    "c122.png": {"split": "horizontal", "top": {"name": "Hýl", "color": "světle modrá"}, "bottom": {"name": "Rosnička", "color": "žlutá"}},
    "c123.png": {"split": "horizontal", "top": {"name": "Pěnkava", "color": "červená"}, "bottom": {"name": "Roháč", "color": "zelená"}},
    "c124.png": {"split": "horizontal", "top": {"name": "Jestřáb", "color": "tmavě modrá"}, "bottom": {"name": "Mravenec", "color": "tmavě zelená"}},
    "c125.png": {"split": "horizontal", "top": {"name": "Strakapoud", "color": "žlutá"}, "bottom": {"name": "Ropucha", "color": "hnědá"}},
    "c126.png": {"split": "horizontal", "top": {"name": "Sojka", "color": "zelená"}, "bottom": {"name": "Kapradina", "color": "oranžová"}},
    "c127.png": {"split": "horizontal", "top": {"name": "Puštík", "color": "tmavě zelená"}, "bottom": {"name": "Jahodník", "color": "červená"}},
    "c128.png": {"split": "horizontal", "top": {"name": "Perleťovec stříbropásek", "color": "hnědá"}, "bottom": {"name": "Ostružiník", "color": "tmavě modrá"}},
    "c129.png": {"split": "horizontal", "top": {"name": "Batolec duhový", "color": "oranžová"}, "bottom": {"name": "Mech", "color": "světle modrá"}},
    "c130.png": {"split": "horizontal", "top": {"name": "Babočka osiková", "color": "červená"}, "bottom": {"name": "Světluška", "color": "žlutá"}},
    "c131.png": {"split": "horizontal", "top": {"name": "Babočka jilmová", "color": "tmavě modrá"}, "bottom": {"name": "Ostružiník", "color": "zelená"}},
    "c132.png": {"split": "horizontal", "top": {"name": "Hýl", "color": "světle modrá"}, "bottom": {"name": "Ježek", "color": "tmavě zelená"}},
    "c133.png": {"split": "horizontal", "top": {"name": "Babočka paví oko", "color": "tmavě modrá"}, "bottom": {"name": "Ježek", "color": "hnědá"}},
    "c134.png": {"split": "horizontal", "top": {"name": "Veverka", "color": "světle modrá"}, "bottom": {"name": "Ropucha", "color": "oranžová"}},
    "c135.png": {"split": "horizontal", "top": {"name": "Veverka", "color": "oranžová"}, "bottom": {"name": "Světluška", "color": "červená"}},
    "c136.png": {"split": "horizontal", "top": {"name": "Pěnkava", "color": "tmavě zelená"}, "bottom": {"name": "Ropucha", "color": "tmavě modrá"}},
    "c137.png": {"split": "horizontal", "top": {"name": "Sojka", "color": "zelená"}, "bottom": {"name": "Světluška", "color": "světle modrá"}},
    "c138.png": {"split": "horizontal", "top": {"name": "Perleťovec stříbropásek", "color": "tmavě zelená"}, "bottom": {"name": "Mech", "color": "žlutá"}},
    "c139.png": {"split": "horizontal", "top": {"name": "Babočka paví oko", "color": "hnědá"}, "bottom": {"name": "Liška obecná", "color": "tmavě modrá"}},
    "c140.png": {"split": "horizontal", "top": {"name": "Babočka paví oko", "color": "oranžová"}, "bottom": {"name": "Světluška", "color": "tmavě zelená"}},
    "c141.png": {"split": "horizontal", "top": {"name": "Babočka jilmová", "color": "červená"}, "bottom": {"name": "Krtek", "color": "hnědá"}},
    "c142.png": {"split": "horizontal", "top": {"name": "Jestřáb", "color": "tmavě modrá"}, "bottom": {"name": "Ježek", "color": "oranžová"}},
    "c143.png": {"split": "horizontal", "top": {"name": "Strakapoud", "color": "světle modrá"}, "bottom": {"name": "Jahodník", "color": "červená"}},
    "c144.png": {"split": "horizontal", "top": {"name": "Sojka", "color": "červená"}, "bottom": {"name": "Muchomůrka červená", "color": "tmavě modrá"}},
    "c145.png": {"split": "horizontal", "top": {"name": "Puštík", "color": "zelená"}, "bottom": {"name": "Hřib", "color": "světle modrá"}},
    "c146.png": {"split": "horizontal", "top": {"name": "Veverka", "color": "tmavě zelená"}, "bottom": {"name": "Mlok", "color": "žlutá"}},
    "c147.png": {"split": "horizontal", "top": {"name": "Batolec duhový", "color": "zelená"}, "bottom": {"name": "Rosnička", "color": "hnědá"}},
    "c148.png": {"split": "horizontal", "top": {"name": "Babočka paví oko", "color": "žlutá"}, "bottom": {"name": "Ropucha", "color": "tmavě zelená"}},
    "c149.png": {"split": "horizontal", "top": {"name": "Babočka osiková", "color": "zelená"}, "bottom": {"name": "Rosnička", "color": "hnědá"}},
    "c150.png": {"split": "horizontal", "top": {"name": "Hýl", "color": "světle modrá"}, "bottom": {"name": "Bedla", "color": "oranžová"}},
    "c151.png": {"split": "horizontal", "top": {"name": "Jestřáb", "color": "hnědá"}, "bottom": {"name": "Ropucha", "color": "červená"}},
    "c152.png": {"split": "horizontal", "top": {"name": "Sojka", "color": "oranžová"}, "bottom": {"name": "Kapradina", "color": "tmavě modrá"}},
    "c153.png": {"split": "horizontal", "top": {"name": "Puštík", "color": "červená"}, "bottom": {"name": "Ropucha", "color": "světle modrá"}},
    "c154.png": {"split": "horizontal", "top": {"name": "Hýl", "color": "tmavě modrá"}, "bottom": {"name": "Kapradina", "color": "žlutá"}},
    "c155.png": {"split": "horizontal", "top": {"name": "Veverka", "color": "hnědá"}, "bottom": {"name": "Jahodník", "color": "zelená"}},
    "c156.png": {"split": "horizontal", "top": {"name": "Perleťovec stříbropásek", "color": "hnědá"}, "bottom": {"name": "Ostružiník", "color": "tmavě zelená"}},
    "c157.png": {"split": "horizontal", "top": {"name": "Batolec duhový", "color": "žlutá"}, "bottom": {"name": "Muchomůrka červená", "color": "hnědá"}},
    "c158.png": {"split": "horizontal", "top": {"name": "Babočka osiková", "color": "oranžová"}, "bottom": {"name": "Liška obecná", "color": "zelená"}},
    "c159.png": {"split": "horizontal", "top": {"name": "Babočka jilmová", "color": "tmavě zelená"}, "bottom": {"name": "Krtek", "color": "červená"}},
    "c160.png": {"split": "horizontal", "top": {"name": "Pěnkava", "color": "červená"}, "bottom": {"name": "Bedla", "color": "tmavě modrá"}},
    "c161.png": {"split": "horizontal", "top": {"name": "Strakapoud", "color": "žlutá"}, "bottom": {"name": "Hřib", "color": "světle modrá"}},
    "c70.png": {"split": "vertical", "left": {"name": "Zajíc", "color": "žlutá"}, "right": {"name": "Jezevec", "color": "světle modrá"}},
    "c71.png": {"split": "vertical", "left": {"name": "Zajíc", "color": "hnědá"}, "right": {"name": "Vrápenec velký", "color": "žlutá"}},
    "c72.png": {"split": "vertical", "left": {"name": "Zajíc", "color": "tmavě modrá"}, "right": {"name": "Liška", "color": "hnědá"}},
    "c73.png": {"split": "vertical", "left": {"name": "Mýval", "color": "světle modrá"}, "right": {"name": "Zajíc", "color": "červená"}},
    "c74.png": {"split": "vertical", "left": {"name": "Prase divoké", "color": "červená"}, "right": {"name": "Zajíc", "color": "tmavě modrá"}},
    "c75.png": {"split": "vertical", "left": {"name": "Netopýr ušatý", "color": "červená"}, "right": {"name": "Zajíc", "color": "žlutá"}},
    "c76.png": {"split": "vertical", "left": {"name": "Mýval", "color": "tmavě modrá"}, "right": {"name": "Srnec", "color": "tmavě zelená"}},
    "c77.png": {"split": "vertical", "left": {"name": "Netopýr ušatý", "color": "červená"}, "right": {"name": "Jezevec", "color": "světle modrá"}},
    "c78.png": {"split": "vertical", "left": {"name": "Netopýr černý", "color": "oranžová"}, "right": {"name": "Prase divoké", "color": "hnědá"}},
    "c79.png": {"split": "vertical", "left": {"name": "Medvěd", "color": "žlutá"}, "right": {"name": "Mýval", "color": "tmavě modrá"}},
    "c80.png": {"split": "vertical", "left": {"name": "Kuna", "color": "červená"}, "right": {"name": "Medvěd", "color": "oranžová"}},
    "c81.png": {"split": "vertical", "left": {"name": "Jelen", "color": "žlutá"}, "right": {"name": "Medvěd", "color": "tmavě zelená"}},
    "c82.png": {"split": "vertical", "left": {"name": "Netopýr černý", "color": "tmavě modrá"}, "right": {"name": "Kuna", "color": "oranžová"}},
    "c83.png": {"split": "vertical", "left": {"name": "Rys", "color": "světle modrá"}, "right": {"name": "Zajíc", "color": "zelená"}},
    "c84.png": {"split": "vertical", "left": {"name": "Prase divoké", "color": "zelená"}, "right": {"name": "Kuna", "color": "hnědá"}},
    "c85.png": {"split": "vertical", "left": {"name": "Jezevec", "color": "oranžová"}, "right": {"name": "Komár", "color": "hnědá"}},
    "c86.png": {"split": "vertical", "left": {"name": "Liška", "color": "žlutá"}, "right": {"name": "Drvodělka", "color": "světle modrá"}},
    "c87.png": {"split": "vertical", "left": {"name": "Prase divoké", "color": "červená"}, "right": {"name": "Srnec", "color": "oranžová"}},
    "c88.png": {"split": "vertical", "left": {"name": "Daněk", "color": "žlutá"}, "right": {"name": "Prase divoké", "color": "světle modrá"}},
    "c89.png": {"split": "vertical", "left": {"name": "Daněk", "color": "žlutá"}, "right": {"name": "Srnec", "color": "zelená"}},
    "c90.png": {"split": "vertical", "left": {"name": "Jelen", "color": "tmavě modrá"}, "right": {"name": "Daněk", "color": "červená"}},
    "c91.png": {"split": "vertical", "left": {"name": "Drvodělka", "color": "světle modrá"}, "right": {"name": "Rys", "color": "tmavě zelená"}},
    "c92.png": {"split": "vertical", "left": {"name": "Plch", "color": "tmavě zelená"}, "right": {"name": "Netopýr černý", "color": "hnědá"}},
    "c93.png": {"split": "vertical", "left": {"name": "Vrápenec velký", "color": "tmavě zelená"}, "right": {"name": "Plch", "color": "světle modrá"}},
    "c94.png": {"split": "vertical", "left": {"name": "Liška", "color": "žlutá"}, "right": {"name": "Vlk", "color": "tmavě modrá"}},
    "c95.png": {"split": "vertical", "left": {"name": "Plch", "color": "tmavě modrá"}, "right": {"name": "Netopýr ušatý", "color": "tmavě zelená"}},
    "c96.png": {"split": "vertical", "left": {"name": "Netopýr velkouchý", "color": "tmavě zelená"}, "right": {"name": "Plch", "color": "hnědá"}},
    "c97.png": {"split": "vertical", "left": {"name": "Komár", "color": "zelená"}, "right": {"name": "Drvodělka", "color": "světle modrá"}},
    "c98.png": {"split": "vertical", "left": {"name": "Vlk", "color": "světle modrá"}, "right": {"name": "Komár", "color": "oranžová"}},
    "c99.png": {"split": "vertical", "left": {"name": "Srnec", "color": "žlutá"}, "right": {"name": "Sele", "color": "červená"}},
    "c100.png": {"split": "vertical", "left": {"name": "Netopýr velkouchý", "color": "hnědá"}, "right": {"name": "Vlk", "color": "tmavě modrá"}},
    "c101.png": {"split": "vertical", "left": {"name": "Srnec", "color": "tmavě modrá"}, "right": {"name": "Rys", "color": "žlutá"}},
    "c102.png": {"split": "vertical", "left": {"name": "Kuna", "color": "tmavě zelená"}, "right": {"name": "Netopýr velkouchý", "color": "zelená"}},
    "c103.png": {"split": "vertical", "left": {"name": "Zajíc", "color": "tmavě zelená"}, "right": {"name": "Jelen", "color": "oranžová"}},
    "c104.png": {"split": "vertical", "left": {"name": "Vlk", "color": "červená"}, "right": {"name": "Vrápenec velký", "color": "žlutá"}},
    "c105.png": {"split": "vertical", "left": {"name": "Sele", "color": "oranžová"}, "right": {"name": "Jelen", "color": "hnědá"}},
    "c106.png": {"split": "vertical", "left": {"name": "Liška", "color": "tmavě zelená"}, "right": {"name": "Sele", "color": "hnědá"}},
    "c107.png": {"split": "vertical", "left": {"name": "Rys", "color": "světle modrá"}, "right": {"name": "Mýval", "color": "zelená"}},
    "c108.png": {"split": "vertical", "left": {"name": "Sele", "color": "hnědá"}, "right": {"name": "Rys", "color": "tmavě modrá"}},
    "c109.png": {"split": "vertical", "left": {"name": "Zajíc", "color": "zelená"}, "right": {"name": "Kuna", "color": "oranžová"}},
    "c110.png": {"split": "vertical", "left": {"name": "Rys", "color": "oranžová"}, "right": {"name": "Liška", "color": "světle modrá"}},
    "c111.png": {"split": "vertical", "left": {"name": "Zajíc", "color": "zelená"}, "right": {"name": "Jelen", "color": "oranžová"}},
    "c112.png": {"split": "vertical", "left": {"name": "Drvodělka", "color": "tmavě modrá"}, "right": {"name": "Zajíc", "color": "červená"}},
    "c113.png": {"split": "vertical", "left": {"name": "Jezevec", "color": "oranžová"}, "right": {"name": "Daněk", "color": "zelená"}},
    "a15.png": {"split": "vertical", "left": {"name": "Svišť", "color": "tmavě zelená"}, "right": {"name": "Kamzík", "color": "růžová"}},
    "a16.png": {"split": "vertical", "left": {"name": "Svišť", "color": "fialová"}, "right": {"name": "Tetřev", "color": "světle modrá"}},
    "a17.png": {"split": "vertical", "left": {"name": "Zajíc bělák", "color": "tmavě modrá"}, "right": {"name": "Svišť", "color": "růžová"}},
    "a18.png": {"split": "vertical", "left": {"name": "Kozorožec", "color": "fialová"}, "right": {"name": "Svišť", "color": "zelená"}},
    "a19.png": {"split": "vertical", "left": {"name": "Kamzík", "color": "fialová"}, "right": {"name": "Tetřev", "color": "tmavě zelená"}},
    "a20.png": {"split": "vertical", "left": {"name": "Zajíc bělák", "color": "fialová"}, "right": {"name": "Kamzík", "color": "světle modrá"}},
    "a21.png": {"split": "vertical", "left": {"name": "Netopýr Saviův", "color": "tmavě modrá"}, "right": {"name": "Kozorožec", "color": "růžová"}},
    "a22.png": {"split": "vertical", "left": {"name": "Tetřev", "color": "fialová"}, "right": {"name": "Netopýr Saviův", "color": "růžová"}},
    "a23.png": {"split": "vertical", "left": {"name": "Tetřev", "color": "růžová"}, "right": {"name": "Kozorožec", "color": "světle modrá"}},
    "a24.png": {"split": "horizontal", "top": {"name": "Jasoň alpský", "color": "růžová"}, "bottom": {"name": "Stroček trubkovitý", "color": "fialová"}},
    "a25.png": {"split": "horizontal", "top": {"name": "Jasoň alpský", "color": "světle modrá"}, "bottom": {"name": "Plesnivec alpský", "color": "růžová"}},
    "a26.png": {"split": "horizontal", "top": {"name": "Jasoň alpský", "color": "fialová"}, "bottom": {"name": "Borůvka", "color": "zelená"}},
    "a27.png": {"split": "horizontal", "top": {"name": "Jasoň alpský", "color": "tmavě modrá"}, "bottom": {"name": "Čolek", "color": "růžová"}},
    "a28.png": {"split": "horizontal", "top": {"name": "Orel", "color": "tmavě zelená"}, "bottom": {"name": "Stroček trubkovitý", "color": "růžová"}},
    "a29.png": {"split": "horizontal", "top": {"name": "Orlosup", "color": "tmavě modrá"}, "bottom": {"name": "Hořec", "color": "fialová"}},
    "a30.png": {"split": "horizontal", "top": {"name": "Orel", "color": "fialová"}, "bottom": {"name": "Čolek", "color": "světle modrá"}},
    "a31.png": {"split": "horizontal", "top": {"name": "Krkavec", "color": "fialová"}, "bottom": {"name": "Hořec", "color": "tmavě zelená"}},
    "a32.png": {"split": "horizontal", "top": {"name": "Krkavec", "color": "světle modrá"}, "bottom": {"name": "Borůvka", "color": "růžová"}},
    "a33.png": {"split": "horizontal", "top": {"name": "Orlosup", "color": "fialová"}, "bottom": {"name": "Čolek", "color": "tmavě modrá"}},
    "a34.png": {"split": "horizontal", "top": {"name": "Orlosup", "color": "růžová"}, "bottom": {"name": "Plesnivec alpský", "color": "fialová"}},
    "a35.png": {"split": "horizontal", "top": {"name": "Orel", "color": "tmavě modrá"}, "bottom": {"name": "Hořec", "color": "růžová"}},
    "a36.png": {"split": "vertical", "left": {"name": "Netopýr Saviův", "color": "fialová"}, "right": {"name": "Zajíc bělák", "color": "růžová"}},
    "b1.png": {"split": "full", "name": "Bez", "color": "žlutá"},
    "b2.png": {"split": "full", "name": "Bez", "color": "červená"},
    "b3.png": {"split": "full", "name": "Bez", "color": "zelená"},
    "b4.png": {"split": "full", "name": "Bez", "color": "hnědá"},
    "b5.png": {"split": "full", "name": "Líska", "color": "oranžová"},
    "b6.png": {"split": "full", "name": "Líska", "color": "hnědá"},
    "b7.png": {"split": "full", "name": "Líska", "color": "tmavě zelená"},
    "b8.png": {"split": "full", "name": "Líska", "color": "zelená"},
    "b9.png": {"split": "full", "name": "Trnka", "color": "světle modrá"},
    "b10.png": {"split": "full", "name": "Trnka", "color": "zelená"},
    "b11.png": {"split": "full", "name": "Trnka", "color": "tmavě modrá"},
    "b12.png": {"split": "full", "name": "Trnka", "color": "červená"},
    "b13.png": {"split": "horizontal", "top": {"name": "Babočka síťkovaná", "color": "žlutá"}, "bottom": {"name": "Náprstník", "color": "světle modrá"}},
    "b14.png": {"split": "horizontal", "top": {"name": "Babočka síťkovaná", "color": "červená"}, "bottom": {"name": "Kopřiva", "color": "zelená"}},
    "b15.png": {"split": "horizontal", "top": {"name": "Babočka síťkovaná", "color": "hnědá"}, "bottom": {"name": "Kobylka", "color": "tmavě modrá"}},
    "b16.png": {"split": "horizontal", "top": {"name": "Babočka síťkovaná", "color": "tmavě modrá"}, "bottom": {"name": "Hryzec", "color": "červená"}},
    "b17.png": {"split": "horizontal", "top": {"name": "Straka", "color": "tmavě zelená"}, "bottom": {"name": "Náprstník", "color": "zelená"}},
    "b18.png": {"split": "horizontal", "top": {"name": "Straka", "color": "tmavě modrá"}, "bottom": {"name": "Kopřiva", "color": "oranžová"}},
    "b19.png": {"split": "horizontal", "top": {"name": "Straka", "color": "zelená"}, "bottom": {"name": "Kobylka", "color": "tmavě zelená"}},
    "b20.png": {"split": "horizontal", "top": {"name": "Slavík", "color": "tmavě zelená"}, "bottom": {"name": "Náprstník", "color": "červená"}},
    "b21.png": {"split": "horizontal", "top": {"name": "Slavík", "color": "hnědá"}, "bottom": {"name": "Kopřiva", "color": "červená"}},
    "b22.png": {"split": "horizontal", "top": {"name": "Slavík", "color": "oranžová"}, "bottom": {"name": "Hryzec", "color": "tmavě zelená"}},
    "b23.png": {"split": "horizontal", "top": {"name": "Sova pálená", "color": "zelená"}, "bottom": {"name": "Náprstník", "color": "hnědá"}},
    "b24.png": {"split": "horizontal", "top": {"name": "Sova pálená", "color": "červená"}, "bottom": {"name": "Kobylka", "color": "hnědá"}},
    "b25.png": {"split": "vertical", "left": {"name": "Prase divoké (♀)", "color": "zelená"}, "right": {"name": "Včelí roj", "color": "červená"}},
    "b26.png": {"split": "vertical", "left": {"name": "Zubr", "color": "hnědá"}, "right": {"name": "Prase divoké (♀)", "color": "červená"}},
    "b27.png": {"split": "vertical", "left": {"name": "Prase divoké (♀)", "color": "tmavě modrá"}, "right": {"name": "Kočka divoká", "color": "oranžová"}},
    "b28.png": {"split": "vertical", "left": {"name": "Netopýr hvízdavý", "color": "žlutá"}, "right": {"name": "Sele", "color": "tmavě modrá"}},
    "b29.png": {"split": "vertical", "left": {"name": "Sele", "color": "oranžová"}, "right": {"name": "Tipuloidea", "color": "tmavě zelená"}},
    "b30.png": {"split": "vertical", "left": {"name": "Tchoř", "color": "tmavě modrá"}, "right": {"name": "Sele", "color": "světle modrá"}},
    "b31.png": {"split": "vertical", "left": {"name": "Včelí roj", "color": "tmavě zelená"}, "right": {"name": "Netopýr hvízdavý", "color": "červená"}},
    "b32.png": {"split": "vertical", "left": {"name": "Kočka divoká", "color": "hnědá"}, "right": {"name": "Včelí roj", "color": "zelená"}},
    "b33.png": {"split": "vertical", "left": {"name": "Netopýr hvízdavý", "color": "zelená"}, "right": {"name": "Zubr", "color": "tmavě zelená"}},
    "b34.png": {"split": "vertical", "left": {"name": "Zubr", "color": "tmavě zelená"}, "right": {"name": "Tchoř", "color": "červená"}},
    "b35.png": {"split": "vertical", "left": {"name": "Tipuloidea", "color": "zelená"}, "right": {"name": "Tchoř", "color": "hnědá"}},
    "b36.png": {"split": "vertical", "left": {"name": "Kočka divoká", "color": "červená"}, "right": {"name": "Tipuloidea", "color": "hnědá"}},
    "p1.png": {"split": "full", "name": "Bříza Pýřitá", "color": "zelená"},
    "p2.png": {"split": "horizontal", "top": {"name": "Bramborníček", "color": "oranžová"}, "bottom": {"name": "Mlok", "color": "tmavě zelená"}},
    "p3.png": {"split": "vertical", "left": {"name": "Netopýr Dürerův", "color": "oranžová"}, "right": {"name": "Zajíc", "color": "světle modrá"}},
    "p4.png": {"split": "full", "name": "Palma", "color": "zlatá"},
    "p5.png": {"split": "vertical", "left": {"name": "Zajíc", "color": "hnědá"}, "right": {"name": "Panda červená", "color": "bambusová"}},
    "p6.png": {"split": "horizontal", "top": {"name": "Červenka", "color": "zelená"}, "bottom": {"name": "Hryzec", "color": "žlutá"}},
    "p7.png": {"split": "vertical", "left": {"name": "Bizon", "color": "tmavě zelená"}, "right": {"name": "Čáp bílý", "color": "hnědá"}},
    "p8.png": {"split": "horizontal", "top": {"name": "Kardinál červený", "color": "červená"}, "bottom": {"name": "Světluška sayova", "color": "žlutá"}},
    "p9.png": {"split": "vertical", "left": {"name": "Ženetka", "color": "hnědá"}, "right": {"name": "Jezevec", "color": "tmavě zelená"}},
    "p10.png": {"split": "horizontal", "top": {"name": "Kukačka", "color": "zelená"}, "bottom": {"name": "Liška obecná", "color": "světle modrá"}},
    "p11.png": {"split": "vertical", "left": {"name": "Wapiti", "color": "zelená"}, "right": {"name": "Troll", "color": "světle modrá"}},
    "p12.png": {"split": "horizontal", "top": {"name": "Jmelí", "color": "žlutá"}, "bottom": {"name": "Tulipán lesní", "color": "oranžová"}},
    "p13.png": {"split": "vertical", "left": {"name": "Meeps", "color": "oranžová"}, "right": {"name": "Sele", "color": "světle modrá"}},
    "p14.png": {"split": "full", "name": "Dub cer", "color": "hnědá"},
    "p15.png": {"split": "full", "name": "Oh Tannenbaum", "color": "tmavě modrá"},
    "p16.png": {"split": "vertical", "left": {"name": "Liška polární", "color": "hnědá"}, "right": {"name": "Sobol", "color": "tmavě modrá"}},
    "p17.png": {"split": "horizontal", "top": {"name": "Straka australská", "color": "tmavě modrá"}, "bottom": {"name": "Ježura australská", "color": "žlutá"}},
    "p18.png": {"split": "full", "name": "Památná Lípa", "color": "žlutá"},
    "p19.png": {"split": "full", "name": "Kanadský javor", "color": "červená"},
    "p20.png": {"split": "horizontal", "top": {"name": "Arara-Azuil", "color": "červená"}, "bottom": {"name": "Guaraná", "color": "žlutá"}},
    "p21.png": {"split": "vertical", "left": {"name": "Čáp černý", "color": "tmavě zelená"}, "right": {"name": "Rys iberský", "color": "hnědá"}},
    "p22.png": {"split": "vertical", "left": {"name": "Ovce", "color": "zelená"}, "right": {"name": "Loupežník", "color": "hnědá"}},
    "p23.png": {"split": "horizontal", "top": {"name": "Dracula", "color": "hnědá"}, "bottom": {"name": "Paeonia", "color": "zelená"}},
    "p24.png": {"split": "horizontal", "top": {"name": "Cikáda", "color": "tmavě modrá"}, "bottom": {"name": "Mravenec", "color": "červená"}},
    "p25.png": {"split": "vertical", "left": {"name": "Karkulka", "color": "červená"}, "right": {"name": "Velký, zlý vlk", "color": "tmavě modrá"}},
    "p26.png": {"split": "horizontal", "top": {"name": "Gibon", "color": "tmavě modrá"}, "bottom": {"name": "Pita", "color": "tmavě zelená"}},
    "p27.png": {"split": "horizontal", "top": {"name": "Kolpík růžový", "color": "červená"}, "bottom": {"name": "Aligátor americký", "color": "hnědá"}},
    "p28.png": {"split": "horizontal", "top": {"name": "Žluťásek řešetlákový", "color": "světle modrá"}, "bottom": {"name": "Zábělník bahenní", "color": "modrý lísteček"}},
    "p29.png": {"split": "horizontal", "top": {"name": "Sojka Chocholatá", "color": "hnědá"}, "bottom": {"name": "Bobr", "color": "světle modrá"}},
    "p30.png": {"split": "full", "name": "Lookout", "color": null},
    "v1.png": {"split": "horizontal", "top": {"name": "Ledňáček", "color": "žlutá"}, "bottom": {"name": "Křižák", "color": "oranžová"}},
    "k15.png": {"split": "vertical", "left": {"name": "Los", "color": "žlutá"}, "right": {"name": "Hovnivál", "color": "šedá"}},
    "k16.png": {"split": "vertical", "left": {"name": "Los", "color": "vínová"}, "right": {"name": "Kojot", "color": "červená"}},
    "k17.png": {"split": "vertical", "left": {"name": "Dikobraz", "color": "oranžová"}, "right": {"name": "Los", "color": "šedá"}},
    "k18.png": {"split": "vertical", "left": {"name": "Puma americká", "color": "vínová"}, "right": {"name": "Los", "color": "hnědá"}},
    "k19.png": {"split": "vertical", "left": {"name": "Hovnivál", "color": "vínová"}, "right": {"name": "Kojot", "color": "žlutá"}},
    "k20.png": {"split": "vertical", "left": {"name": "Dikobraz", "color": "vínová"}, "right": {"name": "Hovnivál", "color": "červená"}},
    "k21.png": {"split": "vertical", "left": {"name": "Lasice", "color": "oranžová"}, "right": {"name": "Puma americká", "color": "šedá"}},
    "k22.png": {"split": "vertical", "left": {"name": "Kojot", "color": "vínová"}, "right": {"name": "Lasice", "color": "šedá"}},
    "k23.png": {"split": "vertical", "left": {"name": "Kojot", "color": "šedá"}, "right": {"name": "Puma americká", "color": "červená"}},
    "k24.png": {"split": "horizontal", "top": {"name": "Kolibřík", "color": "šedá"}, "bottom": {"name": "Smrž", "color": "vínová"}},
    "k25.png": {"split": "horizontal", "top": {"name": "Kolibřík", "color": "červená"}, "bottom": {"name": "Koniklec západní", "color": "šedá"}},
    "k26.png": {"split": "horizontal", "top": {"name": "Kolibřík", "color": "vínová"}, "bottom": {"name": "Brusinka", "color": "hnědá"}},
    "k27.png": {"split": "horizontal", "top": {"name": "Kolibřík", "color": "oranžová"}, "bottom": {"name": "Čmelák", "color": "šedá"}},
    "k28.png": {"split": "horizontal", "top": {"name": "Orel bělohlavý", "color": "žlutá"}, "bottom": {"name": "Smrž", "color": "šedá"}},
    "k29.png": {"split": "horizontal", "top": {"name": "Sojka stellerova", "color": "oranžová"}, "bottom": {"name": "Šťavel", "color": "vínová"}},
    "k30.png": {"split": "horizontal", "top": {"name": "Orel bělohlavý", "color": "vínová"}, "bottom": {"name": "Čmelák", "color": "červená"}},
    "k31.png": {"split": "horizontal", "top": {"name": "Papuchalk", "color": "vínová"}, "bottom": {"name": "Šťavel", "color": "žlutá"}},
    "k32.png": {"split": "horizontal", "top": {"name": "Papuchalk", "color": "červená"}, "bottom": {"name": "Brusinka", "color": "šedá"}},
    "k33.png": {"split": "horizontal", "top": {"name": "Sojka stellerova", "color": "vínová"}, "bottom": {"name": "Čmelák", "color": "oranžová"}},
    "k34.png": {"split": "horizontal", "top": {"name": "Sojka stellerova", "color": "šedá"}, "bottom": {"name": "Koniklec západní", "color": "vínová"}},
    "k35.png": {"split": "horizontal", "top": {"name": "Orel bělohlavý", "color": "oranžová"}, "bottom": {"name": "Šťavel", "color": "šedá"}},
    "k36.png": {"split": "vertical", "left": {"name": "Lasice", "color": "vínová"}, "right": {"name": "Dikobraz", "color": "šedá"}}
};
// ==========================================
// DEFINICE IKON A KATEGORIÍ
// ==========================================
const SHRUB_NAMES = [
    "Bez",
    "Líska",
    "Trnka"
];

const BUTTERFLY_NAMES = [
    "Perleťovec stříbropásek",
    "Batolec duhový",
    "Babočka osiková",
    "Babočka jilmová",
    "Babočka paví oko",
    "Jasoň alpský",
    "Babočka síťkovaná",
    "Žluťásek řešetlákový"
];

const INSECT_NAMES = [
    "Komár",
    "Drvodělka",
    "Mravenec",
    "Roháč",
    "Světluška",
    "Kobylka",
    "Včelí roj",
    "Tipuloidea",
    "Světluška sayova",
    "Cikáda",
    "Křižák",
    "Čmelák",
    "Hovnivál",
    ...BUTTERFLY_NAMES
];

const LIZARD_NAMES = [
    "Čolek",
    "Mlok",
    "Želva",
    "Rosnička",
    "Ropucha",
    "Aligátor americký"
];

const MUSHROOM_NAMES = [
    "Bedla",
    "Hřib",
    "Liška obecná",
    "Muchomůrka červená",
    "Stroček trubkovitý",
    "Smrž"
];

const PLANT_NAMES = [
    "Kapradina",
    "Jahodník",
    "Ostružiník",
    "Mech",
    "Borůvka",
    "Hořec",
    "Plesnivec alpský",
    "Náprstník",
    "Kopřiva",
    "Jmelí",
    "Tulipán lesní",
    "Guaraná",
    "Paeonia",
    "Zábělník bahenní",
    "Šťavel",
    "Brusinka",
    "Koniklec západní"
];

const PAW_NAMES = [
    "Svišť",
    "Zajíc bělák",
    "Jezevec",
    "Zajíc",
    "Liška",
    "Mýval",
    "Medvěd",
    "Kuna",
    "Rys",
    "Plch",
    "Vlk",
    "Ježek",
    "Krtek",
    "Veverka",
    "Hryzec",
    "Kočka divoká",
    "Tchoř",
    "Troll",
    "Meeps",
    "Liška polární",
    "Sobol",
    "Ježura australská",
    "Rys iberský",
    "Velký, zlý vlk",
    "Gibon",
    "Bobr",
    "Panda červená",
    "Ženetka",
    "Puma americká",
    "Dikobraz",
    "Lasice",
    "Kojot"
];

const ANTLER_NAMES = [
    "Jelen",
    "Srnec",
    "Daněk",
    "Wapiti",
    "Los"
];

const BIRD_NAMES = [
    "Jestřáb",
    "Strakapoud",
    "Pěnkava",
    "Puštík",
    "Hýl",
    "Sojka",
    "Orel",
    "Orlosup",
    "Krkavec",
    "Straka",
    "Slavík",
    "Sova pálená",
    "Bramborníček",
    "Červenka",
    "Kardinál červený",
    "Kukačka",
    "Straka australská",
    "Arara-Azuil",
    "Čáp bílý",
    "Čáp černý",
    "Pita",
    "Kolpík růžový",
    "Sojka Chocholatá",
    "Ledňáček",
    "Kolibřík",
    "Orel bělohlavý",
    "Sojka stellerova",
    "Papuchalk"
];

const BAT_NAMES = [
    "Netopýr ušatý",
    "Netopýr velkouchý",
    "Netopýr černý",
    "Vrápenec velký",
    "Netopýr Saviův",
    "Netopýr hvízdavý",
    "Netopýr Dürerův",
    "Dracula"
];

const HOOFED_NAMES = [
    "Jelen",
    "Srnec",
    "Daněk",
    "Prase divoké",
    "Sele",
    "Kamzík",
    "Kozorožec",
    "Prase divoké (♀)",
    "Zubr",
    "Bizon",
    "Wapiti",
    "Ovce",
    "Los"
];

const BOOT_NAMES = [
    "Dracula",
    "Karkulka",
    "Loupežník"
];

const SWAMP_NAMES = [
    "Zábělník bahenní",
    "Aligátor americký",
    "Kolpík růžový"
];

const PROMO_EDGE_ITEMS = new Set([
    "p6.png:Červenka",
    "p6.png:Hryzec",
    "p7.png:Bizon",
    "p7.png:Čáp bílý",
    "p8.png:Kardinál červený",
    "p8.png:Světluška sayova",
    "p12.png:Jmelí",
    "p12.png:Tulipán lesní",
    "p13.png:Meeps",
    "p13.png:Sele",
    "p24.png:Cikáda"
]);

// ==========================================
// POMOCNÉ FUNKCE
// ==========================================
function isAlpineCard(file) {
    return /^a\d+\.png$/i.test(file) || file === "modrin x7.png" || file === "borovice L x7.png";
}

function isCascadiaCard(file) {
    const lower = (file || "").toLowerCase();
    return /^k\d+\.png$/i.test(lower) || lower === "sekvoj x7.png" || lower === "zerav obrovský x7.png" || lower === "zerav obrovksý x7.png";
}

function isWoodlandEdgeCard(item) {
    return /^b\d+\.png$/i.test(item.file) || PROMO_EDGE_ITEMS.has(`${item.file.toLowerCase()}:${item.name}`);
}

function isShrub(name) {
    return SHRUB_NAMES.includes(name);
}

function isPlant(item) {
    return PLANT_NAMES.includes(item.name);
}

function hasMistletoe(slot) {
    return (slot.top || []).some(file => CARD_DB[file]?.top?.name === "Jmelí");
}

function isCardMutedByMistletoe() {
    return false;
}

function slotHasPlant(slot) {
    const topHas = (slot.top || []).some(f => PLANT_NAMES.includes(CARD_DB[f]?.top?.name));
    const bottomHas = (slot.bottom || []).some(f => PLANT_NAMES.includes(CARD_DB[f]?.bottom?.name));
    return topHas || bottomHas;
}

function slotHasPawOrHoofed(slot) {
    const check = (name) => PAW_NAMES.includes(name) || HOOFED_NAMES.includes(name);
    if ((slot.top || []).some(f => check(CARD_DB[f]?.top?.name))) return true;
    if ((slot.bottom || []).some(f => check(CARD_DB[f]?.bottom?.name))) return true;
    if ((slot.left || []).some(f => check(CARD_DB[f]?.left?.name))) return true;
    if ((slot.right || []).some(f => check(CARD_DB[f]?.right?.name))) return true;
    return false;
}

function extractPlayerItems(forest) {
    const trees = [];
    const topCards = [];
    const bottomCards = [];
    const leftCards = [];
    const rightCards = [];
    const allCards = [];

    (forest || []).forEach(slot => {
        const treeFile = slot.tree;
        const treeInfo = CARD_DB[treeFile];
        if (treeFile === "back.png") {
            trees.push({ file: treeFile, name: "Sazenice", color: null, slot });
        } else if (treeInfo && treeInfo.split === "full") {
            if (hasMistletoe(slot)) {
                trees.push({ file: treeFile, name: "Sazenice", color: null, slot });
            } else {
                trees.push({ file: treeFile, name: treeInfo.name, color: treeInfo.color, slot });
                allCards.push({ file: treeFile, name: treeInfo.name, color: treeInfo.color, position: "tree", slot });
            }
        }

        (slot.top || []).forEach(file => {
            const info = CARD_DB[file];
            if (info && info.top) {
                const item = { file, name: info.top.name, color: info.top.color, position: "top", slot };
                topCards.push(item);
                allCards.push(item);
            }
        });

        (slot.bottom || []).forEach(file => {
            const info = CARD_DB[file];
            if (info && info.bottom) {
                const item = { file, name: info.bottom.name, color: info.bottom.color, position: "bottom", slot };
                bottomCards.push(item);
                allCards.push(item);
            }
        });

        (slot.left || []).forEach(file => {
            const info = CARD_DB[file];
            if (info && info.left) {
                const item = { file, name: info.left.name, color: info.left.color, position: "left", slot };
                leftCards.push(item);
                allCards.push(item);
            }
        });

        (slot.right || []).forEach(file => {
            const info = CARD_DB[file];
            if (info && info.right) {
                const item = { file, name: info.right.name, color: info.right.color, position: "right", slot };
                rightCards.push(item);
                allCards.push(item);
            }
        });
    });

    return { trees, topCards, bottomCards, leftCards, rightCards, allCards };
}

function countByName(list, name) {
    return list.filter(item => item.name === name).length;
}

function countByColor(list, color) {
    if (!color) return 0;
    return list.filter(item => item.color === color).length;
}

function countDrvodelkaOnTree(animalsLR, treeName, onlyUnmuted = false) {
    return animalsLR.filter(item =>
        item.name === "Drvodělka" &&
        CARD_DB[item.slot.tree]?.name === treeName &&
        (!onlyUnmuted || !hasMistletoe(item.slot))
    ).length;
}

function butterflySetPoints(uniqueCount) {
    const map = { 0: 0, 1: 0, 2: 3, 3: 6, 4: 12, 5: 20, 6: 35, 7: 55, 8: 80 };
    return map[Math.min(8, uniqueCount)] || 0;
}

function calculateButterflySets(butterflyItems) {
    const counts = {};
    butterflyItems.forEach(item => {
        counts[item.name] = (counts[item.name] || 0) + 1;
    });

    const sets = [];
    let totalPoints = 0;

    while (true) {
        let setSize = 0;
        for (const name of Object.keys(counts)) {
            if (counts[name] > 0) {
                counts[name] -= 1;
                setSize += 1;
            }
        }
        if (setSize === 0) break;
        sets.push(setSize);
        totalPoints += butterflySetPoints(setSize);
    }

    return { sets, totalPoints };
}

function chestnutPoints(count) {
    if (count <= 0) return 0;
    if (count >= 7) return 49;
    return count * count;
}

function foxglovePoints(uniquePlantCount) {
    const map = { 0: 0, 1: 1, 2: 3, 3: 6, 4: 10, 5: 15 };
    return map[Math.min(5, uniquePlantCount)] || 0;
}

function iberianLynxPoints(hareCount) {
    const map = { 0: 0, 1: 0, 2: 3, 3: 6, 4: 12, 5: 20 };
    return map[Math.min(5, hareCount)] || 0;
}

// ==========================================
// HLAVNÍ FUNKCE PRO VÝPOČET SKÓRE HRÁČE
// ==========================================
function calculateScore(myForest, myCave, oppForest) {
    const me = extractPlayerItems(myForest);
    const opp = extractPlayerItems(oppForest);

    const breakdown = {
        trees: 0,
        top: 0,
        bottom: 0,
        leftRight: 0,
        cave: myCave || 0,
        total: 0,
        details: []
    };

    const addDetail = (category, label, points) => {
        if (points === 0) return;
        breakdown[category] += points;
        breakdown.details.push({ category, label, points });
    };

    const allMyCards = me.allCards;
    const allMyAnimalsLR = [...me.leftCards, ...me.rightCards];
    const oppAnimalsLR = [...opp.leftCards, ...opp.rightCards];

    const scorableTrees = me.trees.filter(t => !hasMistletoe(t.slot));
    const scorableTopCards = me.topCards.filter(c => !isCardMutedByMistletoe(c));
    const scorableBottomCards = me.bottomCards.filter(c => !isCardMutedByMistletoe(c));
    const scorableAnimalsLR = allMyAnimalsLR.filter(c => !isCardMutedByMistletoe(c));

    const myDrvodelkaCount = countByName(allMyAnimalsLR, "Drvodělka");
    const oppDrvodelkaCount = countByName(oppAnimalsLR, "Drvodělka");

    const myRealTreesAndSeedlings = me.trees.filter(t => !isShrub(t.name));
    const oppRealTreesAndSeedlings = opp.trees.filter(t => !isShrub(t.name));
    const treeIconCount = myRealTreesAndSeedlings.length;
    const seedlingCount = me.trees.filter(t => t.name === "Sazenice").length;
    const shrubCount = me.trees.filter(t => isShrub(t.name)).length;

    const treeCountWithDrvodelka = treeIconCount + myDrvodelkaCount;
    const oppTreeCountWithDrvodelka = oppRealTreesAndSeedlings.length + oppDrvodelkaCount;

    const plantCards = allMyCards.filter(isPlant);
    const plantCount = plantCards.length;
    const uniquePlantCount = new Set(plantCards.map(c => c.name)).size;
    const insectCount = allMyCards.filter(c => INSECT_NAMES.includes(c.name)).length;
    const nonButterflyInsectCount = allMyCards.filter(c => INSECT_NAMES.includes(c.name) && !BUTTERFLY_NAMES.includes(c.name)).length;
    const lizardCount = allMyCards.filter(c => LIZARD_NAMES.includes(c.name)).length;
    const mushroomCount = allMyCards.filter(c => MUSHROOM_NAMES.includes(c.name)).length;
    const pawCount = allMyCards.filter(c => PAW_NAMES.includes(c.name)).length;
    const antlerCount = allMyCards.filter(c => ANTLER_NAMES.includes(c.name)).length;
    const birdCount = allMyCards.filter(c => BIRD_NAMES.includes(c.name)).length;
    const uniqueBirds = new Set(allMyCards.filter(c => BIRD_NAMES.includes(c.name)).map(c => c.name)).size;
    const batCards = allMyCards.filter(c => BAT_NAMES.includes(c.name));
    const totalBats = batCards.length;
    const uniqueBats = new Set(batCards.map(c => c.name)).size;
    const hoofedCount = allMyCards.filter(c => HOOFED_NAMES.includes(c.name)).length;
    const bootCount = allMyCards.filter(c => BOOT_NAMES.includes(c.name)).length;
    const butterflyTotal = me.topCards.filter(c => BUTTERFLY_NAMES.includes(c.name)).length;
    const scorableButterflyItems = scorableTopCards.filter(c => BUTTERFLY_NAMES.includes(c.name));
    const alpineCardCount = allMyCards.filter(c => isAlpineCard(c.file)).length;
    const cascadiaCardCount = allMyCards.filter(c => isCascadiaCard(c.file)).length;
    const woodlandEdgeCount = allMyCards.filter(isWoodlandEdgeCard).length;
    const wineCount = countByColor(allMyCards, "vínová");
    const greenCount = countByColor(allMyCards, "zelená");
    const darkGreenCount = countByColor(allMyCards, "tmavě zelená");
    const brownCount = countByColor(allMyCards, "hnědá");
    const lightBlueCount = countByColor(allMyCards, "světle modrá");
    const yellowCount = countByColor(allMyCards, "žlutá");

    const TREE_SPECIES_ALIAS = {
        "Bříza Pýřitá": "Bříza",
        "Dub cer": "Dub",
        "Oh Tannenbaum": "Jedle",
        "Památná Lípa": "Lípa",
        "Kanadský javor": "Javor"
    };
    const treeNamesSet = new Set(
        myRealTreesAndSeedlings
            .filter(t => t.name !== "Sazenice" && !hasMistletoe(t.slot))
            .map(t => TREE_SPECIES_ALIAS[t.name] || t.name)
    );
    const fullyOccupiedTrees = (myForest || []).filter(slot => {
        const treeName = CARD_DB[slot.tree]?.name;
        const isSeedling = slot.tree === "back.png";
        return (
            (isSeedling || (!isShrub(treeName) && treeName !== "Lookout")) &&
            (slot.top || []).length > 0 &&
            (slot.bottom || []).length > 0 &&
            (slot.left || []).length > 0 &&
            (slot.right || []).length > 0
        );
    }).length;

    const emptyRealTrees = (myForest || []).filter(slot => {
        const treeInfo = CARD_DB[slot.tree];
        if (!treeInfo || treeInfo.split !== "full" || slot.tree === "back.png") return false;
        if (isShrub(treeInfo.name) || treeInfo.name === "Lookout") return false;
        const attached = (slot.top || []).length + (slot.bottom || []).length + (slot.left || []).length + (slot.right || []).length;
        return attached === 0;
    }).length;

    // ----------------------------
    // 1. STROMY (a keře = 0 b)
    // ----------------------------
    const bukTotal = countByName(me.trees, "Buk");
    const bukScorable = countByName(scorableTrees, "Buk");
    const bukDrvodelka = countDrvodelkaOnTree(allMyAnimalsLR, "Buk");
    const effectiveBukCount = bukTotal + bukDrvodelka;
    if (bukScorable > 0 && effectiveBukCount >= 4) {
        const drvodelkaNote = bukDrvodelka > 0 ? ` + ${bukDrvodelka}× drvodělka` : "";
        addDetail("trees", `Buk (×${bukScorable}${drvodelkaNote}, 4+ ks = 5 b/ks)`, bukScorable * 5);
    }

    const brizaCount = countByName(scorableTrees, "Bříza");
    if (brizaCount > 0) addDetail("trees", `Bříza (×${brizaCount}, 1 b/ks)`, brizaCount * 1);

    const brizaPyritaCount = countByName(scorableTrees, "Bříza Pýřitá");
    if (brizaPyritaCount > 0) addDetail("trees", `Bříza Pýřitá (×${brizaPyritaCount}, 1 b/ks)`, brizaPyritaCount * 1);

    const dubCount = countByName(scorableTrees, "Dub");
    if (dubCount > 0 && treeNamesSet.size >= 8) {
        addDetail("trees", `Dub (×${dubCount}, 8+ druhů stromů = 10 b/ks)`, dubCount * 10);
    }

    const dubCerCount = countByName(scorableTrees, "Dub cer");
    if (dubCerCount > 0) {
        addDetail("trees", `Dub cer (×${dubCerCount}, 1 b za kopytníka = ${hoofedCount})`, dubCerCount * hoofedCount);
    }

    const javorCount = countByName(scorableTrees, "Javor");
    if (javorCount > 0) {
        addDetail("trees", `Javor (×${javorCount}, 1 b za strom či sazenici = ${treeIconCount})`, javorCount * treeIconCount);
    }

    const kanadskyJavorCount = countByName(scorableTrees, "Kanadský javor");
    if (kanadskyJavorCount > 0) {
        const pts = kanadskyJavorCount * (plantCount + shrubCount);
        addDetail("trees", `Kanadský javor (×${kanadskyJavorCount}, 1 b za rostlinu [${plantCount}] + 1 b za keř [${shrubCount}])`, pts);
    }

    const kastanScorable = countByName(scorableTrees, "Kaštan");
    const kastanDrvodelka = countDrvodelkaOnTree(allMyAnimalsLR, "Kaštan", true);
    const effectiveKastanCount = kastanScorable + kastanDrvodelka;
    if (kastanScorable > 0) {
        const drvodelkaNote = kastanDrvodelka > 0 ? ` + ${kastanDrvodelka}× drvodělka = sada ${effectiveKastanCount}` : "";
        addDetail("trees", `Kaštan (×${kastanScorable}${drvodelkaNote})`, chestnutPoints(effectiveKastanCount));
    }

    const lipaTotal = countByName(me.trees, "Lípa");
    const lipaScorable = countByName(scorableTrees, "Lípa");
    const myLipaDrvodelka = countDrvodelkaOnTree(allMyAnimalsLR, "Lípa");
    const effectiveLipaCount = lipaTotal + myLipaDrvodelka;

    const oppLipaCount = countByName(opp.trees, "Lípa");
    const oppLipaDrvodelka = countDrvodelkaOnTree(oppAnimalsLR, "Lípa");
    const effectiveOppLipaCount = oppLipaCount + oppLipaDrvodelka;

    if (lipaScorable > 0) {
        const perLipa = effectiveLipaCount >= effectiveOppLipaCount ? 3 : 1;
        const compareNote = (myLipaDrvodelka > 0 || oppLipaDrvodelka > 0)
            ? `, porovnání ${effectiveLipaCount} vs ${effectiveOppLipaCount}`
            : "";
        addDetail("trees", `Lípa (×${lipaScorable}, ${perLipa} b/ks${compareNote})`, lipaScorable * perLipa);
    }

    const pamatnaLipaCount = countByName(scorableTrees, "Památná Lípa");
    if (pamatnaLipaCount > 0) {
        addDetail("trees", `Památná Lípa (×${pamatnaLipaCount}, 1 b za žlutou kartu = ${yellowCount})`, pamatnaLipaCount * yellowCount);
    }

    const jedleTrees = scorableTrees.filter(t => t.name === "Jedle");
    jedleTrees.forEach((t, i) => {
        const attached = (t.slot.top || []).length + (t.slot.bottom || []).length + (t.slot.left || []).length + (t.slot.right || []).length;
        if (attached > 0) addDetail("trees", `Jedle #${i + 1} (${attached} přiložených karet × 2 b)`, attached * 2);
    });

    const tannenbaumTrees = scorableTrees.filter(t => t.name === "Oh Tannenbaum");
    tannenbaumTrees.forEach((t, i) => {
        const attached = (t.slot.top || []).length + (t.slot.bottom || []).length + (t.slot.left || []).length + (t.slot.right || []).length;
        if (attached > 0) addDetail("trees", `Oh Tannenbaum #${i + 1} (${attached} přiložených karet × 2 b)`, attached * 2);
    });

    const boroviceCount = countByName(scorableTrees, "Borovice");
    if (boroviceCount > 0) addDetail("trees", `Borovice (×${boroviceCount}, 5 b/ks)`, boroviceCount * 5);

    const modrinCount = countByName(scorableTrees, "Modřín");
    if (modrinCount > 0) addDetail("trees", `Modřín (×${modrinCount}, 3 b/ks)`, modrinCount * 3);

    const boroviceLCount = countByName(scorableTrees, "Borovice limba");
    if (boroviceLCount > 0) {
        addDetail("trees", `Borovice limba (×${boroviceLCount}, 1 b za kartu z Alp = ${alpineCardCount})`, boroviceLCount * alpineCardCount);
    }

    const palmaCount = countByName(scorableTrees, "Palma");
    if (palmaCount > 0) {
        addDetail("trees", `Palma (×${palmaCount}, 1 b za ptáka = ${birdCount})`, palmaCount * birdCount);
    }

    const lookoutCount = countByName(scorableTrees, "Lookout");
    if (lookoutCount > 0) {
        addDetail("trees", `Lookout (×${lookoutCount}, 1 b za kartu s botou = ${bootCount})`, lookoutCount * bootCount);
    }

    // Kaskádie – stromy
    const sekvojFullCount = scorableTrees.filter(t => {
        if (t.name !== "Sekvoj") return false;
        const s = t.slot;
        return (s.top || []).length > 0 && (s.bottom || []).length > 0 && (s.left || []).length > 0 && (s.right || []).length > 0;
    }).length;
    if (sekvojFullCount > 0) {
        addDetail("trees", `Sekvoj (plně obsazená, ×${sekvojFullCount}, 10 b/ks)`, sekvojFullCount * 10);
    }

    const zeravCount = countByName(scorableTrees, "Zerav obrovský");
    if (zeravCount > 0) {
        addDetail("trees", `Zerav obrovský (×${zeravCount}, 2 b za vínovou kartu vč. sebe = ${wineCount})`, zeravCount * wineCount * 2);
    }

    // ----------------------------
    // 2. HORNÍ KARTY
    // ----------------------------
    if (scorableButterflyItems.length > 0) {
        const { sets, totalPoints } = calculateButterflySets(scorableButterflyItems);
        const setWord = sets.length === 1 ? "sada" : (sets.length <= 4 ? "sady" : "sad");
        addDetail("top", `Motýli (${sets.length} ${setWord}; druhů v sadě: ${sets.join(" + ")})`, totalPoints);
    }

    const jastrab = countByName(scorableTopCards, "Jestřáb");
    if (jastrab > 0) {
        addDetail("top", `Jestřáb (×${jastrab}, 3 b za kartu ptáka vč. sebe = ${birdCount})`, jastrab * birdCount * 3);
    }

    const veverkaOnDub = scorableTopCards.filter(c => c.name === "Veverka" && CARD_DB[c.slot.tree]?.name === "Dub").length;
    if (veverkaOnDub > 0) addDetail("top", `Veverka na Dubu (×${veverkaOnDub}, 5 b/ks)`, veverkaOnDub * 5);

    const pustik = countByName(scorableTopCards, "Puštík");
    if (pustik > 0) addDetail("top", `Puštík (×${pustik}, 5 b/ks)`, pustik * 5);

    const penkavaOnBuk = scorableTopCards.filter(c => c.name === "Pěnkava" && CARD_DB[c.slot.tree]?.name === "Buk").length;
    if (penkavaOnBuk > 0) addDetail("top", `Pěnkava na Buku (×${penkavaOnBuk}, 5 b/ks)`, penkavaOnBuk * 5);

    const hyl = countByName(scorableTopCards, "Hýl");
    if (hyl > 0) {
        addDetail("top", `Hýl (×${hyl}, 2 b za hmyz vč. motýlů = ${insectCount})`, hyl * insectCount * 2);
    }

    const strakapoud = countByName(scorableTopCards, "Strakapoud");
    if (strakapoud > 0 && treeCountWithDrvodelka >= oppTreeCountWithDrvodelka) {
        const note = (myDrvodelkaCount > 0 || oppDrvodelkaCount > 0)
            ? `nejvíce stromů vč. drvodělek ${treeCountWithDrvodelka} vs ${oppTreeCountWithDrvodelka}`
            : `nejvíce stromů ${treeCountWithDrvodelka} vs ${oppTreeCountWithDrvodelka}`;
        addDetail("top", `Strakapoud (×${strakapoud}, ${note} = 10 b/ks)`, strakapoud * 10);
    }

    const sojka = countByName(scorableTopCards, "Sojka");
    if (sojka > 0) addDetail("top", `Sojka (×${sojka}, 3 b/ks)`, sojka * 3);

    const orel = countByName(scorableTopCards, "Orel");
    if (orel > 0) {
        addDetail("top", `Orel (×${orel}, 1 b za tlapku [${pawCount}] + 1 b za ještěrku [${lizardCount}])`, orel * (pawCount + lizardCount));
    }

    const orlosup = countByName(scorableTopCards, "Orlosup");
    if (orlosup > 0) addDetail("top", `Orlosup (×${orlosup}, 1 b za kartu v jeskyni)`, orlosup * (myCave || 0));

    const krkavec = countByName(scorableTopCards, "Krkavec");
    if (krkavec > 0) addDetail("top", `Krkavec (×${krkavec}, 5 b/ks)`, krkavec * 5);

    // Pomezí – horní
    const straka = countByName(scorableTopCards, "Straka");
    if (straka > 0) addDetail("top", `Straka (×${straka}, 3 b/ks)`, straka * 3);

    const slavikOnShrub = scorableTopCards.filter(c => c.name === "Slavík" && isShrub(CARD_DB[c.slot.tree]?.name)).length;
    if (slavikOnShrub > 0) addDetail("top", `Slavík na keři (×${slavikOnShrub}, 5 b/ks)`, slavikOnShrub * 5);

    const sovaPalena = countByName(scorableTopCards, "Sova pálená");
    if (sovaPalena > 0) addDetail("top", `Sova pálená (×${sovaPalena}, 3 b za netopýra = ${totalBats})`, sovaPalena * totalBats * 3);

    // Promo – horní
    const brambornicek = countByName(scorableTopCards, "Bramborníček");
    if (brambornicek > 0) addDetail("top", `Bramborníček (×${brambornicek}, 1 b za rostlinu = ${plantCount})`, brambornicek * plantCount);

    const cervenka = countByName(scorableTopCards, "Červenka");
    if (cervenka > 0) addDetail("top", `Červenka (×${cervenka}, 1 b za hmyz = ${insectCount})`, cervenka * insectCount);

    const kardinal = countByName(scorableTopCards, "Kardinál červený");
    if (kardinal > 0) addDetail("top", `Kardinál (×${kardinal}, 5 b/ks)`, kardinal * 5);

    const kukacka = countByName(scorableTopCards, "Kukačka");
    if (kukacka > 0) addDetail("top", `Kukačka (×${kukacka}, 7 b/ks)`, kukacka * 7);

    const jmeli = countByName(scorableTopCards, "Jmelí");
    if (jmeli > 0) addDetail("top", `Jmelí (×${jmeli}, 1 b za rostlinu vč. sebe = ${plantCount})`, jmeli * plantCount);

    const strakaAustralska = countByName(scorableTopCards, "Straka australská");
    if (strakaAustralska > 0 && treeIconCount <= 6) {
        addDetail("top", `Straka australská (×${strakaAustralska}, ≤6 stromů/sazenic [${treeIconCount}] = 7 b/ks)`, strakaAustralska * 7);
    }

    const arara = countByName(scorableTopCards, "Arara-Azuil");
    if (arara > 0) addDetail("top", `Arara-Azuil (×${arara}, 7 b/ks)`, arara * 7);

    const dracula = countByName(scorableTopCards, "Dracula");
    if (dracula > 0) {
        const pts = dracula * (pawCount * 2 + bootCount * 2);
        addDetail("top", `Dracula (×${dracula}, 2 b za tlapku [${pawCount}] + 2 b za botu vč. sebe [${bootCount}])`, pts);
    }

    const cikadaOnPlant = scorableTopCards.filter(c => c.name === "Cikáda" && slotHasPlant(c.slot)).length;
    if (cikadaOnPlant > 0) addDetail("top", `Cikáda u rostliny (×${cikadaOnPlant}, 10 b/ks)`, cikadaOnPlant * 10);

    const gibbon = countByName(scorableTopCards, "Gibon");
    if (gibbon > 0) {
        const perGibbon = plantCount >= 3 ? 15 : (plantCount >= 1 ? 5 : 0);
        if (perGibbon > 0) addDetail("top", `Gibon (×${gibbon}, rostlin: ${plantCount} = ${perGibbon} b/ks)`, gibbon * perGibbon);
    }

    const spoonbill = countByName(scorableTopCards, "Kolpík růžový");
    if (spoonbill > 0) addDetail("top", `Kolpík růžový (×${spoonbill}, 1 b za ptáka vč. sebe = ${birdCount})`, spoonbill * birdCount);

    const sojkaChocholata = countByName(scorableTopCards, "Sojka Chocholatá");
    if (sojkaChocholata > 0) addDetail("top", `Sojka Chocholatá (×${sojkaChocholata}, 3 b/ks)`, sojkaChocholata * 3);

    // Custom – horní
    const lednacek = countByName(scorableTopCards, "Ledňáček");
    if (lednacek > 0) {
        addDetail("top", `Ledňáček (×${lednacek}, 3 b za ještěrku = ${lizardCount})`, lednacek * lizardCount * 3);
    }

    // Kaskádie – horní
    const kolibrik = countByName(scorableTopCards, "Kolibřík");
    if (kolibrik > 0) {
        addDetail("top", `Kolibřík (×${kolibrik}, 4 b za hmyz mimo motýly = ${nonButterflyInsectCount})`, kolibrik * nonButterflyInsectCount * 4);
    }

    const orelBelohlavy = countByName(scorableTopCards, "Orel bělohlavý");
    if (orelBelohlavy > 0) {
        addDetail("top", `Orel bělohlavý (×${orelBelohlavy}, ptáci vč. sebe [${birdCount}] + tlapky [${pawCount}])`, orelBelohlavy * (birdCount + pawCount));
    }

    const sojkaStellerova = scorableTopCards.filter(c => {
        if (c.name !== "Sojka stellerova") return false;
        const treeName = CARD_DB[c.slot.tree]?.name;
        return treeName === "Sekvoj" || treeName === "Zerav obrovský";
    }).length;
    if (sojkaStellerova > 0) {
        addDetail("top", `Sojka stellerova na Sekvoji/Zeravu (×${sojkaStellerova}, 5 b/ks)`, sojkaStellerova * 5);
    }

    const papuchalk = countByName(scorableTopCards, "Papuchalk");
    if (papuchalk > 0) {
        const perPapuchalk = Math.max(0, 25 - 5 * butterflyTotal);
        addDetail("top", `Papuchalk (×${papuchalk}, motýlů: ${butterflyTotal} = ${perPapuchalk} b/ks)`, papuchalk * perPapuchalk);
    }

    // ----------------------------
    // 3. SPODNÍ KARTY
    // ----------------------------
    const mravenec = countByName(scorableBottomCards, "Mravenec");
    if (mravenec > 0) addDetail("bottom", `Mravenec (×${mravenec}, 2 b za kartu dole)`, mravenec * me.bottomCards.length * 2);

    const rohac = countByName(scorableBottomCards, "Roháč");
    if (rohac > 0) addDetail("bottom", `Roháč (×${rohac}, 1 b za kartu s tlapkou = ${pawCount})`, rohac * pawCount);

    const totalFireflies = me.bottomCards.filter(c => c.name === "Světluška" || c.name === "Světluška sayova").length;
    const scorableFireflies = scorableBottomCards.filter(c => c.name === "Světluška" || c.name === "Světluška sayova").length;
    if (scorableFireflies > 0) {
        const ptsMap = { 1: 0, 2: 10, 3: 15, 4: 20 };
        const pts = ptsMap[Math.min(4, totalFireflies)] || 0;
        const note = totalFireflies !== scorableFireflies ? ` (vč. zrušených Jmelím = ${totalFireflies})` : "";
        addDetail("bottom", `Světluška + Světluška Sayova (×${scorableFireflies}${note})`, pts);
    }

    const jezek = countByName(scorableBottomCards, "Ježek");
    if (jezek > 0) addDetail("bottom", `Ježek (×${jezek}, 2 b za motýla = ${butterflyTotal})`, jezek * butterflyTotal * 2);

    const kapradina = countByName(scorableBottomCards, "Kapradina");
    if (kapradina > 0) addDetail("bottom", `Kapradina (×${kapradina}, 6 b za ještěrku/obojživelníka = ${lizardCount})`, kapradina * lizardCount * 6);

    const jahodnik = countByName(scorableBottomCards, "Jahodník");
    if (jahodnik > 0 && treeNamesSet.size >= 8) {
        addDetail("bottom", `Jahodník (×${jahodnik}, 8+ druhů stromů = 10 b/ks)`, jahodnik * 10);
    }

    const ostruzinik = countByName(scorableBottomCards, "Ostružiník");
    if (ostruzinik > 0) addDetail("bottom", `Ostružiník (×${ostruzinik}, 2 b za rostlinu = ${plantCount})`, ostruzinik * plantCount * 2);

    const mech = countByName(scorableBottomCards, "Mech");
    if (mech > 0 && treeCountWithDrvodelka >= 10) {
        const note = myDrvodelkaCount > 0
            ? `10+ stromů vč. sazenic a drvodělek = ${treeCountWithDrvodelka}`
            : `10+ stromů vč. sazenic = ${treeCountWithDrvodelka}`;
        addDetail("bottom", `Mech (×${mech}, ${note} = 10 b/ks)`, mech * 10);
    }

    const rosnicka = countByName(scorableBottomCards, "Rosnička");
    if (rosnicka > 0) {
        const komar = countByName(allMyAnimalsLR, "Komár");
        addDetail("bottom", `Rosnička (×${rosnicka}, 5 b za komára)`, rosnicka * komar * 5);
    }

    const sharedToads = scorableBottomCards.filter(c => {
        if (c.name !== "Ropucha") return false;
        const toadsOnSlot = (c.slot.bottom || []).filter(f => CARD_DB[f]?.bottom?.name === "Ropucha").length;
        return toadsOnSlot >= 2;
    }).length;
    if (sharedToads > 0) {
        addDetail("bottom", `Ropucha (sdílí prostor s ropuchou, ×${sharedToads}, 5 b/ks)`, sharedToads * 5);
    }

    const zelva = countByName(scorableBottomCards, "Želva");
    if (zelva > 0) addDetail("bottom", `Želva (×${zelva}, 5 b/ks)`, zelva * 5);

    const mlok = countByName(scorableBottomCards, "Mlok");
    if (mlok > 0) {
        const ptsMap = { 1: 5, 2: 15, 3: 25 };
        addDetail("bottom", `Mlok (×${mlok})`, ptsMap[Math.min(3, mlok)] || 0);
    }

    const colek = countByName(scorableBottomCards, "Čolek");
    if (colek > 0) addDetail("bottom", `Čolek (×${colek}, 2 b za hmyz vč. motýlů = ${insectCount})`, colek * insectCount * 2);

    const boruvka = countByName(scorableBottomCards, "Borůvka");
    if (boruvka > 0) addDetail("bottom", `Borůvka (×${boruvka}, 2 b za druh ptáka = ${uniqueBirds})`, boruvka * uniqueBirds * 2);

    const horec = countByName(scorableBottomCards, "Hořec");
    if (horec > 0) addDetail("bottom", `Hořec (×${horec}, 3 b za motýla = ${butterflyTotal})`, horec * butterflyTotal * 3);

    const plesnivec = countByName(scorableBottomCards, "Plesnivec alpský");
    if (plesnivec > 0) addDetail("bottom", `Plesnivec alpský (×${plesnivec}, 3 b/ks)`, plesnivec * 3);

    // Pomezí – spodní
    const naprstnik = countByName(scorableBottomCards, "Náprstník");
    if (naprstnik > 0) {
        const perCard = foxglovePoints(uniquePlantCount);
        addDetail("bottom", `Náprstník (×${naprstnik}, druhů rostlin: ${uniquePlantCount} = ${perCard} b/ks)`, naprstnik * perCard);
    }

    const kopriva = countByName(scorableBottomCards, "Kopřiva");
    if (kopriva > 0) addDetail("bottom", `Kopřiva (×${kopriva}, 2 b za motýla = ${butterflyTotal})`, kopriva * butterflyTotal * 2);

    const kobylka = countByName(scorableBottomCards, "Kobylka");
    if (kobylka > 0) addDetail("bottom", `Kobylka (×${kobylka}, 1 b za hmyz vč. sebe = ${insectCount})`, kobylka * insectCount);

    const hryzec = countByName(scorableBottomCards, "Hryzec");
    if (hryzec > 0) addDetail("bottom", `Hryzec (×${hryzec}, 0 b - efekt)`, 0);

    // Promo – spodní
    const tulipan = countByName(scorableBottomCards, "Tulipán lesní");
    if (tulipan > 0) addDetail("bottom", `Tulipán lesní (×${tulipan}, 3 b/ks)`, tulipan * 3);

    const jezura = countByName(scorableBottomCards, "Ježura australská");
    if (jezura > 0) addDetail("bottom", `Ježura australská (×${jezura}, 5 b/ks)`, jezura * 5);

    const guarana = countByName(scorableBottomCards, "Guaraná");
    if (guarana > 0) addDetail("bottom", `Guaraná (×${guarana}, 2 b/ks)`, guarana * 2);

    const paeonia = countByName(scorableBottomCards, "Paeonia");
    if (paeonia > 0 && countByName(allMyCards, "Strakapoud") >= 1) {
        addDetail("bottom", `Paeonia (×${paeonia}, při alespoň 1 Strakapoudovi = 10 b/ks)`, paeonia * 10);
    }

    const pitta = countByName(scorableBottomCards, "Pita");
    if (pitta > 0) {
        addDetail("bottom", `Pita (×${pitta}, 1 b za hmyz [${insectCount}] + 1 b za ještěrku [${lizardCount}])`, pitta * (insectCount + lizardCount));
    }

    const aligator = countByName(scorableBottomCards, "Aligátor americký");
    if (aligator > 0) {
        const preyAndGroup = pawCount + lizardCount + birdCount + hoofedCount + bootCount;
        addDetail(
            "bottom",
            `Aligátor (×${aligator}, tlapka [${pawCount}] + ještěrka [${lizardCount}] + pták [${birdCount}] + kopyto [${hoofedCount}] + bota [${bootCount}])`,
            aligator * preyAndGroup
        );
    }

   const marsh = countByName(scorableBottomCards, "Zábělník bahenní");
    if (marsh > 0) {
        const perMarsh = treeIconCount <= 5 ? 15 : (treeIconCount <= 10 ? 7 : 3);
        addDetail("bottom", `Zábělník bahenní (×${marsh}, ${treeIconCount} stromů/sazenic = ${perMarsh} b/ks)`, marsh * perMarsh);
    }

    const bobr = countByName(scorableBottomCards, "Bobr");
    if (bobr > 0) addDetail("bottom", `Bobr (×${bobr}, 1 b/ks)`, bobr * 1);

    // Custom – spodní
    const krizak = countByName(scorableBottomCards, "Křižák");
    if (krizak > 0) {
        const caveCount = myCave || 0;
        addDetail("bottom", `Křižák (×${krizak}, 2 b za kartu v jeskyni = ${caveCount})`, krizak * caveCount * 2);
    }

    // Kaskádie – spodní
    const stavelAlone = scorableBottomCards.filter(c => {
        if (c.name !== "Šťavel") return false;
        const s = c.slot;
        const totalAttached = (s.top || []).length + (s.bottom || []).length + (s.left || []).length + (s.right || []).length;
        return totalAttached === 1;
    }).length;
    if (stavelAlone > 0) {
        addDetail("bottom", `Šťavel (jediná karta na stromě, ×${stavelAlone}, 10 b/ks)`, stavelAlone * 10);
    }

    const brusinka = countByName(scorableBottomCards, "Brusinka");
    if (brusinka > 0) {
        addDetail("bottom", `Brusinka (×${brusinka}, 2 b za rostlinu vč. sebe = ${plantCount})`, brusinka * plantCount * 2);
    }

    const smrz = countByName(scorableBottomCards, "Smrž");
    if (smrz > 0) addDetail("bottom", `Smrž (×${smrz}, 0 b - efekt)`, 0);

    const cmelak = countByName(scorableBottomCards, "Čmelák");
    if (cmelak > 0 && emptyRealTrees > 0) {
        addDetail("bottom", `Čmelák (×${cmelak}, prázdných stromů: ${emptyRealTrees} × 5 b)`, cmelak * emptyRealTrees * 5);
    }

    const koniklec = countByName(scorableBottomCards, "Koniklec západní");
    if (koniklec > 0) addDetail("bottom", `Koniklec západní (×${koniklec}, 4 b/ks)`, koniklec * 4);

    // ----------------------------
    // 4. LEVÉ A PRAVÉ KARTY (+ sada netopýrů vč. Draculy nahoře)
    // ----------------------------
    const totalHares = countByName(allMyAnimalsLR, "Zajíc") + countByName(allMyAnimalsLR, "Zajíc bělák");
    const scorableHares = countByName(scorableAnimalsLR, "Zajíc") + countByName(scorableAnimalsLR, "Zajíc bělák");
    if (scorableHares > 0) {
        addDetail(
            "leftRight",
            `Zajíc + Zajíc bělák (×${scorableHares}, sada na druhou = ${scorableHares}²)`,
            scorableHares * scorableHares
        );
    }

    const liska = countByName(scorableAnimalsLR, "Liška");
    if (liska > 0) addDetail("leftRight", `Liška (×${liska}, 2 b za zajíce = ${totalHares})`, liska * totalHares * 2);

    const liskaPolarni = countByName(scorableAnimalsLR, "Liška polární");
    if (liskaPolarni > 0) addDetail("leftRight", `Liška polární (×${liskaPolarni}, 2 b za zajíce = ${totalHares})`, liskaPolarni * totalHares * 2);

    const rys = countByName(scorableAnimalsLR, "Rys");
    const allSrnecCount = countByName(allMyAnimalsLR, "Srnec");
    if (rys > 0 && allSrnecCount > 0) {
        addDetail("leftRight", `Rys (×${rys}, 10 b/ks při srnci)`, rys * 10);
    }

    const rysIbersky = countByName(scorableAnimalsLR, "Rys iberský");
    if (rysIbersky > 0) {
        const perLynx = iberianLynxPoints(totalHares);
        addDetail("leftRight", `Rys iberský (×${rysIbersky}, zajíců: ${totalHares} = ${perLynx} b/ks)`, rysIbersky * perLynx);
    }

    const srnecCards = scorableAnimalsLR.filter(c => c.name === "Srnec");
    srnecCards.forEach((s, i) => {
        const sameColorCount = countByColor(allMyCards, s.color);
        addDetail("leftRight", `Srnec #${i + 1} (${s.color}, karet: ${sameColorCount} × 3 b)`, sameColorCount * 3);
    });

    const vlk = countByName(scorableAnimalsLR, "Vlk");
    if (vlk > 0) addDetail("leftRight", `Vlk (×${vlk}, 5 b za kartu paroží = ${antlerCount})`, vlk * antlerCount * 5);

    const seleTotal = countByName(allMyAnimalsLR, "Sele");
    const seleScorable = countByName(scorableAnimalsLR, "Sele");
    if (seleScorable > 0) addDetail("leftRight", `Sele (×${seleScorable}, 1 b/ks)`, seleScorable * 1);

    const prase = countByName(scorableAnimalsLR, "Prase divoké");
    if (prase > 0 && seleTotal > 0) addDetail("leftRight", `Prase divoké (×${prase}, 10 b při selati)`, prase * 10);

    const praseSamice = countByName(scorableAnimalsLR, "Prase divoké (♀)");
    if (praseSamice > 0 && seleTotal > 0) {
        addDetail("leftRight", `Prase divoké (♀) (×${praseSamice}, selat: ${seleTotal} × 10 b)`, praseSamice * seleTotal * 10);
    }

    const jelen = countByName(scorableAnimalsLR, "Jelen");
    if (jelen > 0) {
        addDetail("leftRight", `Jelen (×${jelen}, 1 b za strom/sazenici [${treeIconCount}] + rostlinu [${plantCount}])`, jelen * (treeIconCount + plantCount));
    }

    const danek = countByName(scorableAnimalsLR, "Daněk");
    if (danek > 0) addDetail("leftRight", `Daněk (×${danek}, 3 b za kopytníka = ${hoofedCount})`, danek * hoofedCount * 3);

    const kuna = countByName(scorableAnimalsLR, "Kuna");
    if (kuna > 0) addDetail("leftRight", `Kuna (×${kuna}, 5 b za plně obsazený strom)`, kuna * fullyOccupiedTrees * 5);

    const jezevec = countByName(scorableAnimalsLR, "Jezevec");
    if (jezevec > 0) addDetail("leftRight", `Jezevec (×${jezevec}, 2 b/ks)`, jezevec * 2);

    const myval = countByName(scorableAnimalsLR, "Mýval");
    if (myval > 0) addDetail("leftRight", `Mýval (×${myval}, 0 b - efekt)`, 0);

    const komar = countByName(scorableAnimalsLR, "Komár");
    if (komar > 0) addDetail("leftRight", `Komár (×${komar}, 1 b za netopýra = ${totalBats})`, komar * totalBats);

    const scorableBats = batCards.filter(c => !isCardMutedByMistletoe(c)).length;
    if (uniqueBats >= 3 && scorableBats > 0) {
        const scorableDraculaCount = batCards.filter(c => c.name === "Dracula" && !isCardMutedByMistletoe(c)).length;
        const pts = scorableBats * 5 - scorableDraculaCount * 5;
        const draculaNote = scorableDraculaCount > 0 ? ` - ${scorableDraculaCount * 5} b za Draculu` : "";
        addDetail("leftRight", `Netopýři (${scorableBats} ks vč. Draculy, druhů: ${uniqueBats} = 5 b/ks${draculaNote})`, pts);
    }

    const plchWithBat = scorableAnimalsLR.filter(c =>
        c.name === "Plch" && (
            (c.slot.left || []).some(f => BAT_NAMES.includes(CARD_DB[f]?.left?.name)) ||
            (c.slot.right || []).some(f => BAT_NAMES.includes(CARD_DB[f]?.right?.name)) ||
            (c.slot.top || []).some(f => BAT_NAMES.includes(CARD_DB[f]?.top?.name))
        )
    ).length;
    if (plchWithBat > 0) addDetail("leftRight", `Plch u netopýra (×${plchWithBat}, 15 b/ks)`, plchWithBat * 15);

    const kamzikCards = scorableAnimalsLR.filter(c => c.name === "Kamzík");
    kamzikCards.forEach((k, i) => {
        const sameColorCount = countByColor(allMyCards, k.color);
        addDetail("leftRight", `Kamzík #${i + 1} (${k.color}, karet: ${sameColorCount} × 3 b)`, sameColorCount * 3);
    });

    const svist = countByName(scorableAnimalsLR, "Svišť");
    if (svist > 0) addDetail("leftRight", `Svišť (×${svist}, 3 b za druh rostliny = ${uniquePlantCount})`, svist * uniquePlantCount * 3);

    const kozorozec = countByName(scorableAnimalsLR, "Kozorožec");
    if (kozorozec > 0) addDetail("leftRight", `Kozorožec (×${kozorozec}, 10 b/ks)`, kozorozec * 10);

    const tetrev = countByName(scorableAnimalsLR, "Tetřev");
    if (tetrev > 0) addDetail("leftRight", `Tetřev (×${tetrev}, 1 b za rostlinu = ${plantCount})`, tetrev * plantCount);

    // Pomezí – vlevo/vpravo
    const zubr = countByName(scorableAnimalsLR, "Zubr");
    if (zubr > 0) {
        addDetail("leftRight", `Zubr (×${zubr}, 2 b za tmavě zelenou [${darkGreenCount}] + hnědou [${brownCount}])`, zubr * 2 * (darkGreenCount + brownCount));
    }

    const kockaDivoka = countByName(scorableAnimalsLR, "Kočka divoká");
    if (kockaDivoka > 0) {
        addDetail("leftRight", `Kočka divoká (×${kockaDivoka}, 1 b za kartu z Pomezí = ${woodlandEdgeCount})`, kockaDivoka * woodlandEdgeCount);
    }

    const tchorAlone = scorableAnimalsLR.filter(c => {
        if (c.name !== "Tchoř") return false;
        const attachedTotal = (c.slot.top || []).length + (c.slot.bottom || []).length + (c.slot.left || []).length + (c.slot.right || []).length;
        return attachedTotal === 1;
    }).length;
    if (tchorAlone > 0) addDetail("leftRight", `Tchoř (jediná karta u stromu, ×${tchorAlone}, 10 b/ks)`, tchorAlone * 10);

    const tipuloidea = countByName(scorableAnimalsLR, "Tipuloidea");
    if (tipuloidea > 0) addDetail("leftRight", `Tipuloidea (×${tipuloidea}, 1 b za netopýra = ${totalBats})`, tipuloidea * totalBats);

    const vceliRoj = countByName(scorableAnimalsLR, "Včelí roj");
    if (vceliRoj > 0) addDetail("leftRight", `Včelí roj (×${vceliRoj}, 1 b za rostlinu = ${plantCount})`, vceliRoj * plantCount);

    // Promo – vlevo/vpravo
    const bizon = countByName(scorableAnimalsLR, "Bizon");
    if (bizon > 0) {
        addDetail("leftRight", `Bizon (×${bizon}, 2 b za tmavě zelenou [${darkGreenCount}] + hnědou [${brownCount}])`, bizon * 2 * (darkGreenCount + brownCount));
    }

    const capBily = countByName(scorableAnimalsLR, "Čáp bílý");
    if (capBily > 0) {
        addDetail("leftRight", `Čáp Bílý (×${capBily}, 1 b za hmyz [${insectCount}] + 1 b za ještěrku [${lizardCount}])`, capBily * (insectCount + lizardCount));
    }

    const panda = countByName(scorableAnimalsLR, "Panda červená");
    if (panda > 0) addDetail("leftRight", `Panda červená (×${panda}, 2 b/ks)`, panda * 2);

    const zenetka = countByName(scorableAnimalsLR, "Ženetka");
    if (zenetka > 0) addDetail("leftRight", `Ženetka (×${zenetka}, 5 b/ks)`, zenetka * 5);

    const wapiti = countByName(scorableAnimalsLR, "Wapiti");
    if (wapiti > 0) {
        const pts = wapiti * 2 * (seedlingCount + lightBlueCount + greenCount);
        addDetail(
            "leftRight",
            `Wapiti (×${wapiti}, 2 b za sazenici [${seedlingCount}] + světle modrou [${lightBlueCount}] + zelenou [${greenCount}])`,
            pts
        );
    }

    const troll = countByName(scorableAnimalsLR, "Troll");
    if (troll > 0) addDetail("leftRight", `Troll (×${troll}, 1 b za strom/sazenici = ${treeIconCount})`, troll * treeIconCount);

    const meeps = countByName(scorableAnimalsLR, "Meeps");
    if (meeps > 0) addDetail("leftRight", `Meeps (×${meeps}, 1 b za kartu z Pomezí = ${woodlandEdgeCount})`, meeps * woodlandEdgeCount);

    const sobol = countByName(scorableAnimalsLR, "Sobol");
    if (sobol > 0) addDetail("leftRight", `Sobol (×${sobol}, 3 b za tlapku vč. sebe = ${pawCount})`, sobol * pawCount * 3);

    const capCernyClean = scorableAnimalsLR.filter(c => c.name === "Čáp černý" && !slotHasPawOrHoofed(c.slot)).length;
    if (capCernyClean > 0) addDetail("leftRight", `Čáp černý (bez tlapky/kopyta na stromě, ×${capCernyClean}, 7 b/ks)`, capCernyClean * 7);

    const ovce = countByName(scorableAnimalsLR, "Ovce");
    if (ovce > 0) addDetail("leftRight", `Ovce (×${ovce}, 3 b za kopytníka vč. sebe = ${hoofedCount})`, ovce * hoofedCount * 3);

    const loupeznik = countByName(scorableAnimalsLR, "Loupežník");
    if (loupeznik > 0) addDetail("leftRight", `Loupežník (×${loupeznik}, 7 b/ks)`, loupeznik * 7);

    const karkulka = countByName(scorableAnimalsLR, "Karkulka");
    if (karkulka > 0) addDetail("leftRight", `Karkulka (×${karkulka}, 10 b za houbu = ${mushroomCount})`, karkulka * mushroomCount * 10);

    const velkyZlyVlk = countByName(scorableAnimalsLR, "Velký, zlý vlk");
    if (velkyZlyVlk > 0) addDetail("leftRight", `Velký, zlý vlk (×${velkyZlyVlk}, 5 b za kartu s botou = ${bootCount})`, velkyZlyVlk * bootCount * 5);

    // Kaskádie – vlevo/vpravo
    const puma = countByName(scorableAnimalsLR, "Puma americká");
    if (puma > 0) {
        const caveCount = myCave || 0;
        addDetail("leftRight", `Puma americká (×${puma}, 2 b za kartu v jeskyni = ${caveCount})`, puma * caveCount * 2);
    }

    const losCards = scorableAnimalsLR.filter(c => c.name === "Los");
    losCards.forEach((l, i) => {
        const sameColorCount = countByColor(allMyCards, l.color);
        addDetail("leftRight", `Los #${i + 1} (${l.color}, zahraných karet: ${sameColorCount} × 3 b)`, sameColorCount * 3);
    });

    const dikobraz = countByName(scorableAnimalsLR, "Dikobraz");
    if (dikobraz > 0) {
        addDetail("leftRight", `Dikobraz (×${dikobraz}, 1 b za kartu z Kaskádie = ${cascadiaCardCount})`, dikobraz * cascadiaCardCount);
    }

    const lasice = countByName(scorableAnimalsLR, "Lasice");
    if (lasice > 0) {
        const trees2or3 = (myForest || []).filter(slot => {
            const sides = [
                (slot.top || []).length > 0,
                (slot.bottom || []).length > 0,
                (slot.left || []).length > 0,
                (slot.right || []).length > 0
            ].filter(Boolean).length;
            return sides === 2 || sides === 3;
        }).length;
        if (trees2or3 > 0) {
            addDetail("leftRight", `Lasice (×${lasice}, stromů se 2–3 stranami: ${trees2or3} × 3 b)`, lasice * trees2or3 * 3);
        }
    }

    const kojot = countByName(scorableAnimalsLR, "Kojot");
    if (kojot > 0) {
        addDetail("leftRight", `Kojot (×${kojot}, 3 b za paroží = ${antlerCount})`, kojot * antlerCount * 3);
    }

    const hovnival = countByName(scorableAnimalsLR, "Hovnivál");
    if (hovnival > 0) {
        addDetail("leftRight", `Hovnivál (×${hovnival}, 2 b za ještěrku/obojživelníka = ${lizardCount})`, hovnival * lizardCount * 2);
    }

    // ----------------------------
    // 5. JESKYNĚ
    // ----------------------------
    if (breakdown.cave > 0) {
        breakdown.details.push({ category: "cave", label: `Jeskyně (${breakdown.cave} karet × 1 b)`, points: breakdown.cave });
    }

    breakdown.total = breakdown.trees + breakdown.top + breakdown.bottom + breakdown.leftRight + breakdown.cave;
    return breakdown;
}
