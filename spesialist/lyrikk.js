// Tillegg til fordypningskurs.js. Lastes etter hovedregisteret, før plattformens visninger.
const lyricTrack = {
  "id": "spesialist-lyrikk",
  "title": "Lyrikk og poetisk skrivekunst",
  "goal": "Utvikle originale dikt og en sammenhengende diktsamling gjennom verslære, klang, billedspråk, stemme, komposisjon og revisjon.",
  "kind": "spesialist",
  "studies": [
    "A104",
    "A105",
    "A106",
    "A107",
    "A108",
    "A109",
    "A110"
  ]
};
const lyricStudies = {
  "A104": {
    "id": "A104",
    "method": "Verslære og linjebrudd",
    "exercise": "Skriv ett dikt i to versjoner med samme ord, men ulik linjedeling. Marker tre brudd og begrunn virkningen. Lag også fire jambiske og fire trokeiske forsøkslinjer.",
    "criteria": [
      "Skill metrum fra faktisk talerytme",
      "Bruk linjebrudd med påviselig funksjon",
      "Sammenlign to versjoner uten å gjøre én form obligatorisk"
    ],
    "source": "spesialist/spesialist-lyrikk.md",
    "model": "spesialist/spesialist-lyrikk-verksted.md",
    "test": {
      "id": "fordypning-A104",
      "version": 1,
      "attemptSize": 5,
      "questions": [
        {
          "id": "fordypning-A104-1",
          "prompt": "Hva skiller metrum fra rytme i et dikt?",
          "correct": "Metrum er et mønster av trykk eller stavelser; rytme er den konkrete språklige realiseringen.",
          "distractors": [
            "Metrum er antall strofer; rytme er rimskjema.",
            "Metrum er uttaletempo; rytme er stavelsetall alene.",
            "Metrum er fri versform; rytme er bundet versform."
          ],
          "explanation": "Et metrisk mønster kan realiseres med variasjon i faktisk tale."
        },
        {
          "id": "fordypning-A104-2",
          "prompt": "I den stiliserte rekken da-DUM da-DUM, hvilken versfot gjentas?",
          "correct": "Jambe",
          "distractors": [
            "Troké",
            "Daktyl",
            "Anapest"
          ],
          "explanation": "Jamben har en svak og deretter en sterk posisjon."
        },
        {
          "id": "fordypning-A104-3",
          "prompt": "Hvilket av mønstrene viser en troké?",
          "correct": "DUM-da",
          "distractors": [
            "da-DUM",
            "DUM-da-da",
            "da-da-DUM"
          ],
          "explanation": "Trokeen har sterk posisjon før svak."
        },
        {
          "id": "fordypning-A104-4",
          "prompt": "I «Jeg bar nøkkelen / til huset som ikke fantes» fortsetter syntaksen etter linjeskiftet. Hva kalles dette?",
          "correct": "Enjambement",
          "distractors": [
            "Enderim",
            "Allitterasjon",
            "Kiasme"
          ],
          "explanation": "Enjambement er syntaktisk videreføring over versgrensen."
        },
        {
          "id": "fordypning-A104-5",
          "prompt": "Hva undersøkes best ved å flytte bruddet fra «jeg så / henne gå» til «jeg så henne / gå»?",
          "correct": "Endring i forventning og vekt ved linjegrensen.",
          "distractors": [
            "Endring i fortellerens identitet.",
            "Endring i det leksikalske ordforrådet.",
            "Endring i det grammatiske tempus."
          ],
          "explanation": "Ordene er de samme; linjedelingen endrer lesningens vekt."
        },
        {
          "id": "fordypning-A104-6",
          "prompt": "Et dikt har fire linjer i hver strofe, men skiftende trykkmønstre. Hva kan man fastslå?",
          "correct": "Strofene er regelmessige i linjetall, men metrum må undersøkes særskilt.",
          "distractors": [
            "Diktet har nødvendigvis jambisk metrum.",
            "Diktet har nødvendigvis enderim.",
            "Diktet mangler rytmisk organisering."
          ],
          "explanation": "Strofelengde avgjør ikke trykkmønster."
        },
        {
          "id": "fordypning-A104-7",
          "prompt": "Hva er en relevant funksjon for en kort isolert verslinje?",
          "correct": "Den kan gi et ord egen vekt eller skape et opphold.",
          "distractors": [
            "Den gjør alltid diktets taler upålitelig.",
            "Den opphever alle syntaktiske forbindelser.",
            "Den etablerer automatisk en fast versfot."
          ],
          "explanation": "Linjeisolasjon virker i samspill med konteksten."
        },
        {
          "id": "fordypning-A104-8",
          "prompt": "En elev skanderer et dikt og finner ett avvik fra grunnmønsteret. Hva er neste faglige steg?",
          "correct": "Undersøk naturlig uttale og om avviket har en tekstlig funksjon.",
          "distractors": [
            "Omskriv avviket før diktet leses.",
            "Forkast analysen av hele mønsteret.",
            "Tell bare rimord for å avgjøre trykket."
          ],
          "explanation": "Metrisk avvik kan være virkningsfullt eller skyldes en feilaktig skandering."
        }
      ]
    }
  },
  "A105": {
    "id": "A105",
    "method": "Klang og rytme",
    "exercise": "Skriv et dikt på 8–16 linjer. Utarbeid en klanglig variant og en mer nøktern variant. Les begge høyt og noter to steder der rytmen endrer betydning eller vekt.",
    "criteria": [
      "Bruk klang som funksjon, ikke dekor",
      "Undersøk trykk, tempo og pauser",
      "Dokumenter egne høytlesningsobservasjoner"
    ],
    "source": "spesialist/spesialist-lyrikk.md",
    "model": "spesialist/spesialist-lyrikk-verksted.md",
    "test": {
      "id": "fordypning-A105",
      "version": 1,
      "attemptSize": 5,
      "questions": [
        {
          "id": "fordypning-A105-1",
          "prompt": "Hvilket uttrykk har tydeligst allitterasjon?",
          "correct": "stille skritt stryker steinen",
          "distractors": [
            "stille hender holder glass",
            "vinden vender igjen i rommet",
            "en dør mot en gård"
          ],
          "explanation": "Allitterasjon er gjentakelse av innledende konsonantlyd; s-lyden dominerer eksemplet."
        },
        {
          "id": "fordypning-A105-2",
          "prompt": "Hva er assonans?",
          "correct": "Gjentakelse av vokallyd i ord eller stavelser.",
          "distractors": [
            "Gjentakelse av konsonanter ved ordstart.",
            "Lik lyd fra siste trykksterke vokal til ordslutt.",
            "Gjentakelse av en hel verslinje."
          ],
          "explanation": "Assonans gjelder vokalklang, uten krav om fullstendig rim."
        },
        {
          "id": "fordypning-A105-3",
          "prompt": "Hvilket par gir fullrim i vanlig østnorsk uttale?",
          "correct": "hus – mus",
          "distractors": [
            "hus – hest",
            "hus – hud",
            "hus – hysj"
          ],
          "explanation": "Rimlyden fra trykkvokalen og ut er lik i hus og mus."
        },
        {
          "id": "fordypning-A105-4",
          "prompt": "Hva er en cesur?",
          "correct": "En merkbar pause inne i en verslinje.",
          "distractors": [
            "En pause som alltid faller mellom strofer.",
            "Et skifte av diktets taler.",
            "Et rim mellom første og siste ord."
          ],
          "explanation": "Cesuren deler en linje rytmisk, ikke nødvendigvis typografisk."
        },
        {
          "id": "fordypning-A105-5",
          "prompt": "I «Stans. / Snu. / Se.» gir syntaksen en bestemt rytme. Hvilket grep er viktigst?",
          "correct": "Korte imperativer og punktum skaper avgrensede pulser.",
          "distractors": [
            "En fast jambisk grunnform.",
            "Kryssrim mellom tre linjer.",
            "En lang hypotaktisk periode."
          ],
          "explanation": "De korte kommandoene og pausene organiserer rytmen."
        },
        {
          "id": "fordypning-A105-6",
          "prompt": "En klangvariant av et dikt har mange s-lyder, men et fremmed ord er lagt inn bare for klangens skyld. Hva prøves først?",
          "correct": "Om ordet faktisk bidrar til motiv, stemme eller rytme.",
          "distractors": [
            "Om alle andre ord også kan få s-lyd.",
            "Om diktet kan få et enderim i hver linje.",
            "Om ordet kan stå sist i hver strofe."
          ],
          "explanation": "Klang skal vurderes sammen med betydning og sammenheng."
        },
        {
          "id": "fordypning-A105-7",
          "prompt": "Hvordan kan en høytlesningsprøve dokumenteres uten å påstå universell leservirkning?",
          "correct": "Noter egne registrerte trykk, pauser og alternative fremføringer.",
          "distractors": [
            "Oppgi hvilken reaksjon alle lesere må få.",
            "Bruk trykkmønsteret som bevis på forfatterens biografi.",
            "Erstatt observasjon med antall rim."
          ],
          "explanation": "Egen høytlesning er en avgrenset observasjon."
        },
        {
          "id": "fordypning-A105-8",
          "prompt": "Et dikt gjentar «ennå» i tre strofer. Hva bør analysen undersøke?",
          "correct": "Hvordan gjentakelsen skifter vekt og funksjon i hver sammenheng.",
          "distractors": [
            "Om gjentakelsen gjør diktet til en sonett.",
            "Om ordet nødvendigvis betyr det samme følelsesmessig hver gang.",
            "Om ordet kan erstattes av tre tilfeldig valgte synonymer."
          ],
          "explanation": "Repetisjon kan utvikle betydning gjennom kontekst."
        }
      ]
    }
  },
  "A106": {
    "id": "A106",
    "method": "Billedspråk og poetisk presisjon",
    "exercise": "Skriv to dikt på 6–12 linjer fra samme konkrete situasjon. Prøv metafor, metonymi og sansedetaljer; fjern eller revider ett bilde som bryter bildelogikken.",
    "criteria": [
      "Forankre bildene i tekstens konkrete verden",
      "Skille billedtyper og vurdere sammenheng",
      "Begrunn fortetning uten å utslette flertydighet"
    ],
    "source": "spesialist/spesialist-lyrikk.md",
    "model": "spesialist/spesialist-lyrikk-verksted.md",
    "test": {
      "id": "fordypning-A106",
      "version": 1,
      "attemptSize": 5,
      "questions": [
        {
          "id": "fordypning-A106-1",
          "prompt": "Hvilket uttrykk er en eksplisitt sammenligning?",
          "correct": "Lyset lå som mel på bordet.",
          "distractors": [
            "Lyset var mel på bordet.",
            "Lyset lå på bordet.",
            "Bordet ventet på lyset."
          ],
          "explanation": "Sammenligning bruker et eksplisitt sammenligningsledd som som."
        },
        {
          "id": "fordypning-A106-2",
          "prompt": "Hvilket eksempel bruker metonymi tydeligst?",
          "correct": "Hele salen reiste seg, der salen viser til publikum.",
          "distractors": [
            "Salen var et hav.",
            "Salen var kald som is.",
            "Salen hadde fire vinduer."
          ],
          "explanation": "Metonymi bygger på nærhet eller assosiasjon, her rom for menneskene."
        },
        {
          "id": "fordypning-A106-3",
          "prompt": "I «morgenen åpnet munnen» får et abstrakt fenomen kroppslig handling. Hvilket grep er dette?",
          "correct": "Personifikasjon",
          "distractors": [
            "Assonans",
            "Metonymisk stedsnavn",
            "Enjambement"
          ],
          "explanation": "Personifikasjon gir et ikke-menneskelig fenomen menneskelige egenskaper."
        },
        {
          "id": "fordypning-A106-4",
          "prompt": "Hva bør undersøkes når et dikt kaller sorgen både en låst dør og en oversvømt vei?",
          "correct": "Om bildenes forskjellige relasjoner til hindring utvikler motivet eller skaper uønsket brudd.",
          "distractors": [
            "Om alle metaforer må komme fra samme rom.",
            "Om begge bilder har likt stavelsestall.",
            "Om metaforer må kunne oversettes til ett synonym."
          ],
          "explanation": "Bildebrudd kan være tilsiktede; funksjon må vurderes i kontekst."
        },
        {
          "id": "fordypning-A106-5",
          "prompt": "Hvilken revisjon konkretiserer «jeg var urolig» uten å navngi følelsen?",
          "correct": "Jeg brettet kvitteringen til den revnet.",
          "distractors": [
            "Jeg var svært rastløs.",
            "Jeg følte en intens indre uro.",
            "Uroen var urolig."
          ],
          "explanation": "Handlingen gir en sansbar detalj som kan bære følelsen."
        },
        {
          "id": "fordypning-A106-6",
          "prompt": "Hvorfor er «et hav av tanker» ikke automatisk et dårlig bilde?",
          "correct": "En kjent metafor kan få særpreg gjennom konkret sammenheng eller videreutvikling.",
          "distractors": [
            "Alle etablerte metaforer er originale.",
            "Alle metaforer er presise når de rimer.",
            "Familiaritet gjør bildet entydig sant."
          ],
          "explanation": "Klisépreg vurderes i bruk, ikke bare gjennom enkeltuttrykket."
        },
        {
          "id": "fordypning-A106-7",
          "prompt": "Et dikt bruker en tom kopp tre ganger. Hva taler for symbolsk funksjon?",
          "correct": "Koppen inngår i et mønster og endrer betydning gjennom diktet.",
          "distractors": [
            "Alle hverdagsobjekter har en universell symbolfasit.",
            "Koppen er nevnt i tittelen alene.",
            "Koppen står i et rimpar."
          ],
          "explanation": "Symbolsk funksjon kan begrunnes med tekstens forbindelser."
        },
        {
          "id": "fordypning-A106-8",
          "prompt": "Et dikt har flere mulige lesninger av et bilde. Hva er faglig holdbar kritikk?",
          "correct": "Vurder lesningene mot konkrete ord og sammenhenger uten å kreve én parafrase.",
          "distractors": [
            "Godta enhver tolkning uten tekstbelegg.",
            "Velg forfatterens antatte biografi som fasit.",
            "Bytt alltid bildet ut med et abstrakt begrep."
          ],
          "explanation": "Flertydighet er ikke det samme som vilkårlighet."
        }
      ]
    }
  },
  "A107": {
    "id": "A107",
    "method": "Lyrisk stemme og perspektiv",
    "exercise": "Skriv to versjoner av et dikt om en avskjed: én med et lyrisk jeg og én med en annen taleposisjon. Bevar minst tre observasjoner og noter endret kunnskap og avstand.",
    "criteria": [
      "Skill lyrisk taler fra biografisk forfatter",
      "Styr adressat, pronomen og kunnskapsgrenser",
      "Vis perspektivets virkning i konkrete linjer"
    ],
    "source": "spesialist/spesialist-lyrikk.md",
    "model": "spesialist/spesialist-lyrikk-verksted.md",
    "test": {
      "id": "fordypning-A107",
      "version": 1,
      "attemptSize": 5,
      "questions": [
        {
          "id": "fordypning-A107-1",
          "prompt": "Hva kan man slutte sikkert fra at et dikt bruker «jeg»?",
          "correct": "Diktet etablerer en førstepersonstaler.",
          "distractors": [
            "Forfatteren beskriver en faktisk hendelse i eget liv.",
            "Talerens utsagn er nødvendigvis sanne.",
            "Diktet er en dagboktekst."
          ],
          "explanation": "Et lyrisk jeg er en tekstlig taleposisjon."
        },
        {
          "id": "fordypning-A107-2",
          "prompt": "I «du som aldri svarte» er «du» først og fremst hva i diktet?",
          "correct": "En adressert posisjon i ytringen.",
          "distractors": [
            "En sikkert identifisert biografisk person.",
            "En allvitende forteller.",
            "Et metrisk tegn."
          ],
          "explanation": "Adressaten må forstås ut fra teksten."
        },
        {
          "id": "fordypning-A107-3",
          "prompt": "Hvordan endres et dikt når «jeg vet at du savner meg» blir «jeg ser jakken din på kroken»?",
          "correct": "En påstand om andres indre liv erstattes av en observasjon.",
          "distractors": [
            "Metrum blir nødvendigvis jambisk.",
            "Adressaten blir en tredjepersonsforteller.",
            "Det lyriske jeget forsvinner."
          ],
          "explanation": "Revisjonen avgrenser hva taleren hevder å vite."
        },
        {
          "id": "fordypning-A107-4",
          "prompt": "Et dikt henvender seg til en død person som om personen kunne svare. Hvilket grep kan beskrive dette?",
          "correct": "Apostrofe",
          "distractors": [
            "Metonymi",
            "Kryssrim",
            "Cesur"
          ],
          "explanation": "Apostrofe er direkte henvendelse til blant annet en fraværende eller ikke-svarende adressat."
        },
        {
          "id": "fordypning-A107-5",
          "prompt": "Hva bør holdes stabilt i en kontrollert perspektivprøve?",
          "correct": "Noen sentrale observasjoner eller situasjonsdetaljer.",
          "distractors": [
            "Alle pronomen og talerposisjoner.",
            "Nøyaktig samme kunnskapsnivå for alle talere.",
            "Alle tolkninger i etterkant."
          ],
          "explanation": "Felles detaljer gjør perspektivets egen virkning lettere å sammenligne."
        },
        {
          "id": "fordypning-A107-6",
          "prompt": "Når «vi» brukes i et dikt, hva er et relevant spørsmål?",
          "correct": "Hvem ytringen inkluderer, hvem den utelater, og om referansen endres.",
          "distractors": [
            "Hvilken versfot pronomenet alene danner.",
            "Om alle lesere faktisk deler talerens erfaring.",
            "Om diktet automatisk er et kollektivt manifest."
          ],
          "explanation": "Pronomen kan etablere og forskyve fellesskap."
        },
        {
          "id": "fordypning-A107-7",
          "prompt": "Et dikt skifter fra «hun» til «jeg» uten forklaring. Hva bør revideres eller undersøkes?",
          "correct": "Om skiftet er lesbart gjennom tekstens signaler og har en funksjon.",
          "distractors": [
            "Alle pronomen må standardiseres til tredjeperson.",
            "Skiftet beviser at diktet er selvbiografisk.",
            "Linjetallet må økes til fjorten."
          ],
          "explanation": "Perspektivskifte kan være et bevisst poetisk grep."
        },
        {
          "id": "fordypning-A107-8",
          "prompt": "Hva er en holdbar vurdering av en taler som sier «jeg er ikke redd», mens hendene skjelver?",
          "correct": "Ord og kroppslig detalj kan etablere en spenning i talerens selvframstilling.",
          "distractors": [
            "Forfatteren har nødvendigvis angst.",
            "Talerens utsagn er objektivt falskt uten flere opplysninger.",
            "Diktet har ingen mulig lyrisk stemme."
          ],
          "explanation": "Teksten kan åpne en spenning uten biografisk diagnose."
        }
      ]
    }
  },
  "A108": {
    "id": "A108",
    "method": "Diktkomposisjon og poetiske former",
    "exercise": "Skriv et 14-linjers dikt med en tydelig vending og en fri versjon av samme motiv. Begrunn strofeorden, gjentakelse og slutt; skill valgt form fra historiske sjangerkrav.",
    "criteria": [
      "Bruk form og vending funksjonelt",
      "Bygg forbindelser mellom delene",
      "Prøv en alternativ avslutning og begrunn valget"
    ],
    "source": "spesialist/spesialist-lyrikk.md",
    "model": "spesialist/spesialist-lyrikk-verksted.md",
    "test": {
      "id": "fordypning-A108",
      "version": 1,
      "attemptSize": 5,
      "questions": [
        {
          "id": "fordypning-A108-1",
          "prompt": "Hva kjennetegner en volta i en sonett?",
          "correct": "En betydningsmessig eller argumentativ vending.",
          "distractors": [
            "Et obligatorisk identisk rim i alle linjer.",
            "En linje med nøyaktig én stavelse.",
            "En pause etter hvert ord."
          ],
          "explanation": "Volta er en vending, med plassering som varierer mellom tradisjoner."
        },
        {
          "id": "fordypning-A108-2",
          "prompt": "Hvilket oppsett svarer til en vanlig petrarkisk sonett?",
          "correct": "En oktav og en sekstett, til sammen 14 linjer.",
          "distractors": [
            "Tre kvartetter og én kuplett.",
            "Fem tersetter og én kvartett.",
            "Tre linjer med et 5–7–5-mønster."
          ],
          "explanation": "Oktav og sekstett er karakteristisk for den petrarkiske tradisjonen."
        },
        {
          "id": "fordypning-A108-3",
          "prompt": "Hvilket rimskjema er typisk for en shakespearesk sonett?",
          "correct": "ABAB CDCD EFEF GG",
          "distractors": [
            "ABBA ABBA CDE CDE",
            "ABA BCB CDC DED",
            "AABB CCDD EEFF GG"
          ],
          "explanation": "Tre kryssrimede kvartetter og en avsluttende kuplett er typisk."
        },
        {
          "id": "fordypning-A108-4",
          "prompt": "Hva skiller prosadikt fra vanlig fortellende prosa som faglig utgangspunkt?",
          "correct": "Prosadikt kan organisere språket lyrisk uten typografiske verslinjer.",
          "distractors": [
            "Prosadikt må alltid ha fjorten setninger.",
            "Prosadikt kan aldri inneholde hendelser.",
            "Prosadikt må følge jambisk metrum."
          ],
          "explanation": "Prosadiktets lyriske konsentrasjon krever ikke versoppsett."
        },
        {
          "id": "fordypning-A108-5",
          "prompt": "En strofe gjentar åpningsbildet, men fra en ny posisjon. Hva kan dette skape?",
          "correct": "En kompositorisk forbindelse med forskjøvet betydning.",
          "distractors": [
            "En garanti for at alle linjer har samme metrum.",
            "En obligatorisk symmetri i rim.",
            "En entydig moral."
          ],
          "explanation": "Gjentakelse kan etablere og forandre relasjoner i helheten."
        },
        {
          "id": "fordypning-A108-6",
          "prompt": "En elev skriver et 14-linjers dikt uten fast rim og kaller det sonettinspirert. Hva er presist?",
          "correct": "Beskriv hvilke sonettrekk teksten prøver og hvilke den fraviker.",
          "distractors": [
            "Kall det en klassisk petrarkisk sonett uten videre.",
            "Forkast diktet fordi fri form er umulig.",
            "Påstå at alle 14-linjers dikt følger samme rimskjema."
          ],
          "explanation": "Sjangerbetegnelse bør være presis om form og tradisjon."
        },
        {
          "id": "fordypning-A108-7",
          "prompt": "En slutt gjentar eksplisitt hva alle foregående bilder betyr. Hva er en relevant motprøve?",
          "correct": "Les diktet uten forklaringslinjen og undersøk om forbindelsene fortsatt bærer.",
          "distractors": [
            "Fjern alle konkrete bilder og behold forklaringen.",
            "Legg til en tredje parafrase av motivet.",
            "Gjør hver strofe identisk med slutten."
          ],
          "explanation": "Slutten kan åpne eller lukke betydning; motprøven gjør virkningen synlig."
        },
        {
          "id": "fordypning-A108-8",
          "prompt": "Hva bør avgjøre om en strofe flyttes i et dikt?",
          "correct": "Hvordan flyttingen endrer forventning, kontrast og utvikling.",
          "distractors": [
            "Om alle strofer blir like lange.",
            "Om første bokstav i strofen er alfabetisk riktig.",
            "Om tittelen får samme stavelsestall."
          ],
          "explanation": "Komposisjon vurderes gjennom delens funksjon i helheten."
        }
      ]
    }
  },
  "A109": {
    "id": "A109",
    "method": "Diktsamling og poetisk revisjon",
    "exercise": "Sett sammen fire egne dikt til en foreløpig sekvens. Lag to rekkefølger, revider minst ett dikt strukturelt og fem linjer i materialet. Dokumenter hva endringene gjør.",
    "criteria": [
      "Komponer en sekvens med kontrast og utvikling",
      "Revider struktur før detaljvalg når hensiktsmessig",
      "Dokumenter konkrete alternativer og kritisk egenlesning"
    ],
    "source": "spesialist/spesialist-lyrikk.md",
    "model": "spesialist/spesialist-lyrikk-verksted.md",
    "test": {
      "id": "fordypning-A109",
      "version": 1,
      "attemptSize": 5,
      "questions": [
        {
          "id": "fordypning-A109-1",
          "prompt": "Hva er et relevant komposisjonskriterium for en diktsamling?",
          "correct": "Forbindelser og kontraster mellom dikt som endrer lesningen av helheten.",
          "distractors": [
            "At samtlige dikt har identisk rimskjema.",
            "At alle dikt er like lange.",
            "At alle dikt har samme taler."
          ],
          "explanation": "En samling kan ha enhet gjennom variasjon og utvikling."
        },
        {
          "id": "fordypning-A109-2",
          "prompt": "Fire dikt handler om tap. Hvordan kan sekvensen unngå ensformighet?",
          "correct": "Prøv skiftende perspektiv, intensitet og konkrete situasjoner.",
          "distractors": [
            "Fjern alle dikt som bruker samme motiv.",
            "Gi alle dikt identisk tittel.",
            "Øk antall abstrakte følelsesord."
          ],
          "explanation": "Tematisk enhet trenger ikke identisk utførelse."
        },
        {
          "id": "fordypning-A109-3",
          "prompt": "Hva skiller strukturell revisjon fra linjeredigering i en samling?",
          "correct": "Strukturell revisjon kan endre diktorden og utvalg; linjeredigering endrer språk på lokalt nivå.",
          "distractors": [
            "Strukturell revisjon endrer bare komma.",
            "Linjeredigering endrer alltid hele samlingsrekkefølgen.",
            "Begge betyr bare rettskriving."
          ],
          "explanation": "Nivåene har ulike omfang, men kan påvirke hverandre."
        },
        {
          "id": "fordypning-A109-4",
          "prompt": "Et dikt gjentar et ord som redaktøren vil stryke. Hva bør forfatteren prøve?",
          "correct": "Sammenlign med og uten ordet med hensyn til rytme og motiv.",
          "distractors": [
            "Stryk alltid alle gjentakelser.",
            "Behold alltid alle gjentakelser.",
            "Bytt automatisk til et mer sjeldent synonym."
          ],
          "explanation": "Revisjon er en funksjonsprøve, ikke en mekanisk regel."
        },
        {
          "id": "fordypning-A109-5",
          "prompt": "To dikt avsluttes med samme bilde av en dør. Hva er en god sekvensprøve?",
          "correct": "Plasser dem i ulike avstander og vurder hvordan ekkoet virker.",
          "distractors": [
            "Fjern automatisk begge dørbildene.",
            "Gjør alle øvrige dikt til dørdikt.",
            "Sorter samlingen etter linjetall."
          ],
          "explanation": "Plassering kan gi ekko, kontrast eller uønsket repetisjon."
        },
        {
          "id": "fordypning-A109-6",
          "prompt": "Hvordan dokumenteres en reell revisjon mest presist?",
          "correct": "Vis identifiserbare før- og etterlinjer med begrunnelse for endringen.",
          "distractors": [
            "Oppgi bare at teksten er blitt bedre.",
            "Skriv et nytt dikt og kall det forrige utkast.",
            "Oppgi antatt leserrespons som observert."
          ],
          "explanation": "Sporbarhet gjør endringene etterprøvbare."
        },
        {
          "id": "fordypning-A109-7",
          "prompt": "En leser opplever et dikt som uklart, men gir ingen konkrete eksempler. Hva gjør forfatteren?",
          "correct": "Be om tekststeder og prøv en avgrenset variant før beslutning.",
          "distractors": [
            "Fjern all flertydighet straks.",
            "Avvis all kritikk som smak.",
            "Bytt sjanger uten å undersøke teksten."
          ],
          "explanation": "Respons kan undersøkes uten å behandles som fasit."
        },
        {
          "id": "fordypning-A109-8",
          "prompt": "Hva bør egenvurderingen av en samling inneholde?",
          "correct": "Konkrete styrker, uløste problemer og hva som faktisk er prøvd.",
          "distractors": [
            "En garanti for at samlingen vil utgis.",
            "En rangering av alle andre poeter.",
            "En påstand om uavhengig godkjenning uten leser."
          ],
          "explanation": "Egenvurdering må skille faktisk arbeid fra ønsket virkning."
        }
      ]
    }
  },
  "A110": {
    "id": "A110",
    "method": "Avsluttende lyrikkmappe",
    "exercise": "Lever seks originale dikt på til sammen 48–100 verslinjer, tidligere versjoner av to dikt, form- og rytmenotat, billed- og stemmenotat, komposisjonskart, revisjonslogg, egenvurdering og seks egne fagspørsmål.",
    "criteria": [
      "Skap en selvstendig sammenhengende samling med variasjon",
      "Vis bevisst form, klang, billedspråk og stemme",
      "Dokumenter sporbar revisjon og begrunnet egenvurdering"
    ],
    "source": "spesialist/spesialist-lyrikk.md",
    "model": "spesialist/spesialist-lyrikk-verksted.md",
    "capstone": true,
    "fullModel": "spesialist/sluttarbeid-a110.md",
    "deliverables": [
      {
        "id": "samling",
        "label": "Original diktsamling",
        "hint": "Seks dikt, 48–100 verslinjer totalt"
      },
      {
        "id": "tidligere",
        "label": "Tidligere versjoner",
        "hint": "To dikt fra samlingen"
      },
      {
        "id": "form",
        "label": "Form- og rytmenotat",
        "hint": "Linjedeling, metrum eller fri rytme og klang"
      },
      {
        "id": "bilde",
        "label": "Billed- og stemmenotat",
        "hint": "Konkrete tekststeder og taleposisjoner"
      },
      {
        "id": "komposisjon",
        "label": "Komposisjonskart",
        "hint": "To rekkefølger og begrunnet endelig orden"
      },
      {
        "id": "revisjon",
        "label": "Revisjonslogg",
        "hint": "Ett større grep og minst fem linjevalg"
      },
      {
        "id": "vurdering",
        "label": "Egenvurdering",
        "hint": "Styrker, svakheter og faktisk gjennomførte prøver"
      },
      {
        "id": "quiz",
        "label": "Seks fagspørsmål",
        "hint": "Fire alternativer, fasit og forklaring"
      }
    ],
    "test": {
      "id": "fordypning-A110",
      "version": 1,
      "attemptSize": 10,
      "questions": [
        {
          "id": "fordypning-A110-1",
          "prompt": "En student leverer seks dikt, men bare 31 verslinjer. Hva gjenstår etter oppgaven?",
          "correct": "Oppfylle linjeomfanget 48–100 med faglig begrunnet arbeid.",
          "distractors": [
            "Legge til 17 linjer i revisjonsloggen.",
            "Telle titler og tomrom som verslinjer.",
            "Erstatte diktene med seks sammendrag."
          ],
          "explanation": "Linjeomfanget gjelder selve diktene, ikke dokumentasjonen."
        },
        {
          "id": "fordypning-A110-2",
          "prompt": "Hvilken leveranse dokumenterer best at to dikt er revidert?",
          "correct": "Tidligere versjoner av de samme to diktene og sammenlignbare sluttversjoner.",
          "distractors": [
            "To nye dikt om samme tema.",
            "To dikt av andre forfattere.",
            "En liste over ønskede endringer uten førtekst."
          ],
          "explanation": "Sammenligningen må gjelde det aktuelle manuset."
        },
        {
          "id": "fordypning-A110-3",
          "prompt": "Et dikt bruker fri versform. Hva er en relevant rytmeanalyse?",
          "correct": "Trykk, syntaktiske pauser, linjelengder og klanglige gjentakelser.",
          "distractors": [
            "Bare avkrysning for fravær av metrum.",
            "Bare telling av strofetitler.",
            "Et påtvunget jambisk skjema uansett uttale."
          ],
          "explanation": "Fri form kan ha tydelig rytmisk organisering."
        },
        {
          "id": "fordypning-A110-4",
          "prompt": "Hva bør samlingens komposisjonskart vise?",
          "correct": "Diktorden, forbindelser, kontraster og begrunnede overganger.",
          "distractors": [
            "Bare antall ord i hver tittel.",
            "Forfatterens personlige biografi uten tekstkobling.",
            "En regel om at alle dikt må være kronologiske."
          ],
          "explanation": "Kartet begrunner samlingen som sekvens."
        },
        {
          "id": "fordypning-A110-5",
          "prompt": "Et dikt kan leses som både avskjed og venting. Hva slags prøveoppgave er faglig forsvarlig?",
          "correct": "Spør hvilken konkret detalj som støtter en av lesningene.",
          "distractors": [
            "Spør hvilken følelse alle lesere må oppleve.",
            "Spør hvilken tolkning som er moralsk best.",
            "Spør hvilken lesning forfatteren må ha ment i virkeligheten."
          ],
          "explanation": "Flervalg kan teste tekstbelegg, ikke fastsette all estetisk mening."
        },
        {
          "id": "fordypning-A110-6",
          "prompt": "En student har bevart et gammelt bilde etter revisjon. Hva kan dokumentere et godt valg?",
          "correct": "En sammenligning som viser hva bildet tilfører rytme eller sammenheng.",
          "distractors": [
            "En påstand om at førsteutkast alltid er best.",
            "En påstand om at ingen revisjon var nødvendig.",
            "En oversikt over ordbokdefinisjoner uten tekstkobling."
          ],
          "explanation": "Bevaring kan være et begrunnet resultat av revisjon."
        },
        {
          "id": "fordypning-A110-7",
          "prompt": "Hva må et notat om lyrisk stemme skille?",
          "correct": "Tekstlig taler og adressat fra ubegrunnede biografiske slutninger.",
          "distractors": [
            "Alle dikt med og uten enderim.",
            "Første strofe fra alle andre strofer.",
            "Metrum fra antall ord alene."
          ],
          "explanation": "Talerposisjon er ikke identisk med forfatterbiografi."
        },
        {
          "id": "fordypning-A110-8",
          "prompt": "En student oppgir at diktet er lest høyt av tre andre, men har bare lest det selv. Hva skal notatet si?",
          "correct": "At det er gjennomført egen høytlesning, ikke ekstern respons.",
          "distractors": [
            "At tre hypotetiske lesere teller som tre faktiske.",
            "At egen høytlesning beviser universell leservirkning.",
            "At all leserrespons er irrelevant."
          ],
          "explanation": "Dokumentasjon må gjengi hva som faktisk er gjort."
        },
        {
          "id": "fordypning-A110-9",
          "prompt": "Hva bør seks selvlagde fagspørsmål inneholde?",
          "correct": "Fire svaralternativer, én begrunnet fasit og kobling til konkrete faglige grep.",
          "distractors": [
            "Fire ulike meninger uten faglig begrunnelse.",
            "Seks spørsmål om hvilken tekst som er vakrest.",
            "Seks spørsmål uten svaralternativer."
          ],
          "explanation": "Spørsmålene må ha etterprøvbart faglig grunnlag."
        },
        {
          "id": "fordypning-A110-10",
          "prompt": "Studenten har bestått alle prøver, men mangler komposisjonskartet. Hva er status?",
          "correct": "Sluttarbeidet er ufullstendig til leveransen er registrert og egenvurdert.",
          "distractors": [
            "Spesialistbeviset er opptjent automatisk.",
            "Komposisjonskartet kan erstattes av en ekstra poengsum.",
            "Alle tidligere prøver må slettes."
          ],
          "explanation": "Prøvekravet og praktiske leveranser er selvstendige porter."
        },
        {
          "id": "fordypning-A110-11",
          "prompt": "En student endrer et dikt etter å ha bekreftet sluttarbeidet. Hva bør skje?",
          "correct": "Ny egenvurdering og bekreftelse av det endrede materialet.",
          "distractors": [
            "Automatisk bortfall av alle tidligere kursbevis.",
            "Ingen vurdering hvis sluttprøven er bestått.",
            "Automatisk ekstern godkjenning."
          ],
          "explanation": "En tidligere egenvurdering dekker ikke nødvendigvis den nye versjonen."
        },
        {
          "id": "fordypning-A110-12",
          "prompt": "Hva dokumenterer akademiets lyrikkbevis?",
          "correct": "Registrert egenarbeid, oppfylte interne kriterier og beståtte prøver.",
          "distractors": [
            "At et forlag har antatt diktsamlingen.",
            "At en offentlig instans har akkreditert poeten.",
            "At uavhengige kritikere har godkjent kunstnerisk kvalitet."
          ],
          "explanation": "Beviset er et internt selvstudiebevis."
        }
      ]
    }
  }
};
if (deepTracks.some(t => t.id === lyricTrack.id) || Object.keys(lyricStudies).some(id => Object.hasOwn(deepStudies,id))) throw new Error('Kollisjon i lyrikkregisteret');
deepTracks.push(lyricTrack);
Object.assign(deepStudies, lyricStudies);
