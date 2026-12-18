// ==========================================
// AUTOMATICKÉ BODOVÁNÍ – SMÍŠENÝ LES (+ ALPY)
// ==========================================
// Vygenerováno přímo z CSV tabulek (c70–c161, a15–a36, stromy)
// Poznámka: "Liška" = zvíře (vlevo/vpravo), "Liška obecná" = houba (dole)

const CARD_DB = {
    "back.png": {
        "split": "full",
        "name": "Zadní strana – sazenice",
        "color": null
    },
    "back exp.png": {
        "split": "full",
        "name": "Zadní strana vysvětlovacích karet (liška)",
        "color": null
    },
    "cave x5.png": {
        "split": "full",
        "name": "Jeskyně",
        "color": null
    },
    "zima x3.png": {
        "split": "full",
        "name": "Přichází zima",
        "color": null
    },
    "borovice L x7.png": {
        "split": "full",
        "name": "Borovice limba",
        "color": "růžová"
    },
    "borovice x7.png": {
        "split": "full",
        "name": "Borovice",
        "color": "světle modrá"
    },
    "briza x10.png": {
        "split": "full",
        "name": "Bříza",
        "color": "zelená"
    },
    "buk x10.png": {
        "split": "full",
        "name": "Buk",
        "color": "tmavě zelená"
    },
    "dub x7.png": {
        "split": "full",
        "name": "Dub",
        "color": "hnědá"
    },
    "javor x6.png": {
        "split": "full",
        "name": "Javor",
        "color": "červená"
    },
    "jedle x6.png": {
        "split": "full",
        "name": "Jedle",
        "color": "tmavě modrá"
    },
    "kastan x11.png": {
        "split": "full",
        "name": "Kaštan",
        "color": "oranžová"
    },
    "lipa x9.png": {
        "split": "full",
        "name": "Lípa",
        "color": "žlutá"
    },
    "modrin x7.png": {
        "split": "full",
        "name": "Modřín",
        "color": "fialová"
    },
    "c114.png": {
        "split": "horizontal",
        "top": {
            "name": "Jestřáb",
            "color": "světle modrá"
        },
        "bottom": {
            "name": "Mech",
            "color": "žlutá"
        }
    },
    "c115.png": {
        "split": "horizontal",
        "top": {
            "name": "Strakapoud",
            "color": "žlutá"
        },
        "bottom": {
            "name": "Mravenec",
            "color": "zelená"
        }
    },
    "c116.png": {
        "split": "horizontal",
        "top": {
            "name": "Pěnkava",
            "color": "zelená"
        },
        "bottom": {
            "name": "Mravenec",
            "color": "tmavě zelená"
        }
    },
    "c117.png": {
        "split": "horizontal",
        "top": {
            "name": "Puštík",
            "color": "tmavě zelená"
        },
        "bottom": {
            "name": "Roháč",
            "color": "červená"
        }
    },
    "c118.png": {
        "split": "horizontal",
        "top": {
            "name": "Perleťovec stříbropásek",
            "color": "hnědá"
        },
        "bottom": {
            "name": "Mlok",
            "color": "oranžová"
        }
    },
    "c119.png": {
        "split": "horizontal",
        "top": {
            "name": "Batolec duhový",
            "color": "oranžová"
        },
        "bottom": {
            "name": "Želva",
            "color": "červená"
        }
    },
    "c120.png": {
        "split": "horizontal",
        "top": {
            "name": "Babočka osiková",
            "color": "červená"
        },
        "bottom": {
            "name": "Želva",
            "color": "zelená"
        }
    },
    "c121.png": {
        "split": "horizontal",
        "top": {
            "name": "Babočka jilmová",
            "color": "tmavě modrá"
        },
        "bottom": {
            "name": "Mlok",
            "color": "světle modrá"
        }
    },
    "c122.png": {
        "split": "horizontal",
        "top": {
            "name": "Hýl",
            "color": "světle modrá"
        },
        "bottom": {
            "name": "Rosnička",
            "color": "žlutá"
        }
    },
    "c123.png": {
        "split": "horizontal",
        "top": {
            "name": "Pěnkava",
            "color": "červená"
        },
        "bottom": {
            "name": "Roháč",
            "color": "zelená"
        }
    },
    "c124.png": {
        "split": "horizontal",
        "top": {
            "name": "Jestřáb",
            "color": "tmavě modrá"
        },
        "bottom": {
            "name": "Mravenec",
            "color": "tmavě zelená"
        }
    },
    "c125.png": {
        "split": "horizontal",
        "top": {
            "name": "Strakapoud",
            "color": "žlutá"
        },
        "bottom": {
            "name": "Ropucha",
            "color": "hnědá"
        }
    },
    "c126.png": {
        "split": "horizontal",
        "top": {
            "name": "Sojka",
            "color": "zelená"
        },
        "bottom": {
            "name": "Kapradina",
            "color": "oranžová"
        }
    },
    "c127.png": {
        "split": "horizontal",
        "top": {
            "name": "Puštík",
            "color": "tmavě zelená"
        },
        "bottom": {
            "name": "Jahodník",
            "color": "červená"
        }
    },
    "c128.png": {
        "split": "horizontal",
        "top": {
            "name": "Perleťovec stříbropásek",
            "color": "hnědá"
        },
        "bottom": {
            "name": "Ostružiník",
            "color": "tmavě modrá"
        }
    },
    "c129.png": {
        "split": "horizontal",
        "top": {
            "name": "Batolec duhový",
            "color": "oranžová"
        },
        "bottom": {
            "name": "Mech",
            "color": "světle modrá"
        }
    },
    "c130.png": {
        "split": "horizontal",
        "top": {
            "name": "Babočka osiková",
            "color": "červená"
        },
        "bottom": {
            "name": "Světluška",
            "color": "žlutá"
        }
    },
    "c131.png": {
        "split": "horizontal",
        "top": {
            "name": "Babočka jilmová",
            "color": "tmavě modrá"
        },
        "bottom": {
            "name": "Ostružiník",
            "color": "zelená"
        }
    },
    "c132.png": {
        "split": "horizontal",
        "top": {
            "name": "Hýl",
            "color": "světle modrá"
        },
        "bottom": {
            "name": "Ježek",
            "color": "tmavě zelená"
        }
    },
    "c133.png": {
        "split": "horizontal",
        "top": {
            "name": "Babočka paví oko",
            "color": "tmavě modrá"
        },
        "bottom": {
            "name": "Ježek",
            "color": "hnědá"
        }
    },
    "c134.png": {
        "split": "horizontal",
        "top": {
            "name": "Veverka",
            "color": "světle modrá"
        },
        "bottom": {
            "name": "Ropucha",
            "color": "oranžová"
        }
    },
    "c135.png": {
        "split": "horizontal",
        "top": {
            "name": "Veverka",
            "color": "oranžová"
        },
        "bottom": {
            "name": "Světluška",
            "color": "červená"
        }
    },
    "c136.png": {
        "split": "horizontal",
        "top": {
            "name": "Pěnkava",
            "color": "tmavě zelená"
        },
        "bottom": {
            "name": "Ropucha",
            "color": "tmavě modrá"
        }
    },
    "c137.png": {
        "split": "horizontal",
        "top": {
            "name": "Sojka",
            "color": "zelená"
        },
        "bottom": {
            "name": "Světluška",
            "color": "světle modrá"
        }
    },
    "c138.png": {
        "split": "horizontal",
        "top": {
            "name": "Perleťovec stříbropásek",
            "color": "tmavě zelená"
        },
        "bottom": {
            "name": "Mech",
            "color": "žlutá"
        }
    },
    "c139.png": {
        "split": "horizontal",
        "top": {
            "name": "Babočka paví oko",
            "color": "hnědá"
        },
        "bottom": {
            "name": "Liška obecná",
            "color": "tmavě modrá"
        }
    },
    "c140.png": {
        "split": "horizontal",
        "top": {
            "name": "Babočka paví oko",
            "color": "oranžová"
        },
        "bottom": {
            "name": "Světluška",
            "color": "tmavě zelená"
        }
    },
    "c141.png": {
        "split": "horizontal",
        "top": {
            "name": "Babočka jilmová",
            "color": "červená"
        },
        "bottom": {
            "name": "Krtek",
            "color": "hnědá"
        }
    },
    "c142.png": {
        "split": "horizontal",
        "top": {
            "name": "Jestřáb",
            "color": "tmavě modrá"
        },
        "bottom": {
            "name": "Ježek",
            "color": "oranžová"
        }
    },
    "c143.png": {
        "split": "horizontal",
        "top": {
            "name": "Strakapoud",
            "color": "světle modrá"
        },
        "bottom": {
            "name": "Jahodník",
            "color": "červená"
        }
    },
    "c144.png": {
        "split": "horizontal",
        "top": {
            "name": "Sojka",
            "color": "červená"
        },
        "bottom": {
            "name": "Muchomůrka červená",
            "color": "tmavě modrá"
        }
    },
    "c145.png": {
        "split": "horizontal",
        "top": {
            "name": "Puštík",
            "color": "zelená"
        },
        "bottom": {
            "name": "Hřib",
            "color": "světle modrá"
        }
    },
    "c146.png": {
        "split": "horizontal",
        "top": {
            "name": "Veverka",
            "color": "tmavě zelená"
        },
        "bottom": {
            "name": "Mlok",
            "color": "žlutá"
        }
    },
    "c147.png": {
        "split": "horizontal",
        "top": {
            "name": "Batolec duhový",
            "color": "zelená"
        },
        "bottom": {
            "name": "Rosnička",
            "color": "hnědá"
        }
    },
    "c148.png": {
        "split": "horizontal",
        "top": {
            "name": "Babočka paví oko",
            "color": "žlutá"
        },
        "bottom": {
            "name": "Ropucha",
            "color": "tmavě zelená"
        }
    },
    "c149.png": {
        "split": "horizontal",
        "top": {
            "name": "Babočka osiková",
            "color": "zelená"
        },
        "bottom": {
            "name": "Rosnička",
            "color": "hnědá"
        }
    },
    "c150.png": {
        "split": "horizontal",
        "top": {
            "name": "Hýl",
            "color": "světle modrá"
        },
        "bottom": {
            "name": "Bedla",
            "color": "oranžová"
        }
    },
    "c151.png": {
        "split": "horizontal",
        "top": {
            "name": "Jestřáb",
            "color": "hnědá"
        },
        "bottom": {
            "name": "Ropucha",
            "color": "červená"
        }
    },
    "c152.png": {
        "split": "horizontal",
        "top": {
            "name": "Sojka",
            "color": "oranžová"
        },
        "bottom": {
            "name": "Kapradina",
            "color": "tmavě modrá"
        }
    },
    "c153.png": {
        "split": "horizontal",
        "top": {
            "name": "Puštík",
            "color": "červená"
        },
        "bottom": {
            "name": "Ropucha",
            "color": "světle modrá"
        }
    },
    "c154.png": {
        "split": "horizontal",
        "top": {
            "name": "Hýl",
            "color": "tmavě modrá"
        },
        "bottom": {
            "name": "Kapradina",
            "color": "žlutá"
        }
    },
    "c155.png": {
        "split": "horizontal",
        "top": {
            "name": "Veverka",
            "color": "hnědá"
        },
        "bottom": {
            "name": "Jahodník",
            "color": "zelená"
        }
    },
    "c156.png": {
        "split": "horizontal",
        "top": {
            "name": "Perleťovec stříbropásek",
            "color": "hnědá"
        },
        "bottom": {
            "name": "Ostružiník",
            "color": "tmavě zelená"
        }
    },
    "c157.png": {
        "split": "horizontal",
        "top": {
            "name": "Batolec duhový",
            "color": "žlutá"
        },
        "bottom": {
            "name": "Muchomůrka červená",
            "color": "hnědá"
        }
    },
    "c158.png": {
        "split": "horizontal",
        "top": {
            "name": "Babočka osiková",
            "color": "oranžová"
        },
        "bottom": {
            "name": "Liška obecná",
            "color": "zelená"
        }
    },
    "c159.png": {
        "split": "horizontal",
        "top": {
            "name": "Babočka jilmová",
            "color": "tmavě zelená"
        },
        "bottom": {
            "name": "Krtek",
            "color": "červená"
        }
    },
    "c160.png": {
        "split": "horizontal",
        "top": {
            "name": "Pěnkava",
            "color": "červená"
        },
        "bottom": {
            "name": "Bedla",
            "color": "tmavě modrá"
        }
    },
    "c161.png": {
        "split": "horizontal",
        "top": {
            "name": "Strakapoud",
            "color": "žlutá"
        },
        "bottom": {
            "name": "Hřib",
            "color": "světle modrá"
        }
    },
    "c70.png": {
        "split": "vertical",
        "left": {
            "name": "Zajíc",
            "color": "žlutá"
        },
        "right": {
            "name": "Jezevec",
            "color": "světle modrá"
        }
    },
    "c71.png": {
        "split": "vertical",
        "left": {
            "name": "Zajíc",
            "color": "hnědá"
        },
        "right": {
            "name": "Vrápenec velký",
            "color": "žlutá"
        }
    },
    "c72.png": {
        "split": "vertical",
        "left": {
            "name": "Zajíc",
            "color": "tmavě modrá"
        },
        "right": {
            "name": "Liška",
            "color": "hnědá"
        }
    },
    "c73.png": {
        "split": "vertical",
        "left": {
            "name": "Mýval",
            "color": "světle modrá"
        },
        "right": {
            "name": "Zajíc",
            "color": "červená"
        }
    },
    "c74.png": {
        "split": "vertical",
        "left": {
            "name": "Prase divoké",
            "color": "červená"
        },
        "right": {
            "name": "Zajíc",
            "color": "tmavě modrá"
        }
    },
    "c75.png": {
        "split": "vertical",
        "left": {
            "name": "Netopýr ušatý",
            "color": "červená"
        },
        "right": {
            "name": "Zajíc",
            "color": "žlutá"
        }
    },
    "c76.png": {
        "split": "vertical",
        "left": {
            "name": "Mýval",
            "color": "tmavě modrá"
        },
        "right": {
            "name": "Srnec",
            "color": "tmavě zelená"
        }
    },
    "c77.png": {
        "split": "vertical",
        "left": {
            "name": "Netopýr ušatý",
            "color": "červená"
        },
        "right": {
            "name": "Jezevec",
            "color": "světle modrá"
        }
    },
    "c78.png": {
        "split": "vertical",
        "left": {
            "name": "Netopýr černý",
            "color": "oranžová"
        },
        "right": {
            "name": "Prase divoké",
            "color": "hnědá"
        }
    },
    "c79.png": {
        "split": "vertical",
        "left": {
            "name": "Medvěd",
            "color": "žlutá"
        },
        "right": {
            "name": "Mýval",
            "color": "tmavě modrá"
        }
    },
    "c80.png": {
        "split": "vertical",
        "left": {
            "name": "Kuna",
            "color": "červená"
        },
        "right": {
            "name": "Medvěd",
            "color": "oranžová"
        }
    },
    "c81.png": {
        "split": "vertical",
        "left": {
            "name": "Jelen",
            "color": "žlutá"
        },
        "right": {
            "name": "Medvěd",
            "color": "tmavě zelená"
        }
    },
    "c82.png": {
        "split": "vertical",
        "left": {
            "name": "Netopýr černý",
            "color": "tmavě modrá"
        },
        "right": {
            "name": "Kuna",
            "color": "oranžová"
        }
    },
    "c83.png": {
        "split": "vertical",
        "left": {
            "name": "Rys",
            "color": "světle modrá"
        },
        "right": {
            "name": "Zajíc",
            "color": "zelená"
        }
    },
    "c84.png": {
        "split": "vertical",
        "left": {
            "name": "Prase divoké",
            "color": "zelená"
        },
        "right": {
            "name": "Kuna",
            "color": "hnědá"
        }
    },
    "c85.png": {
        "split": "vertical",
        "left": {
            "name": "Jezevec",
            "color": "oranžová"
        },
        "right": {
            "name": "Komár",
            "color": "hnědá"
        }
    },
    "c86.png": {
        "split": "vertical",
        "left": {
            "name": "Liška",
            "color": "žlutá"
        },
        "right": {
            "name": "Drvodělka",
            "color": "světle modrá"
        }
    },
    "c87.png": {
        "split": "vertical",
        "left": {
            "name": "Prase divoké",
            "color": "červená"
        },
        "right": {
            "name": "Srnec",
            "color": "oranžová"
        }
    },
    "c88.png": {
        "split": "vertical",
        "left": {
            "name": "Daněk",
            "color": "žlutá"
        },
        "right": {
            "name": "Prase divoké",
            "color": "světle modrá"
        }
    },
    "c89.png": {
        "split": "vertical",
        "left": {
            "name": "Daněk",
            "color": "žlutá"
        },
        "right": {
            "name": "Srnec",
            "color": "zelená"
        }
    },
    "c90.png": {
        "split": "vertical",
        "left": {
            "name": "Jelen",
            "color": "tmavě modrá"
        },
        "right": {
            "name": "Daněk",
            "color": "červená"
        }
    },
    "c91.png": {
        "split": "vertical",
        "left": {
            "name": "Drvodělka",
            "color": "světle modrá"
        },
        "right": {
            "name": "Rys",
            "color": "tmavě zelená"
        }
    },
    "c92.png": {
        "split": "vertical",
        "left": {
            "name": "Plch",
            "color": "tmavě zelená"
        },
        "right": {
            "name": "Netopýr černý",
            "color": "hnědá"
        }
    },
    "c93.png": {
        "split": "vertical",
        "left": {
            "name": "Vrápenec velký",
            "color": "tmavě zelená"
        },
        "right": {
            "name": "Plch",
            "color": "světle modrá"
        }
    },
    "c94.png": {
        "split": "vertical",
        "left": {
            "name": "Liška",
            "color": "žlutá"
        },
        "right": {
            "name": "Vlk",
            "color": "tmavě modrá"
        }
    },
    "c95.png": {
        "split": "vertical",
        "left": {
            "name": "Plch",
            "color": "tmavě modrá"
        },
        "right": {
            "name": "Netopýr ušatý",
            "color": "tmavě zelená"
        }
    },
    "c96.png": {
        "split": "vertical",
        "left": {
            "name": "Netopýr velkouchý",
            "color": "tmavě zelená"
        },
        "right": {
            "name": "Plch",
            "color": "hnědá"
        }
    },
    "c97.png": {
        "split": "vertical",
        "left": {
            "name": "Komár",
            "color": "zelená"
        },
        "right": {
            "name": "Drvodělka",
            "color": "světle modrá"
        }
    },
    "c98.png": {
        "split": "vertical",
        "left": {
            "name": "Vlk",
            "color": "světle modrá"
        },
        "right": {
            "name": "Komár",
            "color": "oranžová"
        }
    },
    "c99.png": {
        "split": "vertical",
        "left": {
            "name": "Srnec",
            "color": "žlutá"
        },
        "right": {
            "name": "Sele",
            "color": "červená"
        }
    },
    "c100.png": {
        "split": "vertical",
        "left": {
            "name": "Netopýr velkouchý",
            "color": "hnědá"
        },
        "right": {
            "name": "Vlk",
            "color": "tmavě modrá"
        }
    },
    "c101.png": {
        "split": "vertical",
        "left": {
            "name": "Srnec",
            "color": "tmavě modrá"
        },
        "right": {
            "name": "Rys",
            "color": "žlutá"
        }
    },
    "c102.png": {
        "split": "vertical",
        "left": {
            "name": "Kuna",
            "color": "tmavě zelená"
        },
        "right": {
            "name": "Netopýr velkouchý",
            "color": "zelená"
        }
    },
    "c103.png": {
        "split": "vertical",
        "left": {
            "name": "Zajíc",
            "color": "tmavě zelená"
        },
        "right": {
            "name": "Jelen",
            "color": "oranžová"
        }
    },
    "c104.png": {
        "split": "vertical",
        "left": {
            "name": "Vlk",
            "color": "červená"
        },
        "right": {
            "name": "Vrápenec velký",
            "color": "žlutá"
        }
    },
    "c105.png": {
        "split": "vertical",
        "left": {
            "name": "Sele",
            "color": "oranžová"
        },
        "right": {
            "name": "Jelen",
            "color": "hnědá"
        }
    },
    "c106.png": {
        "split": "vertical",
        "left": {
            "name": "Liška",
            "color": "tmavě zelená"
        },
        "right": {
            "name": "Sele",
            "color": "hnědá"
        }
    },
    "c107.png": {
        "split": "vertical",
        "left": {
            "name": "Rys",
            "color": "světle modrá"
        },
        "right": {
            "name": "Mýval",
            "color": "zelená"
        }
    },
    "c108.png": {
        "split": "vertical",
        "left": {
            "name": "Sele",
            "color": "hnědá"
        },
        "right": {
            "name": "Rys",
            "color": "tmavě modrá"
        }
    },
    "c109.png": {
        "split": "vertical",
        "left": {
            "name": "Zajíc",
            "color": "zelená"
        },
        "right": {
            "name": "Kuna",
            "color": "oranžová"
        }
    },
    "c110.png": {
        "split": "vertical",
        "left": {
            "name": "Rys",
            "color": "oranžová"
        },
        "right": {
            "name": "Liška",
            "color": "světle modrá"
        }
    },
    "c111.png": {
        "split": "vertical",
        "left": {
            "name": "Zajíc",
            "color": "zelená"
        },
        "right": {
            "name": "Jelen",
            "color": "oranžová"
        }
    },
    "c112.png": {
        "split": "vertical",
        "left": {
            "name": "Drvodělka",
            "color": "tmavě modrá"
        },
        "right": {
            "name": "Zajíc",
            "color": "červená"
        }
    },
    "c113.png": {
        "split": "vertical",
        "left": {
            "name": "Jezevec",
            "color": "oranžová"
        },
        "right": {
            "name": "Daněk",
            "color": "zelená"
        }
    },
    "a15.png": {
        "split": "vertical",
        "left": {
            "name": "Svišť",
            "color": "tmavě zelená"
        },
        "right": {
            "name": "Kamzík",
            "color": "růžová"
        }
    },
    "a16.png": {
        "split": "vertical",
        "left": {
            "name": "Svišť",
            "color": "fialová"
        },
        "right": {
            "name": "Tetřev",
            "color": "světle modrá"
        }
    },
    "a17.png": {
        "split": "vertical",
        "left": {
            "name": "Zajíc bělák",
            "color": "tmavě modrá"
        },
        "right": {
            "name": "Svišť",
            "color": "růžová"
        }
    },
    "a18.png": {
        "split": "vertical",
        "left": {
            "name": "Kozorožec",
            "color": "fialová"
        },
        "right": {
            "name": "Svišť",
            "color": "zelená"
        }
    },
    "a19.png": {
        "split": "vertical",
        "left": {
            "name": "Kamzík",
            "color": "fialová"
        },
        "right": {
            "name": "Tetřev",
            "color": "tmavě zelená"
        }
    },
    "a20.png": {
        "split": "vertical",
        "left": {
            "name": "Zajíc bělák",
            "color": "fialová"
        },
        "right": {
            "name": "Kamzík",
            "color": "světle modrá"
        }
    },
    "a21.png": {
        "split": "vertical",
        "left": {
            "name": "Netopýr Saviův",
            "color": "tmavě modrá"
        },
        "right": {
            "name": "Kozorožec",
            "color": "růžová"
        }
    },
    "a22.png": {
        "split": "vertical",
        "left": {
            "name": "Tetřev",
            "color": "fialová"
        },
        "right": {
            "name": "Netopýr Saviův",
            "color": "růžová"
        }
    },
    "a23.png": {
        "split": "vertical",
        "left": {
            "name": "Tetřev",
            "color": "růžová"
        },
        "right": {
            "name": "Kozorožec",
            "color": "světle modrá"
        }
    },
    "a24.png": {
        "split": "horizontal",
        "top": {
            "name": "Jasoň alpský",
            "color": "růžová"
        },
        "bottom": {
            "name": "Stroček trubkovitý",
            "color": "fialová"
        }
    },
    "a25.png": {
        "split": "horizontal",
        "top": {
            "name": "Jasoň alpský",
            "color": "světle modrá"
        },
        "bottom": {
            "name": "Plesnivec alpský",
            "color": "růžová"
        }
    },
    "a26.png": {
        "split": "horizontal",
        "top": {
            "name": "Jasoň alpský",
            "color": "fialová"
        },
        "bottom": {
            "name": "Borůvka",
            "color": "zelená"
        }
    },
    "a27.png": {
        "split": "horizontal",
        "top": {
            "name": "Jasoň alpský",
            "color": "tmavě modrá"
        },
        "bottom": {
            "name": "Čolek",
            "color": "růžová"
        }
    },
    "a28.png": {
        "split": "horizontal",
        "top": {
            "name": "Orel",
            "color": "tmavě zelená"
        },
        "bottom": {
            "name": "Stroček trubkovitý",
            "color": "růžová"
        }
    },
    "a29.png": {
        "split": "horizontal",
        "top": {
            "name": "Orlosup",
            "color": "tmavě modrá"
        },
        "bottom": {
            "name": "Hořec",
            "color": "fialová"
        }
    },
    "a30.png": {
        "split": "horizontal",
        "top": {
            "name": "Orel",
            "color": "fialová"
        },
        "bottom": {
            "name": "Čolek",
            "color": "světle modrá"
        }
    },
    "a31.png": {
        "split": "horizontal",
        "top": {
            "name": "Krkavec",
            "color": "fialová"
        },
        "bottom": {
            "name": "Hořec",
            "color": "tmavě zelená"
        }
    },
    "a32.png": {
        "split": "horizontal",
        "top": {
            "name": "Krkavec",
            "color": "světle modrá"
        },
        "bottom": {
            "name": "Borůvka",
            "color": "růžová"
        }
    },
    "a33.png": {
        "split": "horizontal",
        "top": {
            "name": "Orlosup",
            "color": "fialová"
        },
        "bottom": {
            "name": "Čolek",
            "color": "tmavě modrá"
        }
    },
    "a34.png": {
        "split": "horizontal",
        "top": {
            "name": "Orlosup",
            "color": "růžová"
        },
        "bottom": {
            "name": "Plesnivec alpský",
            "color": "fialová"
        }
    },
    "a35.png": {
        "split": "horizontal",
        "top": {
            "name": "Orel",
            "color": "tmavě modrá"
        },
        "bottom": {
            "name": "Hořec",
            "color": "růžová"
        }
    },
    "a36.png": {
        "split": "vertical",
        "left": {
            "name": "Netopýr Saviův",
            "color": "fialová"
        },
        "right": {
            "name": "Zajíc bělák",
            "color": "růžová"
        }
    }
};

