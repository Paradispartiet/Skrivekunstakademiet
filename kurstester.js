// Versjon 2: fem faglige emnepar per trinn, med grunnlag og situasjonsbasert anvendelse. Konstruerte case. Faglig gjennomgang gjenstår.
const courseTests = {
  "skrivekunst": [
    {
      "id": "skrivekunst-1",
      "version": 2,
      "questions": [
        {
          "id": "skrivekunst-1-1",
          "prompt": "Hvilken detalj konkretiserer nervøsitet?",
          "correct": "Hun brettet billetten flere ganger.",
          "distractors": [
            "Hun var veldig nervøs.",
            "Hun følte en ubeskrivelig uro.",
            "Stemningen var intens."
          ],
          "explanation": "Handling gir leseren et observerbart holdepunkt.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 2
        },
        {
          "id": "skrivekunst-1-2",
          "prompt": "Hva bør avgjøre valg av detalj?",
          "correct": "Detaljens funksjon i teksten.",
          "distractors": [
            "Detaljens lengde.",
            "Hvor sjelden ordet er.",
            "Antall adjektiver."
          ],
          "explanation": "En detalj bør bidra til situasjonen eller forståelsen.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 2
        },
        {
          "id": "skrivekunst-1-3",
          "prompt": "Hva skiller hensikt fra budskap?",
          "correct": "Hensikt gjelder hva teksten skal gjøre; budskap hva den uttrykker.",
          "distractors": [
            "De er alltid identiske.",
            "Budskap er setningslengde.",
            "Hensikt er alltid en moral."
          ],
          "explanation": "Tekstens funksjon kan være å undersøke et spørsmål uten fasit.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 1
        },
        {
          "id": "skrivekunst-1-4",
          "prompt": "Hvordan kan setningsrytme påvirke en scene?",
          "correct": "Den kan variere tempo og vektlegging.",
          "distractors": [
            "Korte setninger er alltid bedre.",
            "Lange setninger er alltid mer presise.",
            "Rytme gjelder bare dikt."
          ],
          "explanation": "Rytme er et funksjonelt valg.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 3
        },
        {
          "id": "skrivekunst-1-5",
          "prompt": "Hva gjør en metafor funksjonell?",
          "correct": "Den belyser en relevant likhet.",
          "distractors": [
            "Den er så uklar som mulig.",
            "Den erstatter alle konkrete detaljer.",
            "Den må rime."
          ],
          "explanation": "Metaforen skal bidra til mening.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 4
        },
        {
          "id": "skrivekunst-1-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 2,
          "prompt": "En tekst sier: «Hun var utålmodig.» Hvilken omskriving lar handlingen bære betydningen?",
          "correct": "Hun så på klokken, la mobilen i lomma og tok den opp igjen.",
          "distractors": [
            "Hun ventet med en uvanlig sterk utålmodighet.",
            "Hun var rastløs, men forsøkte å være tålmodig.",
            "Hun betraktet den uvanlig flotte klokken på veggen."
          ],
          "explanation": "Gjennom gjentatte handlinger får leseren observerbart belegg for en tolkning."
        },
        {
          "id": "skrivekunst-1-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 2,
          "prompt": "En scene handler om en oppsigelse. Hvilken detalj er mest relevant dersom målet er å vise at den ansatte mister tilgang til arbeidsplassen?",
          "correct": "Adgangskortet blinker rødt ved døren.",
          "distractors": [
            "Kaffen er mørkere enn vanlig.",
            "Møterommet har tolv stoler.",
            "Vinduene vender mot øst."
          ],
          "explanation": "Adgangskortet gjør en konsekvens av oppsigelsen konkret."
        },
        {
          "id": "skrivekunst-1-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 1,
          "prompt": "En forfatter vil undersøke ensomhet uten å gi leseren en ferdig moralsk konklusjon. Hvilket valg passer hensikten?",
          "correct": "La to karakterers ulike erfaringer utvikle spørsmålet.",
          "distractors": [
            "Avslutt hvert avsnitt med at ensomhet er galt.",
            "Fjern alle motstridende erfaringer fra fortellingen.",
            "Begynn med en definisjon og gjenta den til slutt."
          ],
          "explanation": "Undersøkende litteratur kan gi rom for flere erfaringer uten å miste retning."
        },
        {
          "id": "skrivekunst-1-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 3,
          "prompt": "«Hun låste døren, slo av lyset, gikk ned trappen og stanset da hun hørte lyden.» Hvilken revisjon fremhever stansen?",
          "correct": "Hun låste døren, slo av lyset og gikk ned trappen. Så stanset hun. En lyd.",
          "distractors": [
            "Hun foretok låsing, slukking og nedstigning før hun stanset.",
            "Hun låste. Hun slukket. Hun gikk. Hun stanset. Hun hørte.",
            "Etter at hun hadde låst døren og slukket lyset, stanset hun på grunn av en lyd."
          ],
          "explanation": "Variasjonen mellom flyt og korte avsluttende enheter gir stansen særskilt vekt."
        },
        {
          "id": "skrivekunst-1-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 4,
          "prompt": "En novelle bruker en tom stol som tilbakevendende bilde på fravær. Hva vil styrke bildets funksjon?",
          "correct": "La stolens betydning endres gjennom karakterens handlinger.",
          "distractors": [
            "Forklar i hver scene at stolen symboliserer fravær.",
            "Erstatt stolen med stadig mer kompliserte bilder.",
            "Legg inn flere symboler uten forbindelse til konflikten."
          ],
          "explanation": "Et bilde kan utvikle mening gjennom situasjoner fremfor gjentatt forklaring."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    },
    {
      "id": "skrivekunst-2",
      "version": 2,
      "questions": [
        {
          "id": "skrivekunst-2-1",
          "prompt": "Hva innebærer avgrenset fokalisering?",
          "correct": "Informasjonen begrenses til et bestemt perspektiv.",
          "distractors": [
            "Alle personers tanker er tilgjengelige.",
            "Fortellingen må være i første person.",
            "Fortelleren må være forfatteren."
          ],
          "explanation": "Perspektiv styrer hvilken informasjon leseren får.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 5
        },
        {
          "id": "skrivekunst-2-2",
          "prompt": "Når er referat nyttig?",
          "correct": "Når et lengre tidsrom kan sammenfattes uten å miste nødvendig mening.",
          "distractors": [
            "Når alle hendelser må gjengis ordrett.",
            "Når dialog ikke er tillatt.",
            "Bare ved dokumentarisk prosa."
          ],
          "explanation": "Referat komprimerer tid.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 6
        },
        {
          "id": "skrivekunst-2-3",
          "prompt": "Hvordan vises motivasjon gjennom handling?",
          "correct": "La karakterens valg og konsekvenser gi grunnlag for forståelse.",
          "distractors": [
            "Forklar alle følelser på forhånd.",
            "Gi karakteren et langt navn.",
            "Fjern konflikten."
          ],
          "explanation": "Valg kan vise hva som står på spill.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 7
        },
        {
          "id": "skrivekunst-2-4",
          "prompt": "Hva er undertekst?",
          "correct": "Mening leseren kan slutte fra det som sies og gjøres.",
          "distractors": [
            "En fotnote.",
            "En ordrett gjentakelse.",
            "En overskrift."
          ],
          "explanation": "Undertekst oppstår i forholdet mellom uttrykk og implisitt mening.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 8
        },
        {
          "id": "skrivekunst-2-5",
          "prompt": "Hva er et perspektivbrudd?",
          "correct": "Fortelleren gir tilgang til kunnskap utenfor det etablerte perspektivet uten begrunnelse.",
          "distractors": [
            "Et nytt avsnitt.",
            "En dialogpause.",
            "En beskrivelse av rommet."
          ],
          "explanation": "Perspektivbrudd må vurderes mot fortellingens etablerte regler.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 5
        },
        {
          "id": "skrivekunst-2-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 5,
          "prompt": "Fortellingen følger Livs avgrensede perspektiv. Hun ser naboen gå raskt. Hvilken setning holder perspektivet?",
          "correct": "Naboen gikk fort; Liv lurte på om han var forsinket.",
          "distractors": [
            "Naboen gikk fort fordi han fryktet en oppsigelse.",
            "Naboen husket den hemmelige samtalen fra i går.",
            "Naboen planla å flytte uten at Liv visste det."
          ],
          "explanation": "Liv kan observere tempoet og gjøre en uttrykkelig antakelse, men ikke vite naboens tanker."
        },
        {
          "id": "skrivekunst-2-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 6,
          "prompt": "En roman skal skildre fem år med rutine før et avgjørende møte. Hvilken disponering tjener dette målet?",
          "correct": "Sammenfatt rutinen og dramatiser det avgjørende møtet.",
          "distractors": [
            "Dramatiser hver enkelt arbeidsdag like utførlig.",
            "Referer møtet i én bisetning og dramatiser hele rutinen.",
            "Gjengi bare en kalender med møtedatoer."
          ],
          "explanation": "Referat og scene fordeler oppmerksomheten etter hendelsenes betydning."
        },
        {
          "id": "skrivekunst-2-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 7,
          "prompt": "En person ønsker å bli værende i hjembyen, men har fått jobb et annet sted. Hva viser konflikten gjennom handling?",
          "correct": "Hun bestiller flyttebil og avbestiller den samme kveld.",
          "distractors": [
            "Fortelleren opplyser at hun har motstridende følelser.",
            "Hun sier at hjemstedet har vakre omgivelser.",
            "Fortelleren forklarer hva en konflikt er."
          ],
          "explanation": "De motstridende handlingene viser at to ønsker står mot hverandre."
        },
        {
          "id": "skrivekunst-2-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 8,
          "prompt": "«Du kunne ha ringt.» «Jeg hadde ikke strøm.» Hvilken videre replikk gir mest undertekst om et gjentatt tillitsbrudd?",
          "correct": "«Det hadde du ikke sist heller.»",
          "distractors": [
            "«En telefon trenger elektrisk strøm.»",
            "«Jeg er sint på grunn av gjentatte tillitsbrudd.»",
            "«Telefonen din har en svart skjerm.»"
          ],
          "explanation": "Replikken viser et mønster og lar leseren utlede konflikten."
        },
        {
          "id": "skrivekunst-2-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 5,
          "prompt": "En scene er fortalt tett fra et barns perspektiv. Hvilket tillegg skaper et ubegrunnet perspektivbrudd?",
          "correct": "Moren angret i hemmelighet på ekteskapet sitt.",
          "distractors": [
            "Moren la brevet i skuffen.",
            "Barnet syntes moren snakket lavere enn vanlig.",
            "Barnet så at brevet var brettet to ganger."
          ],
          "explanation": "Tilgang til morens private tanker bryter med barnets etablerte kunnskapsramme."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    },
    {
      "id": "skrivekunst-3",
      "version": 2,
      "questions": [
        {
          "id": "skrivekunst-3-1",
          "prompt": "Hva skaper funksjonell konflikt?",
          "correct": "Et hinder eller motstridende mål med betydning for handlingen.",
          "distractors": [
            "Alltid fysisk vold.",
            "Flest mulig bipersoner.",
            "Et vanskelig ord."
          ],
          "explanation": "Konflikt kan være indre, relasjonell eller situasjonell.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 9
        },
        {
          "id": "skrivekunst-3-2",
          "prompt": "Når bidrar miljøbeskrivelse til fortellingen?",
          "correct": "Når miljøet påvirker forståelse, situasjon eller handling.",
          "distractors": [
            "Når den lister alt i rommet.",
            "Når den alltid innleder et kapittel.",
            "Når den gjentar tittelen."
          ],
          "explanation": "Detaljer velges etter funksjon.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 10
        },
        {
          "id": "skrivekunst-3-3",
          "prompt": "Hva er et motiv?",
          "correct": "Et gjenkjennelig element som kan gjentas og utvikles.",
          "distractors": [
            "Alltid tekstens moral.",
            "Fortellerens navn.",
            "Et avsnitt uten verb."
          ],
          "explanation": "Motiv og tema er ikke det samme.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 11
        },
        {
          "id": "skrivekunst-3-4",
          "prompt": "Hva kjennetegner en virkningsfull avslutning?",
          "correct": "Den kan endre eller utdype leserens forståelse.",
          "distractors": [
            "Den må forklare alle symboler.",
            "Den må alltid overraske.",
            "Den skal gjenta ingressen."
          ],
          "explanation": "Avslutningen bør ha en funksjon i helheten.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 9
        },
        {
          "id": "skrivekunst-3-5",
          "prompt": "Hva bør revisjon undersøke først?",
          "correct": "Om komposisjon, perspektiv og innhold fungerer.",
          "distractors": [
            "Bare komma.",
            "Bare ordantall.",
            "Bare tittelens lengde."
          ],
          "explanation": "Strukturelle problemer bør vurderes før finpuss.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 12
        },
        {
          "id": "skrivekunst-3-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 9,
          "prompt": "En hovedperson vil levere et brev før toget går. Hvilket hinder utvikler konflikten mest direkte?",
          "correct": "Mottakeren er på vei bort, og telefonen er avslått.",
          "distractors": [
            "Hovedpersonen oppdager en ny farge på stasjonsveggen.",
            "Fortelleren beskriver stasjonens byggeår uten forbindelse til brevet.",
            "En fremmed forteller en historie uten betydning for valget."
          ],
          "explanation": "Hindringen påvirker målet og tvinger frem et valg."
        },
        {
          "id": "skrivekunst-3-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 10,
          "prompt": "To personer har en hemmelig samtale på et offentlig sted. Hvilken miljødetalj påvirker situasjonen?",
          "correct": "De må avbryte hver gang noen går forbi bordet.",
          "distractors": [
            "Bordet er produsert av en ukjent møbelfabrikk.",
            "Kafeen har en blå meny som ingen bruker.",
            "Veggene ble malt på en dato som ikke angår scenen."
          ],
          "explanation": "Forbipasserende påvirker samtalens mulighet og rytme."
        },
        {
          "id": "skrivekunst-3-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 11,
          "prompt": "Et ur dukker opp ved avreise, venting og gjenforening. Hvordan kan det utvikles som motiv?",
          "correct": "La uret få forskjellig betydning når karakterens forhold til tid endres.",
          "distractors": [
            "Forklar at uret alltid har nøyaktig én symbolsk mening.",
            "Bytt uret ut med et tilfeldig objekt hver gang.",
            "Plasser uret bare i tittelen uten forbindelse til handlingen."
          ],
          "explanation": "Gjentakelse med variasjon kan utvikle motivets funksjon."
        },
        {
          "id": "skrivekunst-3-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 9,
          "prompt": "En fortelling begynner med at en datter oppbevarer et uåpnet brev. Hvilken avslutning utvikler åpningssituasjonen?",
          "correct": "Hun åpner brevet og tar et valg som endrer forholdet til avsenderen.",
          "distractors": [
            "Fortelleren gjentar at brevet fremdeles er uåpnet uten ny betydning.",
            "Et nytt brev fra en ukjent person introduseres uten forbindelse.",
            "Fortelleren gir en generell definisjon av familier."
          ],
          "explanation": "Avslutningen fører den etablerte konflikten videre og endrer forståelsen."
        },
        {
          "id": "skrivekunst-3-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 12,
          "prompt": "Et utkast har uklart perspektiv og et avsnitt som gjentar tidligere informasjon. Hva er den mest hensiktsmessige første revisjonen?",
          "correct": "Avklar perspektiv og fjern gjentakelsen før språkvask.",
          "distractors": [
            "Bytt ut alle adjektiv før du vurderer komposisjonen.",
            "Rett tegnsetting uten å endre informasjonsrekkefølgen.",
            "Øk ordantallet for å forklare hvert avsnitt mer."
          ],
          "explanation": "Strukturelle og funksjonelle problemer bør løses før finpuss."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    }
  ],
  "retorikk": [
    {
      "id": "retorikk-1",
      "version": 2,
      "questions": [
        {
          "id": "retorikk-1-1",
          "prompt": "Hva er kairos?",
          "correct": "Det passende tidspunktet eller anledningen for en ytring.",
          "distractors": [
            "En type syllogisme.",
            "En persons yrkestittel.",
            "Antall argumenter."
          ],
          "explanation": "Kairos gjelder situasjon og tidspunkt.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 2
        },
        {
          "id": "retorikk-1-2",
          "prompt": "Hva er aptum?",
          "correct": "At uttrykket passer formål, situasjon og mottaker.",
          "distractors": [
            "At alle påstander er populære.",
            "At talen varer fem minutter.",
            "At argumentet har rim."
          ],
          "explanation": "Tilpasning skal ikke endre fakta.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 2
        },
        {
          "id": "retorikk-1-3",
          "prompt": "Hva gjelder ethos?",
          "correct": "Avsenderens fremståtte troverdighet.",
          "distractors": [
            "Bare følelsesappell.",
            "Antall kilder.",
            "Konklusjonens lengde."
          ],
          "explanation": "Ethos er troverdighet, ikke garanti for sannhet.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 3
        },
        {
          "id": "retorikk-1-4",
          "prompt": "Hva er et premiss?",
          "correct": "En opplysning eller antakelse som støtter en konklusjon.",
          "distractors": [
            "En konklusjon uten støtte.",
            "En pyntesetning.",
            "En motstanders navn."
          ],
          "explanation": "Premisser må vurderes selvstendig.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 4
        },
        {
          "id": "retorikk-1-5",
          "prompt": "Kan et overbevisende argument være feil?",
          "correct": "Ja, retorisk virkning og holdbarhet er ulike spørsmål.",
          "distractors": [
            "Nei, virkning beviser sannhet.",
            "Bare i muntlige taler.",
            "Bare hvis ingen lytter."
          ],
          "explanation": "Retorisk effektivitet er ikke sannhetsbevis.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 1
        },
        {
          "id": "retorikk-1-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 2,
          "prompt": "Kommunen skal avgjøre en plansak i morgen. En innbygger har nye relevante opplysninger i dag. Hvilket valg utnytter kairos?",
          "correct": "Send opplysningene før beslutningen, til riktig mottaker.",
          "distractors": [
            "Vent til neste års planprosess selv om fristen er i morgen.",
            "Send bare til en mottaker uten ansvar for saken.",
            "Endre fakta slik at saken passer tidspunktet."
          ],
          "explanation": "Kairos gjelder en relevant anledning, ikke tilpasning av fakta."
        },
        {
          "id": "retorikk-1-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 2,
          "prompt": "En forsker forklarer samme vedtak for fagfolk og skoleelever. Hva er en god tilpasning?",
          "correct": "Behold påstandene, men tilpass forklaring, begreper og eksempler.",
          "distractors": [
            "Fjern begrensninger for elevene, men ikke fagfolkene.",
            "Bruk de samme tekniske begrepene uansett forkunnskap.",
            "Endre konklusjonen etter hva gruppene ønsker å høre."
          ],
          "explanation": "Aptum handler om formens egnethet til mottaker og situasjon."
        },
        {
          "id": "retorikk-1-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 3,
          "prompt": "En lege omtaler et medisinsk spørsmål utenfor sitt eget fagfelt. Hvordan vurderes ethos redelig?",
          "correct": "Vurder relevant kompetanse og belegg, ikke tittelen alene.",
          "distractors": [
            "Anse tittelen som tilstrekkelig dokumentasjon.",
            "Avvis alt fordi personen ikke er spesialist på akkurat spørsmålet.",
            "Gi uttalelsen større vekt jo sikrere legen høres ut."
          ],
          "explanation": "Troverdighet og relevant kompetanse må holdes adskilt fra sannhetsbelegg."
        },
        {
          "id": "retorikk-1-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 4,
          "prompt": "«Sykkelparkeringen er full hver arbeidsdag. Derfor bør kapasiteten utredes.» Hva er premisset?",
          "correct": "Sykkelparkeringen er full hver arbeidsdag.",
          "distractors": [
            "Kapasiteten bør utredes.",
            "Utredningen bør konkludere med utbygging.",
            "Alle ansatte ønsker å sykle."
          ],
          "explanation": "Premisset er opplysningen som støtter forslaget."
        },
        {
          "id": "retorikk-1-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 1,
          "prompt": "En tale begeistrer publikum, men bruker uriktige tall. Hva følger av applausen?",
          "correct": "Talen kan ha retorisk virkning uten at tallene er holdbare.",
          "distractors": [
            "Publikums reaksjon gjør tallene mer sannsynlige.",
            "Tallene er akseptable fordi formålet er overbevisning.",
            "Talen har ingen retorisk virkning når tallene er feil."
          ],
          "explanation": "Virkning og sannhet er to forskjellige vurderinger."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    },
    {
      "id": "retorikk-2",
      "version": 2,
      "questions": [
        {
          "id": "retorikk-2-1",
          "prompt": "Hva undersøker Toulmins hjemmel?",
          "correct": "Forbindelsen mellom belegg og påstand.",
          "distractors": [
            "Tittelens lengde.",
            "Antall metaforer.",
            "Publikums alder."
          ],
          "explanation": "Hjemmelen gjør slutningen tydelig.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 5
        },
        {
          "id": "retorikk-2-2",
          "prompt": "Hva er induksjon?",
          "correct": "En slutning fra observasjoner til en mer generell påstand.",
          "distractors": [
            "En slutning som alltid er sikker.",
            "En ren definisjon.",
            "Et angrep på avsenderen."
          ],
          "explanation": "Induksjon krever vurdering av datagrunnlaget.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 6
        },
        {
          "id": "retorikk-2-3",
          "prompt": "Hva viser tidsrekkefølge alene?",
          "correct": "At én hendelse kom før en annen, ikke nødvendigvis årsak.",
          "distractors": [
            "At den første hendelsen forårsaket den andre.",
            "At begge hendelser er falske.",
            "At en tredje årsak er umulig."
          ],
          "explanation": "Årsak krever mer belegg.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 8
        },
        {
          "id": "retorikk-2-4",
          "prompt": "Hvordan håndteres det sterkeste motargumentet?",
          "correct": "Gjengi det redelig og vurder om det endrer konklusjonen.",
          "distractors": [
            "Velg et svakere argument i stedet.",
            "Tillegg motstanderen et motiv.",
            "Utelat relevante innvendinger."
          ],
          "explanation": "Redelig uenighet kan styrke vurderingen.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 10
        },
        {
          "id": "retorikk-2-5",
          "prompt": "Hva er en overgeneralisering?",
          "correct": "En konklusjon om en større gruppe enn dataene dekker.",
          "distractors": [
            "En nøyaktig avgrensning.",
            "Et dokumentert enkeltfunn.",
            "En tydelig definisjon."
          ],
          "explanation": "Utvalg og konklusjon må samsvare.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 7
        },
        {
          "id": "retorikk-2-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 5,
          "prompt": "«Det har vært tre strømbrudd denne måneden, derfor bør anlegget undersøkes.» Hvilken hjemmel knytter premisset til konklusjonen?",
          "correct": "Gjentatte avbrudd kan gi grunn til å undersøke driftsstabiliteten.",
          "distractors": [
            "Alle anlegg med strømbrudd må skiftes ut straks.",
            "Tre strømbrudd beviser at anlegget er feilkonstruert.",
            "Undersøkelsen vil nødvendigvis finne årsaken."
          ],
          "explanation": "Hjemmelen støtter den avgrensede konklusjonen om undersøkelse."
        },
        {
          "id": "retorikk-2-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 6,
          "prompt": "Fire tilfeldige bussavganger var forsinket. Hvilken induktiv slutning er mest redelig?",
          "correct": "Observasjonene gir grunn til å undersøke punktligheten i et større utvalg.",
          "distractors": [
            "Alle bussavganger er forsinket.",
            "Fire forsinkelser viser årsaken til problemet.",
            "Ingen andre avganger kan ha vært punktlige."
          ],
          "explanation": "Et lite utvalg kan begrunne videre undersøkelse, ikke en sikker totalpåstand."
        },
        {
          "id": "retorikk-2-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 8,
          "prompt": "Salget steg etter at en butikk byttet logo. Hva bør undersøkes før logoen gis æren?",
          "correct": "Samtidige prisendringer, sesong og kundetrafikk.",
          "distractors": [
            "Bare hvor mye den nye logoen kostet.",
            "Om logoen har et mer moderne uttrykk.",
            "Om butikksjefen likte logoen."
          ],
          "explanation": "Alternative forklaringer må vurderes før en årsakspåstand."
        },
        {
          "id": "retorikk-2-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 10,
          "prompt": "En taler vil utvide åpningstiden, mens motstanderne viser til bemanningskostnad. Hva er en redelig respons?",
          "correct": "Undersøk kostnaden og foreslå et avgrenset forsøk hvis den kan forsvares.",
          "distractors": [
            "Svar at motstanderne ikke bryr seg om brukerne.",
            "Bytt tema til hvor pent bygget er.",
            "Hevd at flere åpningstimer alltid betaler seg selv."
          ],
          "explanation": "En relevant innvending må kunne endre eller avgrense forslaget."
        },
        {
          "id": "retorikk-2-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 7,
          "prompt": "En frivillig spørreundersøkelse besvares av 60 av 600 medlemmer; 45 støtter tiltaket. Hvilken påstand er dekkende?",
          "correct": "Tre av fire respondenter støtter tiltaket.",
          "distractors": [
            "Tre av fire medlemmer støtter tiltaket.",
            "45 prosent av medlemmene støtter tiltaket.",
            "De fleste som ikke svarte, er mot tiltaket."
          ],
          "explanation": "Prosenten gjelder respondentene, ikke automatisk alle medlemmer."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    },
    {
      "id": "retorikk-3",
      "version": 2,
      "questions": [
        {
          "id": "retorikk-3-1",
          "prompt": "Hva handler inventio om?",
          "correct": "Å finne og utvikle relevant stoff og argumenter.",
          "distractors": [
            "Å velge skrifttype.",
            "Å avslutte en debatt.",
            "Å memorere datoer."
          ],
          "explanation": "Inventio gjelder stoffinnsamling og argumentvalg.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 11
        },
        {
          "id": "retorikk-3-2",
          "prompt": "Hva handler dispositio om?",
          "correct": "Å ordne stoffet i en hensiktsmessig struktur.",
          "distractors": [
            "Å endre belegget etter publikum.",
            "Å velge talerens klær.",
            "Å telle ord."
          ],
          "explanation": "Disposisjon gir argumentene rekkefølge.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 11
        },
        {
          "id": "retorikk-3-3",
          "prompt": "Hva er en god funksjon for retoriske figurer?",
          "correct": "Å tydeliggjøre eller forsterke relevant mening.",
          "distractors": [
            "Å skjule manglende belegg.",
            "Å erstatte premissene.",
            "Å forlenge enhver setning."
          ],
          "explanation": "Stil skal støtte innholdet.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 12
        },
        {
          "id": "retorikk-3-4",
          "prompt": "Hvordan bør en taler møte et relevant spørsmål?",
          "correct": "Svare på spørsmålet og avklare det som er usikkert.",
          "distractors": [
            "Gjenta et slagord uansett.",
            "Angripe spørsmålsstilleren.",
            "Oppgi en oppdiktet kilde."
          ],
          "explanation": "Responsen skal være saklig og relevant.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 13
        },
        {
          "id": "retorikk-3-5",
          "prompt": "Hva er en redelig publikumstilpasning?",
          "correct": "Velge relevant språk og eksempler uten å endre fakta.",
          "distractors": [
            "Skifte fakta etter målgruppen.",
            "Skjule vesentlige motbevis.",
            "Utelate alle begrensninger."
          ],
          "explanation": "Form kan variere, fakta skal ikke fordreies.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 14
        },
        {
          "id": "retorikk-3-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 11,
          "prompt": "Du skal argumentere for et nytt busstilbud. Hvilket arbeid hører først og fremst til inventio?",
          "correct": "Samle relevant dokumentasjon om reisebehov, kostnad og alternativer.",
          "distractors": [
            "Flytt konklusjonen til slutten av manuskriptet.",
            "Øv på pustepauser under fremføringen.",
            "Velg skrifttype til presentasjonen."
          ],
          "explanation": "Inventio er utvikling av stoff og argumenter."
        },
        {
          "id": "retorikk-3-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 11,
          "prompt": "En tale har gode argumenter, men springer mellom kostnad, behov og løsning. Hvilket grep gjelder dispositio?",
          "correct": "Ordne stoffet fra problem til alternativer og begrunnet forslag.",
          "distractors": [
            "Finn et nytt statistisk materiale uten å endre rekkefølgen.",
            "Legg inn flere metaforer i alle avsnitt.",
            "Øv talen med større stemmevolum."
          ],
          "explanation": "Dispositio organiserer argumentenes rekkefølge."
        },
        {
          "id": "retorikk-3-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 12,
          "prompt": "En taler sier «Ikke flere planer, men flere avganger». Hva bør avgjøre om formuleringen beholdes?",
          "correct": "Om kontrasten uttrykker en reell og relevant forskjell.",
          "distractors": [
            "Om setningen er mer minneverdig enn belegget.",
            "Om den kan erstatte dokumentasjonen om rutetilbudet.",
            "Om den gjør alle motargumenter overflødige."
          ],
          "explanation": "En retorisk figur er god når den understøtter en holdbar tanke."
        },
        {
          "id": "retorikk-3-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 13,
          "prompt": "Under en debatt blir du spurt om en kostnad du ikke har beregnet. Hva er beste respons?",
          "correct": "Forklar hva du vet, og si hvilken beregning som mangler.",
          "distractors": [
            "Oppgi et anslag uten å merke det som usikkert.",
            "Gjenta fordelen ved forslaget uten å svare på kostnaden.",
            "Si at spørsmålet er irrelevant fordi du støtter tiltaket."
          ],
          "explanation": "En presis respons skiller kjent informasjon fra uavklart kunnskap."
        },
        {
          "id": "retorikk-3-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 14,
          "prompt": "To målgrupper har ulike økonomiske interesser. Hvordan kan samme argument tilpasses redelig?",
          "correct": "Velg relevante konsekvenser for hver, men oppgi vesentlige motbevis og samme fakta.",
          "distractors": [
            "Bruk ulike kostnadstall til de to gruppene.",
            "Fortell hver gruppe at bare den vil bære kostnaden.",
            "Utelat ulempene når de kan svekke oppslutningen."
          ],
          "explanation": "Tilpasning gjelder fremstilling, ikke fordreining."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    }
  ],
  "journalistikk": [
    {
      "id": "journalistikk-1",
      "version": 2,
      "questions": [
        {
          "id": "journalistikk-1-1",
          "prompt": "Hva er en pressemelding primærkilde til?",
          "correct": "Avsenderens uttalelse eller kunngjøring.",
          "distractors": [
            "Alle påståtte virkninger.",
            "Allmennhetens mening.",
            "En uavhengig konsekvensanalyse."
          ],
          "explanation": "Kildens rolle må avgrenses.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 3
        },
        {
          "id": "journalistikk-1-2",
          "prompt": "Hva bør en nyhetsingress gi først?",
          "correct": "Hovedopplysningen og vesentlig konsekvens.",
          "distractors": [
            "Redaksjonens private følelser.",
            "Hele kildeloggen.",
            "En generell historisk refleksjon."
          ],
          "explanation": "Nyheten bør komme tidlig.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 5
        },
        {
          "id": "journalistikk-1-3",
          "prompt": "Hva skiller hendelsesdato fra publiseringsdato?",
          "correct": "Når noe skjedde, og når saken ble offentliggjort.",
          "distractors": [
            "De er alltid samme dag.",
            "Publiseringsdato er alltid før hendelsen.",
            "Ingen forskjell."
          ],
          "explanation": "Tidsstatus må være presis.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 2
        },
        {
          "id": "journalistikk-1-4",
          "prompt": "Hva gjør en god vinkel?",
          "correct": "Avgrenser saken uten å forhåndsbestemme resultatet.",
          "distractors": [
            "Fjerner motstridende fakta.",
            "Bestemmer skyld før research.",
            "Garanterer mange klikk."
          ],
          "explanation": "Vinkelen må tåle undersøkelsen.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 2
        },
        {
          "id": "journalistikk-1-5",
          "prompt": "Hva bør en tittel gjøre?",
          "correct": "Gjengi hovedopplysningen uten å overdrive.",
          "distractors": [
            "Love virkninger uten belegg.",
            "Legge til en ubekreftet påstand.",
            "Gjenta alle avsnitt."
          ],
          "explanation": "Tittel og dekning må samsvare.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 6
        },
        {
          "id": "journalistikk-1-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 3,
          "prompt": "En bedrift opplyser i en pressemelding at den vil skape 100 jobber. Hva dokumenterer meldingen direkte?",
          "correct": "Bedriftens plan eller forventning om 100 jobber.",
          "distractors": [
            "At 100 personer allerede er ansatt.",
            "At samfunnets netto sysselsetting øker med 100.",
            "At uavhengige eksperter støtter prosjektet."
          ],
          "explanation": "En partskilde dokumenterer hva parten opplyser, ikke automatisk virkningen."
        },
        {
          "id": "journalistikk-1-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 5,
          "prompt": "Et bibliotek stenger i to uker på grunn av reparasjon. Hvilken ingress prioriterer leserens behov?",
          "correct": "Biblioteket holder stengt fra 3. til 17. juni på grunn av reparasjon av taket.",
          "distractors": [
            "Biblioteker har gjennom historien vært viktige møtesteder.",
            "Reparasjoner kan være krevende for både håndverkere og lesere.",
            "Et gammelt bygg kan ha mange vedlikeholdsbehov."
          ],
          "explanation": "Hendelse, tidsrom og årsak gir leseren det vesentlige i den fiktive saken."
        },
        {
          "id": "journalistikk-1-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 2,
          "prompt": "En beslutning tas mandag 3. juni og omtales fredag 7. juni. Hvordan dateres nyheten?",
          "correct": "Oppgi 3. juni som vedtaksdato og 7. juni som publiseringsdato.",
          "distractors": [
            "Oppgi 7. juni som vedtaksdato fordi saken er ny.",
            "Bruk bare ordet «i dag» uten dato.",
            "Dater publiseringen 3. juni selv om den skjer 7. juni."
          ],
          "explanation": "Hendelse og publisering er ulike tidsopplysninger."
        },
        {
          "id": "journalistikk-1-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 2,
          "prompt": "Et prosjekt har fått støtte, men byggestart er ikke vedtatt. Hvilken vinkel er mest presis?",
          "correct": "Prosjektet har fått finansiering; tidspunktet for byggestart er uavklart.",
          "distractors": [
            "Byggingen starter nå etter at støtten er gitt.",
            "Prosjektet er ferdig finansiert og sikret gjennomføring.",
            "Byggestarten utsettes fordi støtten er for liten."
          ],
          "explanation": "Vinkelen følger dokumentert status og introduserer ikke ubegrunnede årsaker."
        },
        {
          "id": "journalistikk-1-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 6,
          "prompt": "Et forslag om høyere avgift er sendt på høring. Hvilken tittel dekker saken?",
          "correct": "Forslag om høyere avgift sendt på høring",
          "distractors": [
            "Avgiften øker etter nytt vedtak",
            "Innbyggerne må betale mer fra neste måned",
            "Regjeringen har avsluttet avgiftsdebatten"
          ],
          "explanation": "Høring er ikke det samme som vedtak eller ikrafttredelse."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    },
    {
      "id": "journalistikk-2",
      "version": 2,
      "questions": [
        {
          "id": "journalistikk-2-1",
          "prompt": "Hva må avklares i et intervju?",
          "correct": "Premisser og hvordan opplysningene skal brukes.",
          "distractors": [
            "At alle svar støtter vinkelen.",
            "At sitater kan oppdiktes.",
            "At kilden aldri korrigerer fakta."
          ],
          "explanation": "Klare premisser støtter redelig kildearbeid.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 7
        },
        {
          "id": "journalistikk-2-2",
          "prompt": "Hva skiller reportasjeobservasjon fra rekonstruksjon?",
          "correct": "Egen observasjon er sett av journalisten; rekonstruksjon må dokumenteres og merkes.",
          "distractors": [
            "Begge kan alltid oppdiktes.",
            "Rekonstruksjon er alltid førstehåndskunnskap.",
            "Forskjellen gjelder bare bilder."
          ],
          "explanation": "Leseren må kunne skille dokumentasjonsformene.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 8
        },
        {
          "id": "journalistikk-2-3",
          "prompt": "Et tall går fra 80 til 100. Hva er økningen?",
          "correct": "25 prosent.",
          "distractors": [
            "20 prosent.",
            "80 prosent.",
            "100 prosent."
          ],
          "explanation": "20 delt på 80 er 25 prosent.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 12
        },
        {
          "id": "journalistikk-2-4",
          "prompt": "Hva er en god forklaring av et komplisert vedtak?",
          "correct": "Skille vedtak, forslag, virkeområde og konsekvenser.",
          "distractors": [
            "Behandle alle forslag som vedtatt.",
            "Bare gjengi slagordet.",
            "Fjerne alle datoer."
          ],
          "explanation": "Status og omfang gir forståelse.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 10
        },
        {
          "id": "journalistikk-2-5",
          "prompt": "Hva gjør undersøkende journalistikk etterprøvbar?",
          "correct": "Dokumenterte påstander og kontrollerte kildeforbindelser.",
          "distractors": [
            "En sterk overskrift alene.",
            "Anonyme rykter alene.",
            "Ingen revisjonslogg."
          ],
          "explanation": "Undersøkelsen må kunne kontrolleres.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 11
        },
        {
          "id": "journalistikk-2-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 7,
          "prompt": "En kilde ønsker å gi bakgrunnsopplysninger, men er usikker på om navnet vil brukes. Hva gjør journalisten før intervjuet?",
          "correct": "Avklar premissene for navngivning og bruk av opplysningene.",
          "distractors": [
            "Lov anonymitet først og avklar premissene etter publisering.",
            "Bruk navnet med mindre kilden protesterer offentlig.",
            "Anta at bakgrunnsopplysninger alltid er sitatbare."
          ],
          "explanation": "Tydelige premisser må avklares før opplysningene brukes."
        },
        {
          "id": "journalistikk-2-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 8,
          "prompt": "Journalisten har ikke vært på en brannscene, men har video fra en nabo. Hvilken åpning er redelig?",
          "correct": "På naboens video ses røyk stige fra taket.",
          "distractors": [
            "Jeg sto i gaten og så røyken stige.",
            "Røyken luktet sterkt av brent plast.",
            "Naboen var livredd da brannen oppsto."
          ],
          "explanation": "Attribuert bildeobservasjon er noe annet enn egen tilstedeværelse eller sansning."
        },
        {
          "id": "journalistikk-2-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 12,
          "prompt": "Antall registrerte besøk stiger fra 120 til 150. Hvordan uttrykkes økningen?",
          "correct": "30 flere besøk, tilsvarende 25 prosent.",
          "distractors": [
            "30 flere besøk, tilsvarende 30 prosent.",
            "150 flere besøk, tilsvarende 25 prosent.",
            "25 flere besøk, tilsvarende 20 prosent."
          ],
          "explanation": "Endringen 30 deles på opprinnelig verdi 120."
        },
        {
          "id": "journalistikk-2-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 10,
          "prompt": "En ny lov er vedtatt, men forskriftene er ikke ferdige. Hva bør forklaringen skille?",
          "correct": "Lovvedtaket, ikrafttredelsen og detaljene som ennå ikke er fastsatt.",
          "distractors": [
            "Vedtaket og alle antatte praktiske konsekvenser som sikre fakta.",
            "Bare den politiske begrunnelsen for loven.",
            "Bare datoen for det første forslaget."
          ],
          "explanation": "Leseren trenger status og virkeområde, ikke antatte detaljregler."
        },
        {
          "id": "journalistikk-2-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 11,
          "prompt": "En artikkel bygger på tre aviser som alle gjengir samme pressemelding. Hvordan styrkes etterprøvbarheten?",
          "correct": "Finn originaldokumentet og søk uavhengig bekreftelse av sentrale påstander.",
          "distractors": [
            "Tell de tre avisene som tre uavhengige bekreftelser.",
            "Velg den mest dramatiske overskriften som hovedkilde.",
            "Erstatt kildene med en generell formulering om eksperter."
          ],
          "explanation": "Flere gjengivelser av samme utsagn er ikke uavhengige kilder."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    },
    {
      "id": "journalistikk-3",
      "version": 2,
      "questions": [
        {
          "id": "journalistikk-3-1",
          "prompt": "Hva skiller kommentar fra nyhet?",
          "correct": "Kommentaren uttrykker en vurdering; faktapåstander må fortsatt holde.",
          "distractors": [
            "Kommentaren trenger aldri fakta.",
            "Nyheter kan ikke ha kilder.",
            "Kommentar må være anonym."
          ],
          "explanation": "Sjanger gir ulike formål, ikke fritak fra redelighet.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 14
        },
        {
          "id": "journalistikk-3-2",
          "prompt": "Hva kjennetegner et essay?",
          "correct": "En prøvende tanke som utvikles gjennom eksempler og refleksjon.",
          "distractors": [
            "En påstand som aldri utfordres.",
            "En liste uten sammenheng.",
            "En udokumentert nyhetsreportasje."
          ],
          "explanation": "Essayet kan undersøke fremfor å konkludere entydig.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 13
        },
        {
          "id": "journalistikk-3-3",
          "prompt": "Når er samtidig imøtegåelse særlig relevant?",
          "correct": "Ved sterke beskyldninger av faktisk art.",
          "distractors": [
            "Bare ved ros.",
            "Bare ved sport.",
            "Aldri før publisering."
          ],
          "explanation": "Berørte må få reell anledning til å svare etter presseetiske regler.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 15
        },
        {
          "id": "journalistikk-3-4",
          "prompt": "Hva bør en rettelse gjøre?",
          "correct": "Tydeliggjøre hva som var feil og gi korrekt opplysning.",
          "distractors": [
            "Skjule en vesentlig endring.",
            "Fjerne all historikk automatisk.",
            "Legge til spekulasjon."
          ],
          "explanation": "Redaksjonell integritet krever synlige rettelser når relevant.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 16
        },
        {
          "id": "journalistikk-3-5",
          "prompt": "Hva må illustrasjoner merkes som?",
          "correct": "Illustrasjon eller rekonstruksjon når de ikke dokumenterer hendelsen.",
          "distractors": [
            "Fotografi uansett opphav.",
            "Øyenvitneskildring.",
            "Primærkilde til en hendelse."
          ],
          "explanation": "Visuell fremstilling må ikke villede.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 15
        },
        {
          "id": "journalistikk-3-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 14,
          "prompt": "En artikkel anbefaler at kommunen endrer et vedtak. Hvordan bør den presenteres?",
          "correct": "Merk den som kommentar og dokumenter faktapåstandene.",
          "distractors": [
            "Merk den som nyhet for å gi anbefalingen større autoritet.",
            "Utelat kildene fordi anbefalingen er en mening.",
            "Presenter anbefalingen som et vedtak som allerede er gjort."
          ],
          "explanation": "Normative vurderinger og faktiske opplysninger må skilles."
        },
        {
          "id": "journalistikk-3-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 13,
          "prompt": "Et essay om digital læring bruker én studie. Hvilken videreutvikling passer sjangeren og belegget?",
          "correct": "Undersøk hva studien viser og utfordre egen tanke med andre mulige erfaringer.",
          "distractors": [
            "La én studie bevise varig svekkelse hos alle lesere.",
            "Erstatt studiens begrensninger med en litterær metafor.",
            "Konkluder før eksemplene undersøkes."
          ],
          "explanation": "Et essay kan prøve en tanke uten å gjøre et begrenset funn universelt."
        },
        {
          "id": "journalistikk-3-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 15,
          "prompt": "En næringsdrivende beskyldes for en konkret alvorlig handling. Hva må redaksjonen særlig avklare før publisering?",
          "correct": "Dokumentasjonen og en reell mulighet for vedkommende til samtidig imøtegåelse.",
          "distractors": [
            "Om en generell invitasjon til leserkommentarer kan erstatte kontakt.",
            "Om beskyldningen kan settes i spørsmålsform for å slippe kontroll.",
            "Om saken kan publiseres først og svaret innhentes senere som standard."
          ],
          "explanation": "Sterke faktiske beskyldninger krever særskilt kildearbeid og presseetisk vurdering."
        },
        {
          "id": "journalistikk-3-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 16,
          "prompt": "En publisert sak oppgir feil dato for en viktig beslutning. Hva er redelig fremgangsmåte?",
          "correct": "Rett datoen og gjør den vesentlige rettelsen tydelig for leseren.",
          "distractors": [
            "Endre datoen og lat som den alltid har vært riktig.",
            "Slett også korrekte opplysninger for å unngå omtale av feilen.",
            "Behold datoen fordi saken er publisert."
          ],
          "explanation": "Åpen korrigering gjør feilen og den riktige opplysningen forståelig."
        },
        {
          "id": "journalistikk-3-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 15,
          "prompt": "En redaksjon lager et KI-assistert bilde av en rekonstruert hendelse. Hvordan bør det merkes?",
          "correct": "Som illustrasjon eller rekonstruksjon, slik at det ikke fremstår som fotografisk dokumentasjon.",
          "distractors": [
            "Som pressefoto fordi motivet ser realistisk ut.",
            "Som arkivfoto uten å undersøke opphav.",
            "Uten merking dersom bildet stemmer med redaksjonens antakelse."
          ],
          "explanation": "Visuell realisme er ikke dokumentarisk belegg."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    }
  ],
  "historieskriving": [
    {
      "id": "historieskriving-1",
      "version": 2,
      "questions": [
        {
          "id": "historieskriving-1-1",
          "prompt": "Hva er historiografi?",
          "correct": "Studiet av hvordan historie er skrevet og fortolket.",
          "distractors": [
            "Bare oppramsing av årstall.",
            "En bestemt arkitekturstil.",
            "Et steds koordinater."
          ],
          "explanation": "Historiografi undersøker historiefagets fremstillinger.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 1
        },
        {
          "id": "historieskriving-1-2",
          "prompt": "Hva kan et historisk fasadefoto normalt dokumentere direkte?",
          "correct": "Bygningens synlige utseende på opptakstidspunktet.",
          "distractors": [
            "Byggherrens indre motiv.",
            "Alle byggekostnader.",
            "Alle tidligere ombygginger."
          ],
          "explanation": "Kildens belegg må avgrenses til det den viser.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 2
        },
        {
          "id": "historieskriving-1-3",
          "prompt": "Skolen grunnlagt 1842, bygget åpnet 1891. Hva følger?",
          "correct": "Institusjonen er eldre enn den nåværende hovedbygningen.",
          "distractors": [
            "Hovedbygningen er fra 1842.",
            "Skolen ble grunnlagt i 1891.",
            "Begge datoer gjelder samme hendelse."
          ],
          "explanation": "Institusjon og bygning har ulik kronologi.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 4
        },
        {
          "id": "historieskriving-1-4",
          "prompt": "To hendelser følger etter hverandre. Hva krever en årsakspåstand?",
          "correct": "Dokumentasjon eller begrunnet mekanisme utover tidsrekkefølgen.",
          "distractors": [
            "Bare to dateringer.",
            "En dramatisk ingress.",
            "Et kjent navn."
          ],
          "explanation": "Kronologi alene beviser ikke årsak.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 5
        },
        {
          "id": "historieskriving-1-5",
          "prompt": "Hva er kontinuitet?",
          "correct": "Forhold som vedvarer gjennom en periode.",
          "distractors": [
            "Alle endringer.",
            "En eksakt datering.",
            "Et ubekreftet rykte."
          ],
          "explanation": "Kontinuitet må undersøkes sammen med endring.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 6
        },
        {
          "id": "historieskriving-1-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 1,
          "prompt": "To historikere forklarer samme skolereform forskjellig. Hvilken undersøkelse er historiografisk?",
          "correct": "Sammenlign deres kildevalg, spørsmål og forklaringer.",
          "distractors": [
            "Registrer bare reformens dato.",
            "Mål størrelsen på skolebygningen.",
            "Finn den mest populære av de to historikerne."
          ],
          "explanation": "Historiografi undersøker hvordan historiske fremstillinger blir til."
        },
        {
          "id": "historieskriving-1-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 2,
          "prompt": "Et fotografi fra 1920 viser at et hus hadde to etasjer. Hvilken påstand kan bildet alene støtte?",
          "correct": "Huset fremstår med to etasjer på fotografiet fra 1920.",
          "distractors": [
            "Huset ble oppført i 1920.",
            "Eieren ønsket å vise sin velstand.",
            "Huset har aldri senere blitt ombygd."
          ],
          "explanation": "Bildet dokumenterer synlige forhold på opptakstidspunktet."
        },
        {
          "id": "historieskriving-1-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 4,
          "prompt": "En forening ble stiftet i 1870, flyttet inn i et hus fra 1820 i 1902. Hvilken formulering er presis?",
          "correct": "Foreningen ble stiftet i 1870 og tok huset fra 1820 i bruk i 1902.",
          "distractors": [
            "Foreningens hovedsete ble oppført i 1870.",
            "Foreningen ble grunnlagt i huset i 1820.",
            "Huset ble reist til foreningen i 1902."
          ],
          "explanation": "Stiftelse, byggeår og innflytting er forskjellige hendelser."
        },
        {
          "id": "historieskriving-1-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 5,
          "prompt": "Et verksted stengte to år etter åpningen av en ny vei. Regnskap og eierens begrunnelse mangler. Hva kan du skrive?",
          "correct": "Verkstedet stengte to år etter at veien åpnet.",
          "distractors": [
            "Veien gjorde verkstedet ulønnsomt.",
            "Eieren ønsket ikke å konkurrere med veien.",
            "Veien var sannsynligvis den eneste årsaken."
          ],
          "explanation": "Tidsrekkefølgen er kjent, men årsaksforklaringen mangler belegg."
        },
        {
          "id": "historieskriving-1-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 6,
          "prompt": "Et rådhus ble ombygd i 1900, men beholdt kommunal funksjon. Hva er kontinuiteten?",
          "correct": "Bygningens bruk som kommunal institusjon.",
          "distractors": [
            "Alle opprinnelige bygningsdetaljer.",
            "Ombyggingen i seg selv.",
            "Den tidligere rominndelingen uavhengig av kildene."
          ],
          "explanation": "Funksjonen vedvarte selv om bygningen endret seg."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    },
    {
      "id": "historieskriving-2",
      "version": 2,
      "questions": [
        {
          "id": "historieskriving-2-1",
          "prompt": "Hva kjennetegner mikrohistorie?",
          "correct": "En avgrenset undersøkelse som kan belyse større historiske sammenhenger.",
          "distractors": [
            "Bare korte setninger.",
            "Historie uten kilder.",
            "Historie om små bygninger alene."
          ],
          "explanation": "Skalanivået er et analytisk valg.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 7
        },
        {
          "id": "historieskriving-2-2",
          "prompt": "Hva må en historisk biografi unngå?",
          "correct": "Å tillegge personen udokumenterte tanker eller motiver.",
          "distractors": [
            "Å nevne dokumenterte handlinger.",
            "Å bruke datoer.",
            "Å beskrive kontekst."
          ],
          "explanation": "Dokumentarisk fortelling skal ikke oppfinne indre liv.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 9
        },
        {
          "id": "historieskriving-2-3",
          "prompt": "Hva skiller restaurert utseende fra opprinnelig tilstand?",
          "correct": "Restaureringen kan ha endret eller gjenskapt bygningsdeler.",
          "distractors": [
            "De er alltid identiske.",
            "Restaurering fjerner alltid all historie.",
            "Fotografier er aldri relevante."
          ],
          "explanation": "Dater synlige deler og senere inngrep separat.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 11
        },
        {
          "id": "historieskriving-2-4",
          "prompt": "Hvordan bør lokalhistorie avgrenses?",
          "correct": "Gjennom sted, tidsrom og et konkret historisk spørsmål.",
          "distractors": [
            "Ved å inkludere alt som noen gang har skjedd.",
            "Bare gjennom nåtidige meninger.",
            "Ved å fjerne alle lokale navn."
          ],
          "explanation": "Avgrensningen gir fokus uten å fordreie.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 10
        },
        {
          "id": "historieskriving-2-5",
          "prompt": "Hva er en redelig museumsrekonstruksjon?",
          "correct": "En dokumentert og tydelig merket fremstilling av en tidligere tilstand.",
          "distractors": [
            "En urørt original uansett materiale.",
            "En oppdiktet kilde.",
            "En garanti om eksakt historisk utseende."
          ],
          "explanation": "Rekonstruksjon og original må skilles.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 12
        },
        {
          "id": "historieskriving-2-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 7,
          "prompt": "En historiker undersøker én families regnskaper for å belyse arbeidsdeling. Hva må vedkommende unngå?",
          "correct": "Å gjøre familiens erfaring representativ for alle uten ytterligere belegg.",
          "distractors": [
            "Å sammenholde regnskapene med andre kilder.",
            "Å avgrense tidsrommet for undersøkelsen.",
            "Å diskutere hva kildene faktisk kan vise."
          ],
          "explanation": "Mikrohistorie kan belyse større spørsmål uten at enkelttilfellet automatisk er representativt."
        },
        {
          "id": "historieskriving-2-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 9,
          "prompt": "En dagbok viser at en person reiste fra byen i 1895, men nevner ikke motivet. Hvordan skriver du det?",
          "correct": "Personen reiste fra byen i 1895, slik dagboken dokumenterer.",
          "distractors": [
            "Personen flyktet fordi hun skammet seg.",
            "Hun forlot byen for å starte et friere liv.",
            "Hun må ha visst at hun aldri kom tilbake."
          ],
          "explanation": "En dokumentert handling gir ikke alene tilgang til et indre motiv."
        },
        {
          "id": "historieskriving-2-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 11,
          "prompt": "En middelalderkirke fikk bare steinvegger ved restaurering på 1950-tallet. Hva bør stå i artikkelen?",
          "correct": "De synlige steinveggene fikk dagens utforming ved restaureringen.",
          "distractors": [
            "Kirkens bare steinvegger viser nøyaktig hvordan den så ut i middelalderen.",
            "Kirken ble opprinnelig bygget på 1950-tallet.",
            "Alle veggene er nye fordi de ble restaurert."
          ],
          "explanation": "Dagens fremtoning må skilles fra bygningens opprinnelige alder."
        },
        {
          "id": "historieskriving-2-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 10,
          "prompt": "Du skriver om en bygate. Hvilken avgrensning gir grunnlag for en håndterbar historisk artikkel?",
          "correct": "Hvordan gaten ble anlagt og endret gjennom en bestemt periode.",
          "distractors": [
            "Alt som har skjedd i hele byen fra middelalderen til i dag.",
            "Alle innbyggernes private liv langs gaten.",
            "En vurdering av om gaten er vakker uten historiske kilder."
          ],
          "explanation": "Et konkret historisk spørsmål gir komposisjon og retning."
        },
        {
          "id": "historieskriving-2-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 12,
          "prompt": "Et museum rekonstruerer en tidligere sal ut fra en tegning og arkeologiske funn. Hvordan beskrives den?",
          "correct": "Som en rekonstruksjon basert på de angitte kildene.",
          "distractors": [
            "Som en fullt bevart originalsal.",
            "Som et fotografi av den historiske salen.",
            "Som en sikker kopi av alle tidligere detaljer."
          ],
          "explanation": "Rekonstruksjonens grunnlag og status må fremgå."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    },
    {
      "id": "historieskriving-3",
      "version": 2,
      "questions": [
        {
          "id": "historieskriving-3-1",
          "prompt": "Hva skiller litterær sakprosa fra skjønnlitteratur i dokumentasjon?",
          "correct": "Faktapåstander og rekonstruerte scener må ha belegg.",
          "distractors": [
            "Sakprosa kan oppfinne hendelser fritt.",
            "Sakprosa kan ikke ha rytme.",
            "Skjønnlitteratur må ha kilderegister."
          ],
          "explanation": "Fortellerteknikk opphever ikke dokumentasjonskravet.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 13
        },
        {
          "id": "historieskriving-3-2",
          "prompt": "Hva bør gjøres ved motstridende kilder?",
          "correct": "Undersøke avviket og avgrense påstanden til det som kan belegges.",
          "distractors": [
            "Velge den mest dramatiske datoen.",
            "Ta gjennomsnittet av årstallene.",
            "Dikta opp en forklaring."
          ],
          "explanation": "Kildekonflikt løses ikke ved gjetning.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 14
        },
        {
          "id": "historieskriving-3-3",
          "prompt": "Hva er et godt historisk avsnitt?",
          "correct": "Navngitte aktører, handlinger og relevant kontekst.",
          "distractors": [
            "Bare generelle ord om utvikling.",
            "En liste over researchmetoder.",
            "En politisk konklusjon uten belegg."
          ],
          "explanation": "Konkret prosa gir historisk innhold.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 15
        },
        {
          "id": "historieskriving-3-4",
          "prompt": "Hvor plasseres en intern kontroll av et JSON-felt?",
          "correct": "I redaksjonell dokumentasjon, ikke leserprosa.",
          "distractors": [
            "I ingressen.",
            "I historiske sitater.",
            "I artikkelens avslutning."
          ],
          "explanation": "Teknisk produksjonsmetode er ikke stedshistorie.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 16
        },
        {
          "id": "historieskriving-3-5",
          "prompt": "Hva må kontrolleres når en stedstekst revideres?",
          "correct": "At historiske fakta, kildegrunnlag og tilknyttede quizopplysninger samsvarer.",
          "distractors": [
            "Bare ordantall.",
            "Bare kartets farge.",
            "Bare den nye tittelen."
          ],
          "explanation": "Revisjon må bevare faglig sammenheng.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 16
        },
        {
          "id": "historieskriving-3-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 13,
          "prompt": "En historisk artikkel ønsker å åpne med en samtale som ikke finnes i kildene. Hva er et redelig valg?",
          "correct": "Åpne med en dokumentert hendelse uten å dikte replikkene.",
          "distractors": [
            "Skriv sannsynlige replikker i anførselstegn.",
            "Gi replikkene en fotnote som bare peker til byggeåret.",
            "Presenter en fiktiv samtale som et referat."
          ],
          "explanation": "Fortellerteknikk må ikke skape falsk dokumentasjon."
        },
        {
          "id": "historieskriving-3-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 14,
          "prompt": "To kilder angir 1777 og 1778 for oppføringen av en bygning. Hva gjør du før avviket er avklart?",
          "correct": "Registrer avviket og bruk en presis bredere datering der den er tilstrekkelig.",
          "distractors": [
            "Velg 1777 fordi den første kilden var lettest å finne.",
            "Påstå at byggingen startet i 1777 og ble ferdig i 1778 uten belegg.",
            "Skriv 1777,5 som kompromiss."
          ],
          "explanation": "En mulig forklaring på avviket er ikke en dokumentert løsning."
        },
        {
          "id": "historieskriving-3-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 15,
          "prompt": "Hvilken ingress har høyest informasjonsverdi hvis kildene dokumenterer åpning i 1851 og ny fløy i 1934?",
          "correct": "Institusjonen åpnet i 1851 og fikk en ny verkstedfløy i 1934.",
          "distractors": [
            "Institusjonen har vært viktig på mange måter gjennom historien.",
            "Her finnes spor etter utvikling og endring.",
            "Institusjonen viser hvor komplekst samfunnet alltid har vært."
          ],
          "explanation": "Konkrete daterte hendelser tilfører leseren kunnskap."
        },
        {
          "id": "historieskriving-3-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 16,
          "prompt": "Ved redigering av en stedstekst oppdages et avvik i metadata. Hvor skal den tekniske kontrolloppgaven dokumenteres?",
          "correct": "I en separat redaksjonell logg knyttet til stedets ID.",
          "distractors": [
            "I den historiske ingressen.",
            "I en konstruert historisk kildehenvisning.",
            "I artikkelens fortellende avslutning."
          ],
          "explanation": "Kontrolloppgaven er produksjonsdokumentasjon, ikke historisk leserprosa."
        },
        {
          "id": "historieskriving-3-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 16,
          "prompt": "Et byggeår fjernes fra artikkelen fordi kildene spriker. Hva må skje med et quizspørsmål om året?",
          "correct": "Kontroller eller revider spørsmålet slik at fasiten har sikkert belegg.",
          "distractors": [
            "Behold den gamle fasiten fordi quizen er en separat funksjon.",
            "Velg den datoen flest brukere svarte tidligere.",
            "Erstatt fasiten med et nytt ubekreftet årstall."
          ],
          "explanation": "Artikkel og quiz må bygge på samme faglig holdbare dokumentasjon."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    }
  ],
  "avistegning": [
    {
      "id": "avistegning-1",
      "version": 2,
      "questions": [
        {
          "id": "avistegning-1-1",
          "prompt": "Hva skiller visuell kommentar fra dokumentasjon?",
          "correct": "Kommentaren uttrykker en idé eller vurdering; dokumentasjon viser en faktisk situasjon.",
          "distractors": [
            "Alle tegninger er fotografier.",
            "Kommentarer trenger aldri merking.",
            "Dokumentasjon er alltid satire."
          ],
          "explanation": "Status og sjanger må være tydelige.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 1
        },
        {
          "id": "avistegning-1-2",
          "prompt": "Hva er en visuell metafor?",
          "correct": "En billedlig sammenstilling som uttrykker en relevant likhet.",
          "distractors": [
            "En vilkårlig etikett.",
            "En fotografisk gjengivelse alene.",
            "En dato i en ramme."
          ],
          "explanation": "Metafor lar bildet bære et poeng.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 2
        },
        {
          "id": "avistegning-1-3",
          "prompt": "Hva bør en visuell tese formulere?",
          "correct": "Det motivet skal uttrykke eller undersøke.",
          "distractors": [
            "Antall streker.",
            "Bare materialets pris.",
            "Alle mulige tolkninger."
          ],
          "explanation": "Tesen styrer billedvalgene.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 3
        },
        {
          "id": "avistegning-1-4",
          "prompt": "Hvorfor undersøke historisk kontekst for en avistegning?",
          "correct": "Motiver og symboler kan bety noe annet i sin samtid.",
          "distractors": [
            "Alle symboler har evig samme betydning.",
            "Kontekst ødelegger komikk.",
            "Tegningen trenger ingen avsender."
          ],
          "explanation": "Kontekst gjør fortolkningen mer presis.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 5
        },
        {
          "id": "avistegning-1-5",
          "prompt": "Hva gjør en visuell kontrast forståelig?",
          "correct": "At motsetningen fremgår av synlige elementer.",
          "distractors": [
            "At motivet har mange etiketter.",
            "At alle figurer er identiske.",
            "At poenget bare står i bildeteksten."
          ],
          "explanation": "Kontrast må kunne leses i bildet.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 2
        },
        {
          "id": "avistegning-1-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 1,
          "prompt": "Et tegnet motiv viser en politiker med en enorm koffert symbolsk merket ansvar. Hvordan presenteres motivet redelig?",
          "correct": "Som visuell kommentar eller satire, ikke som dokumentasjon på en hendelse.",
          "distractors": [
            "Som en rekonstruert fotografisk observasjon.",
            "Som bevis for at politikeren faktisk bar kofferten.",
            "Som et nøytralt arkivfoto fordi motivet er gjenkjennelig."
          ],
          "explanation": "Satiren uttrykker en vurdering gjennom et billedgrep."
        },
        {
          "id": "avistegning-1-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 2,
          "prompt": "En tegning skal uttrykke at to prosjekter konkurrerer om begrenset nettkapasitet. Hvilket motiv fungerer som metafor?",
          "correct": "To bygg kobles til én stikkontakt med plass til bare ett støpsel.",
          "distractors": [
            "To bygg vises på hver sin fasadetegning uten forbindelse.",
            "Et diagram viser to prosjektnavn uten kapasitetsopplysning.",
            "Et portrett av en politiker uten forbindelse til prosjektene."
          ],
          "explanation": "Den felles stikkontakten visualiserer en knapp ressurs."
        },
        {
          "id": "avistegning-1-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 3,
          "prompt": "En tegner har mange mulige symboler, men ingen avgrenset idé. Hvilket spørsmål bør besvares først?",
          "correct": "Hvilken motsetning eller tanke skal bildet formidle?",
          "distractors": [
            "Hvilken farge er mest populær akkurat nå?",
            "Hvor mange symboler kan legges inn før bildet er fullt?",
            "Hvilken tekst kan forklare hvert element etterpå?"
          ],
          "explanation": "En visuell tese styrer valg av motiv og komposisjon."
        },
        {
          "id": "avistegning-1-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 5,
          "prompt": "En tegning fra 1800-tallet bruker et symbol som dagens betrakter kan lese annerledes. Hvordan bør det analyseres?",
          "correct": "Undersøk symbolets samtidige betydning og tegningens publiseringskontekst.",
          "distractors": [
            "Bruk bare dagens betydning og anta at den er historisk identisk.",
            "Ignorer symbolet fordi det er gammelt.",
            "Tildel kunstneren et motiv uten kilder."
          ],
          "explanation": "Historisk kontekst begrenser anakronistiske tolkninger."
        },
        {
          "id": "avistegning-1-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 2,
          "prompt": "En tegning skal vise forskjellen mellom et tomt møterom og en overfylt ventesal. Hvilket grep gjør kontrasten mest lesbar?",
          "correct": "Vis rommene side om side med tydelig forskjell i belegg.",
          "distractors": [
            "Gi begge rom samme utsnitt og samme antall personer.",
            "Legg bare en forklarende etikett under to like rom.",
            "Skjul ventesalen bak dekorative elementer."
          ],
          "explanation": "Motsetningen bør kunne sees i selve motivet."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    },
    {
      "id": "avistegning-2",
      "version": 2,
      "questions": [
        {
          "id": "avistegning-2-1",
          "prompt": "Hva er funksjonen til blikkbane?",
          "correct": "Å lede betrakterens oppmerksomhet gjennom bildet.",
          "distractors": [
            "Å diktere én politisk mening.",
            "Å fylle alle tomme flater.",
            "Å skjule hovedmotivet."
          ],
          "explanation": "Komposisjon organiserer oppmerksomhet.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 9
        },
        {
          "id": "avistegning-2-2",
          "prompt": "Hva er personifikasjon?",
          "correct": "Å gi et ikke-menneskelig element menneskelige egenskaper.",
          "distractors": [
            "Å kopiere en figur nøyaktig.",
            "Å fjerne alle objekter.",
            "Å endre bildefilformat."
          ],
          "explanation": "Personifikasjon kan gjøre en idé synlig.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 8
        },
        {
          "id": "avistegning-2-3",
          "prompt": "Hvordan vurderes et valgt materiale?",
          "correct": "Etter hvilken strek, tekstur og virkning det gir motivet.",
          "distractors": [
            "Etter pris alene.",
            "Etter antall farger alene.",
            "Alle materialer gir identisk uttrykk."
          ],
          "explanation": "Materialvalg er et uttrykksvalg.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 12
        },
        {
          "id": "avistegning-2-4",
          "prompt": "Hva kjennetegner en lesbar visuell allusjon?",
          "correct": "En gjenkjennelig forbindelse til et annet verk eller kulturmotiv.",
          "distractors": [
            "Enhver tilfeldig figur.",
            "En fotnote uten bilde.",
            "Et ubekreftet faktatall."
          ],
          "explanation": "Allusjonen krever en meningsfull referanse.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 8
        },
        {
          "id": "avistegning-2-5",
          "prompt": "Hva er et nyttig stilverksted?",
          "correct": "Prøve samme budskap i ulike uttrykk og sammenligne virkningen.",
          "distractors": [
            "Kopiere ett motiv uendret.",
            "Velge stil uavhengig av budskap.",
            "Bruke samme løsning i alle saker."
          ],
          "explanation": "Variasjon gjør valg av uttrykk bevisst.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 14
        },
        {
          "id": "avistegning-2-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 9,
          "prompt": "En tegning har et lite hovedmotiv som drukner blant mange kontraststerke detaljer. Hvilken revisjon styrker blikkbanen?",
          "correct": "Demp konkurrerende detaljer og gi hovedmotivet tydelig kontrast.",
          "distractors": [
            "Øk kontrasten i alle elementene like mye.",
            "Legg flere piler og etiketter over hele bildet.",
            "Plasser hovedmotivet bak et nytt forgrunnselement."
          ],
          "explanation": "Komposisjon styrer oppmerksomheten gjennom prioritering."
        },
        {
          "id": "avistegning-2-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 8,
          "prompt": "Hvilket motiv bruker personifikasjon?",
          "correct": "En bro med hender forsøker å holde sammen to breddesider.",
          "distractors": [
            "En bro tegnes fra en realistisk synsvinkel.",
            "To broer vises i ulike fotografiske utsnitt.",
            "En kartskisse viser broens lengde."
          ],
          "explanation": "Broen får menneskelige egenskaper og en handling."
        },
        {
          "id": "avistegning-2-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 12,
          "prompt": "Du vil gi en scene et urolig, skissepreget uttrykk. Hvordan vurderer du materialvalget?",
          "correct": "Prøv streker og teksturer og se om uttrykket tjener scenen.",
          "distractors": [
            "Velg materialet med høyest pris.",
            "Velg bare materialet som gir høyest oppløsning.",
            "Bruk samme materiale uavhengig av motivets funksjon."
          ],
          "explanation": "Materialet vurderes ut fra hvilken kunstnerisk virkning det gir."
        },
        {
          "id": "avistegning-2-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 8,
          "prompt": "En tegning viser to ventende personer under et enslig tre. Når fungerer det som en allusjon?",
          "correct": "Når komposisjonen gir en gjenkjennelig forbindelse til et relevant verk eller motiv.",
          "distractors": [
            "Når tegneren i ettertid kaller det en allusjon uten synlige holdepunkter.",
            "Når figurenes navn ikke står i bildet.",
            "Når scenen inneholder et vilkårlig kulturelt symbol."
          ],
          "explanation": "En allusjon krever en forståelig referanse, ikke bare en etikett."
        },
        {
          "id": "avistegning-2-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 14,
          "prompt": "To stilutkast uttrykker samme budskap; ett er realistisk, ett stilisert. Hva bør sammenlignes?",
          "correct": "Hvilke trekk som gjør ideen klarere og uttrykket mer egnet.",
          "distractors": [
            "Bare hvilket utkast som har flest detaljer.",
            "Bare hvor lenge det tok å tegne dem.",
            "Bare hvilken stil som vanligvis får flest likerklikk."
          ],
          "explanation": "Stilverkstedet vurderer virkning, ikke en mekanisk rangering."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    },
    {
      "id": "avistegning-3",
      "version": 2,
      "questions": [
        {
          "id": "avistegning-3-1",
          "prompt": "Hva kan undertekst tilføre en tegning?",
          "correct": "En mening betrakteren kan utlede utover det direkte viste.",
          "distractors": [
            "En forklaring av alle symboler.",
            "Bare dekorasjon.",
            "En garanti for én tolkning."
          ],
          "explanation": "Undertekst krever lesbare holdepunkter.",
          "topic": 1,
          "kind": "grunnlag",
          "chapter": 16
        },
        {
          "id": "avistegning-3-2",
          "prompt": "Hva er en god idéprøve?",
          "correct": "Fjerne forklarende tekst og undersøke om motivet fortsatt fungerer.",
          "distractors": [
            "Legge på flere slagord med en gang.",
            "Kopiere første idé.",
            "Gjøre alle elementer større."
          ],
          "explanation": "Prøven avdekker hvor mye bildet selv uttrykker.",
          "topic": 2,
          "kind": "grunnlag",
          "chapter": 17
        },
        {
          "id": "avistegning-3-3",
          "prompt": "Hva skiller originalitet fra ren nyhet?",
          "correct": "Et selvstendig, relevant grep som utvikler meningen.",
          "distractors": [
            "Bare en ny fil.",
            "En tilfeldig fargeendring.",
            "At motivet er vanskelig å forstå."
          ],
          "explanation": "Originalitet har en faglig funksjon.",
          "topic": 3,
          "kind": "grunnlag",
          "chapter": 15
        },
        {
          "id": "avistegning-3-4",
          "prompt": "Hva bør bildekritikk undersøke?",
          "correct": "Om motiv, komposisjon og virkemidler formidler den tilsiktede ideen.",
          "distractors": [
            "Bare om bildet er pent.",
            "Bare om det er stort.",
            "Bare om det har mange detaljer."
          ],
          "explanation": "Kritikk skal undersøke funksjon og redelighet.",
          "topic": 4,
          "kind": "grunnlag",
          "chapter": 18
        },
        {
          "id": "avistegning-3-5",
          "prompt": "Hva må skilles ved en satirisk overdrivelse?",
          "correct": "Kunstnerisk grep og dokumenterbar faktapåstand.",
          "distractors": [
            "Alle farger og streker.",
            "Betrakter og skjerm.",
            "Tittel og filnavn."
          ],
          "explanation": "Satire skal ikke forveksles med dokumentasjon.",
          "topic": 5,
          "kind": "grunnlag",
          "chapter": 16
        },
        {
          "id": "avistegning-3-6",
          "topic": 1,
          "kind": "anvendelse",
          "chapter": 16,
          "prompt": "En tegning viser en person som tar av seg hatten foran en tom stol. Hva tilfører undertekst?",
          "correct": "Handlingen kan la betrakteren utlede respekt eller fravær ut fra sammenhengen.",
          "distractors": [
            "En tekst som forklarer alle følelsene uten rom for tolkning.",
            "En tilfeldig ekstra figur som ikke endrer situasjonen.",
            "Et diagram over antall stoler."
          ],
          "explanation": "Undertekst oppstår når synlige holdepunkter åpner en relevant slutning."
        },
        {
          "id": "avistegning-3-7",
          "topic": 2,
          "kind": "anvendelse",
          "chapter": 17,
          "prompt": "En plakat er nødvendig for å forstå en tegning om plassmangel. Hva er en god idéprøve?",
          "correct": "Fjern plakaten og undersøk om rom og handling viser konflikten.",
          "distractors": [
            "Gjør plakaten dobbelt så stor før motivet vurderes.",
            "Legg til en ny plakat med samme forklaring.",
            "Skift bakgrunnsfarge uten å undersøke motivet."
          ],
          "explanation": "Prøven avdekker om billedideen har selvstendig uttrykkskraft."
        },
        {
          "id": "avistegning-3-8",
          "topic": 3,
          "kind": "anvendelse",
          "chapter": 15,
          "prompt": "To tegninger har samme poeng. Den ene bruker et velkjent symbol, den andre en original situasjon med tydeligere mening. Hva gjør den andre original?",
          "correct": "Det selvstendige grepet utvikler poenget gjennom en relevant handling.",
          "distractors": [
            "Den er ny fordi filen ble lagret senere.",
            "Den bruker en sjeldnere farge.",
            "Den har flere figurer enn den første."
          ],
          "explanation": "Originalitet gjelder selvstendig idé og funksjon, ikke bare ytre variasjon."
        },
        {
          "id": "avistegning-3-9",
          "topic": 4,
          "kind": "anvendelse",
          "chapter": 18,
          "prompt": "En vakker illustrasjon er teknisk gjennomført, men uttrykker ikke den tilsiktede motsetningen. Hvilken kritikk er mest nyttig?",
          "correct": "Undersøk hvilke synlige elementer som mangler eller konkurrerer med hovedideen.",
          "distractors": [
            "Gi høy vurdering fordi håndverket er godt.",
            "Krev flere detaljer uavhengig av budskapet.",
            "Forklar at alle betraktere må forstå bildet likt."
          ],
          "explanation": "Bildekritikk vurderer uttrykksfunksjon i tillegg til håndverk."
        },
        {
          "id": "avistegning-3-10",
          "topic": 5,
          "kind": "anvendelse",
          "chapter": 16,
          "prompt": "En satire viser en uendelig kø. Hvordan unngår redaksjonen å fremstille overdrivelsen som statistikk?",
          "correct": "Merk motivet som satire, og dokumenter eventuelle faktiske ventetidstall separat.",
          "distractors": [
            "Sett en oppdiktet eksakt ventetid i bildeteksten.",
            "Kall tegningen en realistisk gjengivelse av alle køer.",
            "Bruk overdrivelsen som bevis på målt gjennomsnittstid."
          ],
          "explanation": "Satirisk overdrivelse og dokumentert størrelse har forskjellig status."
        }
      ],
      "attemptSize": 5,
      "minApplied": 3
    }
  ]
};