// ==========================================
// DEFINICE IKON A KATEGORIÍ
// ==========================================
const BUTTERFLY_NAMES = [
    "Perleťovec stříbropásek",
    "Batolec duhový",
    "Babočka osiková",
    "Babočka jilmová",
    "Babočka paví oko",
    "Jasoň alpský"
];

const INSECT_NAMES = [
    "Komár",
    "Drvodělka",
    "Mravenec",
    "Roháč",
    "Světluška",
    ...BUTTERFLY_NAMES
];

const LIZARD_NAMES = [
    "Čolek",
    "Mlok",
    "Želva",
    "Rosnička",
    "Ropucha"
];

const MUSHROOM_NAMES = [
    "Bedla",
    "Hřib",
    "Liška obecná",
    "Muchomůrka červená",
    "Stroček trubkovitý"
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
    "Veverka"
];

const ANTLER_NAMES = ["Jelen", "Srnec", "Daněk"];

const BIRD_NAMES = [
    "Jestřáb",
    "Strakapoud",
    "Pěnkava",
    "Puštík",
    "Hýl",
    "Sojka",
    "Orel",
    "Orlosup",
    "Krkavec"
];

const BAT_NAMES = [
    "Netopýr ušatý",
    "Netopýr velkouchý",
    "Netopýr černý",
    "Vrápenec velký",
    "Netopýr Saviův"
];

const HOOFED_NAMES = [
    "Jelen",
    "Srnec",
    "Daněk",
    "Prase divoké",
    "Sele",
    "Kamzík",
    "Kozorožec"
];

// Kontrola, zda je karta z alpského rozšíření
function isAlpineCard(file) {
    return /^a\d+\.png$/i.test(file) || file === "modrin x7.png" || file === "borovice L x7.png";
}

// Kontrola, zda je spodní karta rostlina (spodní karta, která není houba, ještěrka ani hmyz)
function isPlant(item) {
    return (
        item.position === "bottom" &&
        !MUSHROOM_NAMES.includes(item.name) &&
        !LIZARD_NAMES.includes(item.name) &&
        !INSECT_NAMES.includes(item.name)
    );
}

// Pomocná funkce: vytáhne ze stromu všechny zahrané části (včetně barvy symbolu)
function extractPlayerItems(forest) {
    const trees = [];        // { file, name, color, slot }
    const topCards = [];     // { file, name, color, position, slot }
    const bottomCards = [];  // { file, name, color, position, slot }
    const leftCards = [];    // { file, name, color, position, slot }
    const rightCards = [];   // { file, name, color, position, slot }
    const allCards = [];     // všechny vyložené karty (stromy + přílohy)

    (forest || []).forEach(slot => {
        const treeFile = slot.tree;
        const treeInfo = CARD_DB[treeFile];
        if (treeFile === "back.png") {
            trees.push({ file: treeFile, name: "Sazenice", color: null, slot });
        } else if (treeInfo) {
            trees.push({ file: treeFile, name: treeInfo.name, color: treeInfo.color, slot });
            allCards.push({ file: treeFile, name: treeInfo.name, color: treeInfo.color, position: "tree", slot });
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

// Spočítá drvodělky přiřazené ke konkrétnímu druhu stromu
function countDrvodelkaOnTree(animalsLR, treeName) {
    return animalsLR.filter(
        item => item.name === "Drvodělka" && CARD_DB[item.slot.tree]?.name === treeName
    ).length;
}

// Body za sadu motýlů (1=0, 2=3, 3=6, 4=12, 5=20, 6=35, 7+=42)
function butterflySetPoints(uniqueCount) {
    if (uniqueCount <= 1) return 0;
    if (uniqueCount === 2) return 3;
    if (uniqueCount === 3) return 6;
    if (uniqueCount === 4) return 12;
    if (uniqueCount === 5) return 20;
    if (uniqueCount === 6) return 35;
    return 42;
}

// Body za sadu kaštanů (1=1, 2=4, 3=9, 4=16, 5=25, 6=36, 7+=49)
function chestnutPoints(count) {
    if (count <= 0) return 0;
    if (count >= 7) return 49;
    return count * count;
}

// Hlavní funkce pro výpočet skóre hráče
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

    // Drvodělka navyšuje počet stromů pro podmínky, většiny a velikost sad,
    // ale nemá ikonku stromečku a sama o sobě není bodovaný strom.
    const myDrvodelkaCount = countByName(allMyAnimalsLR, "Drvodělka");
    const oppDrvodelkaCount = countByName(oppAnimalsLR, "Drvodělka");

    // Jen karty s ikonkou stromečku (stromy + sazenice, BEZ drvodělek): pro Javor a Jelen
    const treeIconCount = me.trees.length;
    // Celkový počet stromů vč. sazenic a drvodělek: pro Strakapoud a Mech
    const treeCountWithDrvodelka = treeIconCount + myDrvodelkaCount;
    const oppTreeCountWithDrvodelka = opp.trees.length + oppDrvodelkaCount;

    // Pomocné počty pro symboly a kategorie
    const plantCards = me.bottomCards.filter(isPlant);
    const plantCount = plantCards.length;
    const uniquePlantCount = new Set(plantCards.map(c => c.name)).size;
    const insectCount = allMyCards.filter(c => INSECT_NAMES.includes(c.name)).length;
    const lizardCount = allMyCards.filter(c => LIZARD_NAMES.includes(c.name)).length;
    const pawCount = allMyCards.filter(c => PAW_NAMES.includes(c.name)).length;
    const antlerCount = allMyCards.filter(c => ANTLER_NAMES.includes(c.name)).length;
    const birdCount = allMyCards.filter(c => BIRD_NAMES.includes(c.name)).length;
    const butterflyTotal = me.topCards.filter(c => BUTTERFLY_NAMES.includes(c.name)).length;
    const uniqueButterflies = new Set(me.topCards.filter(c => BUTTERFLY_NAMES.includes(c.name)).map(c => c.name)).size;
    const alpineCardCount = allMyCards.filter(c => isAlpineCard(c.file)).length;

    // Množiny pro speciální počítání
    const treeNamesSet = new Set(me.trees.filter(t => t.name !== "Sazenice").map(t => t.name));
    const fullyOccupiedTrees = (myForest || []).filter(slot =>
        (slot.top || []).length > 0 &&
        (slot.bottom || []).length > 0 &&
        (slot.left || []).length > 0 &&
        (slot.right || []).length > 0
    ).length;

    // ----------------------------
    // 1. STROMY
    // ----------------------------
    const bukCount = countByName(me.trees, "Buk");
    const bukDrvodelka = countDrvodelkaOnTree(allMyAnimalsLR, "Buk");
    const effectiveBukCount = bukCount + bukDrvodelka;
    if (bukCount > 0 && effectiveBukCount >= 4) {
        const drvodelkaNote = bukDrvodelka > 0 ? ` + ${bukDrvodelka}× drvodělka` : "";
        addDetail("trees", `Buk (×${bukCount}${drvodelkaNote}, 4+ ks = 5 b/ks)`, bukCount * 5);
    }

    const brizaCount = countByName(me.trees, "Bříza");
    if (brizaCount > 0) addDetail("trees", `Bříza (×${brizaCount}, 1 b/ks)`, brizaCount * 1);

    const dubCount = countByName(me.trees, "Dub");
    if (dubCount > 0 && treeNamesSet.size >= 8) {
        addDetail("trees", `Dub (×${dubCount}, 8+ druhů stromů = 10 b/ks)`, dubCount * 10);
    }

    const javorCount = countByName(me.trees, "Javor");
    if (javorCount > 0) {
        addDetail("trees", `Javor (×${javorCount}, 1 b za strom či sazenici = ${treeIconCount})`, javorCount * treeIconCount);
    }

    const kastanCount = countByName(me.trees, "Kaštan");
    const kastanDrvodelka = countDrvodelkaOnTree(allMyAnimalsLR, "Kaštan");
    const effectiveKastanCount = kastanCount + kastanDrvodelka;
    if (kastanCount > 0) {
        const drvodelkaNote = kastanDrvodelka > 0 ? ` + ${kastanDrvodelka}× drvodělka = sada ${effectiveKastanCount}` : "";
        addDetail("trees", `Kaštan (×${kastanCount}${drvodelkaNote})`, chestnutPoints(effectiveKastanCount));
    }

    const lipaCount = countByName(me.trees, "Lípa");
    const myLipaDrvodelka = countDrvodelkaOnTree(allMyAnimalsLR, "Lípa");
    const effectiveLipaCount = lipaCount + myLipaDrvodelka;

    const oppLipaCount = countByName(opp.trees, "Lípa");
    const oppLipaDrvodelka = countDrvodelkaOnTree(oppAnimalsLR, "Lípa");
    const effectiveOppLipaCount = oppLipaCount + oppLipaDrvodelka;

    if (lipaCount > 0) {
        const perLipa = effectiveLipaCount >= effectiveOppLipaCount ? 3 : 1;
        const compareNote = (myLipaDrvodelka > 0 || oppLipaDrvodelka > 0)
            ? `, porovnání ${effectiveLipaCount} vs ${effectiveOppLipaCount}`
            : "";
        addDetail("trees", `Lípa (×${lipaCount}, ${perLipa} b/ks${compareNote})`, lipaCount * perLipa);
    }

    const jedleCount = countByName(me.trees, "Jedle");
    if (jedleCount > 0) {
        me.trees.filter(t => t.name === "Jedle").forEach((t, i) => {
            const attached = (t.slot.top || []).length + (t.slot.bottom || []).length + (t.slot.left || []).length + (t.slot.right || []).length;
            if (attached > 0) addDetail("trees", `Jedle #${i + 1} (${attached} přiložených karet × 2 b)`, attached * 2);
        });
    }

    const boroviceCount = countByName(me.trees, "Borovice");
    if (boroviceCount > 0) {
        addDetail("trees", `Borovice (×${boroviceCount}, 5 b/ks)`, boroviceCount * 5);
    }

    // Alpy - stromy
    const modrinCount = countByName(me.trees, "Modřín");
    if (modrinCount > 0) addDetail("trees", `Modřín (×${modrinCount}, 3 b/ks)`, modrinCount * 3);

    const boroviceLCount = countByName(me.trees, "Borovice limba");
    if (boroviceLCount > 0) {
        addDetail("trees", `Borovice limba (×${boroviceLCount}, 1 b za kartu z Alp = ${alpineCardCount})`, boroviceLCount * alpineCardCount);
    }

    // ----------------------------
    // 2. HORNÍ KARTY (motýli, ptáci, veverka, orel, orlosup, krkavec)
    // ----------------------------
    if (uniqueButterflies > 0) {
        addDetail("top", `Motýli (${uniqueButterflies} různých druhů)`, butterflySetPoints(uniqueButterflies));
    }

    const jastrab = countByName(me.topCards, "Jestřáb");
    if (jastrab > 0) {
        addDetail("top", `Jestřáb (×${jastrab}, 3 b za kartu ptáka vč. sebe = ${birdCount})`, jastrab * birdCount * 3);
    }

    const veverka = countByName(me.topCards, "Veverka");
    if (veverka > 0) {
        const onDub = me.topCards.filter(c => c.name === "Veverka" && CARD_DB[c.slot.tree]?.name === "Dub").length;
        if (onDub > 0) addDetail("top", `Veverka na Dubu (×${onDub}, 5 b/ks)`, onDub * 5);
    }

    const pustik = countByName(me.topCards, "Puštík");
    if (pustik > 0) {
        addDetail("top", `Puštík (×${pustik}, 5 b/ks)`, pustik * 5);
    }

    const penkava = countByName(me.topCards, "Pěnkava");
    if (penkava > 0) {
        const onBuk = me.topCards.filter(c => c.name === "Pěnkava" && CARD_DB[c.slot.tree]?.name === "Buk").length;
        if (onBuk > 0) addDetail("top", `Pěnkava na Buku (×${onBuk}, 5 b/ks)`, onBuk * 5);
    }

    const hyl = countByName(me.topCards, "Hýl");
    if (hyl > 0) {
        addDetail("top", `Hýl (×${hyl}, 2 b za hmyz vč. motýlů = ${insectCount})`, hyl * insectCount * 2);
    }

    const strakapoud = countByName(me.topCards, "Strakapoud");
    if (strakapoud > 0 && treeCountWithDrvodelka >= oppTreeCountWithDrvodelka) {
        const note = (myDrvodelkaCount > 0 || oppDrvodelkaCount > 0)
            ? `nejvíce stromů vč. drvodělek ${treeCountWithDrvodelka} vs ${oppTreeCountWithDrvodelka}`
            : `nejvíce stromů ${treeCountWithDrvodelka} vs ${oppTreeCountWithDrvodelka}`;
        addDetail("top", `Strakapoud (×${strakapoud}, ${note} = 10 b/ks)`, strakapoud * 10);
    }

    const sojka = countByName(me.topCards, "Sojka");
    if (sojka > 0) addDetail("top", `Sojka (×${sojka}, 3 b/ks)`, sojka * 3);

    // Alpy - horní
    const orel = countByName(me.topCards, "Orel");
    if (orel > 0) {
        const pts = orel * (pawCount + lizardCount);
        addDetail("top", `Orel (×${orel}, 1 b za tlapku [${pawCount}] + 1 b za ještěrku [${lizardCount}])`, pts);
    }

    const orlosup = countByName(me.topCards, "Orlosup");
    if (orlosup > 0) {
        addDetail("top", `Orlosup (×${orlosup}, 1 b za kartu v jeskyni)`, orlosup * (myCave || 0));
    }

    const krkavec = countByName(me.topCards, "Krkavec");
    if (krkavec > 0) addDetail("top", `Krkavec (×${krkavec}, 5 b/ks)`, krkavec * 5);

    // ----------------------------
    // 3. SPODNÍ KARTY (houby, hmyz, obojživelníci, rostliny, liška obecná = houba)
    // ----------------------------
    const mravenec = countByName(me.bottomCards, "Mravenec");
    if (mravenec > 0) addDetail("bottom", `Mravenec (×${mravenec}, 2 b za kartu dole)`, mravenec * me.bottomCards.length * 2);

    const rohac = countByName(me.bottomCards, "Roháč");
    if (rohac > 0) {
        addDetail("bottom", `Roháč (×${rohac}, 1 b za kartu s tlapkou = ${pawCount})`, rohac * pawCount);
    }

    const svetluska = countByName(me.bottomCards, "Světluška");
    if (svetluska > 0) {
        const ptsMap = { 1: 0, 2: 10, 3: 15, 4: 20 };
        const pts = ptsMap[Math.min(4, svetluska)] || 0;
        addDetail("bottom", `Světluška (×${svetluska})`, pts);
    }

    const jezek = countByName(me.bottomCards, "Ježek");
    if (jezek > 0) {
        addDetail("bottom", `Ježek (×${jezek}, 2 b za motýla = ${butterflyTotal})`, jezek * butterflyTotal * 2);
    }

    const kapradina = countByName(me.bottomCards, "Kapradina");
    if (kapradina > 0) {
        addDetail("bottom", `Kapradina (×${kapradina}, 6 b za ještěrku/obojživelníka = ${lizardCount})`, kapradina * lizardCount * 6);
    }

    const jahodnik = countByName(me.bottomCards, "Jahodník");
    if (jahodnik > 0 && treeNamesSet.size >= 8) {
        addDetail("bottom", `Jahodník (×${jahodnik}, 8+ druhů stromů = 10 b/ks)`, jahodnik * 10);
    }

    const ostruzinik = countByName(me.bottomCards, "Ostružiník");
    if (ostruzinik > 0) {
        addDetail("bottom", `Ostružiník (×${ostruzinik}, 2 b za rostlinu = ${plantCount})`, ostruzinik * plantCount * 2);
    }

    const mech = countByName(me.bottomCards, "Mech");
    if (mech > 0 && treeCountWithDrvodelka >= 10) {
        const note = myDrvodelkaCount > 0
            ? `10+ stromů vč. sazenic a drvodělek = ${treeCountWithDrvodelka}`
            : `10+ stromů vč. sazenic = ${treeCountWithDrvodelka}`;
        addDetail("bottom", `Mech (×${mech}, ${note} = 10 b/ks)`, mech * 10);
    }

    const rosnička = countByName(me.bottomCards, "Rosnička");
    if (rosnička > 0) {
        const komar = countByName(allMyAnimalsLR, "Komár");
        addDetail("bottom", `Rosnička (×${rosnička}, 5 b za komára)`, rosnička * komar * 5);
    }

    const ropuchaCards = me.bottomCards.filter(c => c.name === "Ropucha");
    if (ropuchaCards.length > 0) {
        const sharedToads = ropuchaCards.filter(c => {
            const toadsOnSlot = (c.slot.bottom || []).filter(f => CARD_DB[f]?.bottom?.name === "Ropucha").length;
            return toadsOnSlot >= 2;
        }).length;
        if (sharedToads > 0) {
            addDetail("bottom", `Ropucha (sdílí prostor s ropuchou, ×${sharedToads}, 5 b/ks)`, sharedToads * 5);
        }
    }

    const zelva = countByName(me.bottomCards, "Želva");
    if (zelva > 0) addDetail("bottom", `Želva (×${zelva}, 5 b/ks)`, zelva * 5);

    const mlok = countByName(me.bottomCards, "Mlok");
    if (mlok > 0) {
        const ptsMap = { 1: 5, 2: 15, 3: 25 };
        addDetail("bottom", `Mlok (×${mlok})`, ptsMap[Math.min(3, mlok)] || 0);
    }

    // Alpy - spodní
    const colek = countByName(me.bottomCards, "Čolek");
    if (colek > 0) {
        addDetail("bottom", `Čolek (×${colek}, 2 b za hmyz vč. motýlů = ${insectCount})`, colek * insectCount * 2);
    }

    const boruvka = countByName(me.bottomCards, "Borůvka");
    if (boruvka > 0) {
        const uniqueBirds = new Set(me.topCards.filter(c => BIRD_NAMES.includes(c.name)).map(c => c.name)).size;
        addDetail("bottom", `Borůvka (×${boruvka}, 2 b za druh ptáka)`, boruvka * uniqueBirds * 2);
    }

    const horec = countByName(me.bottomCards, "Hořec");
    if (horec > 0) {
        addDetail("bottom", `Hořec (×${horec}, 3 b za motýla = ${butterflyTotal})`, horec * butterflyTotal * 3);
    }

    const plesnivec = countByName(me.bottomCards, "Plesnivec alpský");
    if (plesnivec > 0) addDetail("bottom", `Plesnivec alpský (×${plesnivec}, 3 b/ks)`, plesnivec * 3);

    // ----------------------------
    // 4. LEVÉ A PRAVÉ KARTY (zvířata, vč. "Liška" = zvíře)
    // ----------------------------
    const zajicCount = countByName(allMyAnimalsLR, "Zajíc");
    const zajicBelakCount = countByName(allMyAnimalsLR, "Zajíc bělák");
    const totalHares = zajicCount + zajicBelakCount;
    if (totalHares > 0) {
        addDetail(
            "leftRight",
            `Zajíc + Zajíc bělák (×${totalHares}, sada na druhou = ${totalHares}²)`,
            totalHares * totalHares
        );
    }

    const liska = countByName(allMyAnimalsLR, "Liška");
    if (liska > 0) {
        addDetail("leftRight", `Liška (×${liska}, 2 b za zajíce = ${totalHares})`, liska * totalHares * 2);
    }

    const rys = countByName(allMyAnimalsLR, "Rys");
    const srnecCards = allMyAnimalsLR.filter(c => c.name === "Srnec");
    if (rys > 0 && srnecCards.length > 0) {
        addDetail("leftRight", `Rys (×${rys}, 10 b/ks při alespoň 1 srnci)`, rys * 10);
    }

    if (srnecCards.length > 0) {
        srnecCards.forEach((s, i) => {
            const sameColorCount = countByColor(allMyCards, s.color);
            addDetail("leftRight", `Srnec #${i + 1} (${s.color}, ${sameColorCount} karet × 3 b)`, sameColorCount * 3);
        });
    }

    const vlk = countByName(allMyAnimalsLR, "Vlk");
    if (vlk > 0) {
        addDetail("leftRight", `Vlk (×${vlk}, 5 b za kartu paroží = ${antlerCount})`, vlk * antlerCount * 5);
    }

    const prase = countByName(allMyAnimalsLR, "Prase divoké");
    const sele = countByName(allMyAnimalsLR, "Sele");
    if (sele > 0) addDetail("leftRight", `Sele (×${sele}, 1 b/ks)`, sele * 1);
    if (prase > 0 && sele > 0) addDetail("leftRight", `Prase divoké (×${prase}, 10 b při selati)`, prase * 10);

    const jelen = countByName(allMyAnimalsLR, "Jelen");
    if (jelen > 0) {
        addDetail("leftRight", `Jelen (×${jelen}, 1 b za strom/sazenici [${treeIconCount}] + rostlinu [${plantCount}])`, jelen * (treeIconCount + plantCount));
    }

    const danek = countByName(allMyAnimalsLR, "Daněk");
    if (danek > 0) {
        const hoofedCount = allMyAnimalsLR.filter(c => HOOFED_NAMES.includes(c.name)).length;
        addDetail("leftRight", `Daněk (×${danek}, 3 b za kopytníka = ${hoofedCount})`, danek * hoofedCount * 3);
    }

    const kuna = countByName(allMyAnimalsLR, "Kuna");
    if (kuna > 0) addDetail("leftRight", `Kuna (×${kuna}, 5 b za plně obsazený strom)`, kuna * fullyOccupiedTrees * 5);

    const jezevec = countByName(allMyAnimalsLR, "Jezevec");
    if (jezevec > 0) addDetail("leftRight", `Jezevec (×${jezevec}, 2 b/ks)`, jezevec * 2);

    const myval = countByName(allMyAnimalsLR, "Mýval");
    if (myval > 0) addDetail("leftRight", `Mýval (×${myval}, 0 b - efekt)`, 0);

    const komar = countByName(allMyAnimalsLR, "Komár");
    if (komar > 0) {
        const bats = allMyAnimalsLR.filter(c => BAT_NAMES.includes(c.name)).length;
        addDetail("leftRight", `Komár (×${komar}, 1 b za netopýra)`, komar * bats);
    }

    const uniqueBats = new Set(allMyAnimalsLR.filter(c => BAT_NAMES.includes(c.name)).map(c => c.name)).size;
    const totalBats = allMyAnimalsLR.filter(c => BAT_NAMES.includes(c.name)).length;
    if (uniqueBats >= 3) addDetail("leftRight", `Netopýři (${totalBats} ks, 3+ druhů = 5 b/ks)`, totalBats * 5);

    const plch = countByName(allMyAnimalsLR, "Plch");
    if (plch > 0) {
        const withBat = allMyAnimalsLR.filter(c =>
            c.name === "Plch" &&
            (c.slot.left || []).concat(c.slot.right || []).some(f =>
                BAT_NAMES.includes(CARD_DB[f]?.left?.name) || BAT_NAMES.includes(CARD_DB[f]?.right?.name)
            )
        ).length;
        if (withBat > 0) addDetail("leftRight", `Plch u netopýra (×${withBat}, 15 b/ks)`, withBat * 15);
    }

    // Alpy - vlevo/vpravo
    const kamzikCards = allMyAnimalsLR.filter(c => c.name === "Kamzík");
    if (kamzikCards.length > 0) {
        kamzikCards.forEach((k, i) => {
            const sameColorCount = countByColor(allMyCards, k.color);
            addDetail("leftRight", `Kamzík #${i + 1} (${k.color}, ${sameColorCount} karet × 3 b)`, sameColorCount * 3);
        });
    }

    const svist = countByName(allMyAnimalsLR, "Svišť");
    if (svist > 0) {
        addDetail("leftRight", `Svišť (×${svist}, 3 b za druh rostliny = ${uniquePlantCount})`, svist * uniquePlantCount * 3);
    }

    const kozorozec = countByName(allMyAnimalsLR, "Kozorožec");
    if (kozorozec > 0) addDetail("leftRight", `Kozorožec (×${kozorozec}, 10 b/ks)`, kozorozec * 10);

    const tetrev = countByName(allMyAnimalsLR, "Tetřev");
    if (tetrev > 0) {
        addDetail("leftRight", `Tetřev (×${tetrev}, 1 b za rostlinu = ${plantCount})`, tetrev * plantCount);
    }

    // Jeskyně
    if (breakdown.cave > 0) {
        breakdown.details.push({ category: "cave", label: `Jeskyně (${breakdown.cave} karet × 1 b)`, points: breakdown.cave });
    }

    breakdown.total = breakdown.trees + breakdown.top + breakdown.bottom + breakdown.leftRight + breakdown.cave;
    return breakdown;
}
