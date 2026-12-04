# Selvstendig læringsplattform – versjon 1

Første statiske nettversjon. Akademiets fagtekster er fortsatt kanoniske i fag/, fordypning/ og verksted/. Ingen kopiert pensumdatabase, ingen eksterne JavaScript-biblioteker, ingen innlogging eller tjeneste for KI-vurdering.

## Funksjoner

- Fem fagområder. Kapitler leses fra de fire undervisningsdokumentene og avistegningens kapittelindeks.
- Kapittelnavigasjon, forrige/neste, gjenopptakelse av siste kapittel.
- Fagstoff, illustrasjoner, enkle tabeller, lenker og øvelser i en egen leser.
- Skrivefelt og avkryssing for egenrapportert gjennomføring; ingen faglig godkjenning eller karaktersetting.
- Fagbibliotek, fordypningsstudier og prosjektverksteder.
- Min side med progresjon og eksport av egne utkast som JSON.
- Lokal lagring i nettleseren. Ingen konto, synkronisering, innlevering eller automatisk evaluering. Ikke legg inn fortrolige tekster; lokal lagring er ikke kryptert, og nettleserens sletting kan fjerne data. Eksportfiler må oppbevares forsvarlig. Eksport kan ikke importeres i denne versjonen.

## Kjøring

Fra repoets rot etter utsjekking: python -m http.server 8000

Åpne http://localhost:8000/. Plattformen krever en HTTP-server som leverer de originale Markdown-filene og bildene som statiske ressurser. Åpning direkte med file: er ikke støttet. Ikke aktiver automatisk publisering av hele repoet uten å kontrollere hvilke filer som kan bli offentlig tilgjengelige.

## Kontroller

Utført på grenen 4. desember 2026: JavaScript kunne parses. Kapittelinndelingen matcher kildene: 12 + 14 + 16 + 16 + 19 = 77 sammenhengende kapittelnumre. Dette er kilde- og syntakskontroll, ikke nettlesertest.

Før publisering: åpne hvert fag, første og siste kapittel, et illustrert kapittel, tabell, intern lenke og bibliotek; test forrige/neste, gjenopptakelse, lagring etter omlasting, eksport, manglende lagring og feil ved henting; test tastatur, mobil og iPad. Kontroller at dokumentleseren ikke utelater vesentlig Markdown-struktur. Den er avgrenset til vanlige elementer, ikke full CommonMark/GFM. Lenker til avsnitt i Markdown-dokumenter åpner foreløpig dokumentet, ikke ankeret.

## Videre arbeid

Eget søk, flere øvelser, tydeligere læringsløp, tilgjengelighetskontroll og publisering. De 40 praktiske revisjonene i egne PR-er er ikke antatt merget og skal ikke markeres som publiserte i plattformen. Når de er integrert, gjør dem tilgjengelige gjennom verkstedenes dokumentindekser. Ikke endre eksisterende fagtekster eller andre prosjekter for å oppnå teknisk integrasjon.

## Utvidelse: interaktivt redigeringsverksted

Ti originale og konstruerte oppgaver (to per fag, grunnleggende og videregående), med lenke til relevant kapittel. Studenten skriver et førsteutkast før et mulig løsningsforslag blir tilgjengelig. Tre fagspesifikke kriterier per oppgave vurderes på skala 0–3 etter akademiets kvalitetsport. Deretter skrives en revidert versjon og en begrunnelse. Markering av gjennomføring krever begge utkast, begrunnelse og vurdering av alle kriterier; dette er egenrapportering, ikke faglig godkjenning. Visuelle oppgaver løses som komposisjonsbeskrivelse eller med egen papirskisse; ingen innebygd tegneflate. Alle svar lagres i den eksisterende lokale lagringsnøkkelen og inngår i JSON-eksporten. Tidligere kapittelprogresjon og utkast beholdes. Ingen brukerdata sendes til en server av øvingsfunksjonen.

Kontroll før publisering: åpne en oppgave fra kapittel og verksted, filtrer fag, skriv førsteutkast, vis eksempel, vurder kriterier, revider, marker gjennomført, last om og eksporter. Kontroller også at gjennomføring oppheves hvis obligatorisk innhold tømmes. Test på mobil, iPad og med tastatur. Ingen nettlesertest hevdes gjennomført.

## Studieløp, trinnprøver og kursbevis

Fem fag har tre studietrinn hver. Alle 77 kapitler og ti interaktive revisjonsoppgaver er fordelt i studieløpene. Hvert trinn har fem flervalgsspørsmål med fire alternativer, ett riktig svar og faglig forklaring etter levering. Spørsmål og svaralternativer stokkes ved nytt forsøk. Beståttgrensen i første versjon er fire av fem riktige (80 %). Testen åpnes etter trinnets læringsaktiviteter og foregående kompetansemerker. Beste resultat, siste resultat, antall forsøk og prøveversjon lagres lokalt. Ingen prøveforsøk sendes til en server. Tre merker og et avsluttende arbeid med egenvurdering gir et internt kursbevis i porteføljen. Dette er selvstudium, ikke akkreditert eller uavhengig kontrollert sertifisering. Testbanken er foreløpig fast; gjentakelse kan gi gjenkjenning fremfor ny forståelse. Flere parallelle spørsmål og faglig vurdering av distraktorene bør utvikles før en mer krevende sertifisering.

Alle fem avsluttende arbeider har førsteutkast, revidert arbeid, dokumentasjon, revisjonsbegrunnelse og fire faglige vurderingskriterier. Porteføljen lagrer kun tekst. Alle nye data følger eksisterende lokal lagringsnøkkel og JSON-eksport. Se [felles kursstandard](KURSSTANDARD.md). Nettlesertest og publisering gjenstår.

## Prøvebank v2 – varierte prøver

Alle 15 trinnbanker har nå ti spørsmål, fordelt på fem faglige emnepar med ett grunnlagsspørsmål og ett anvendelsesspørsmål i hvert par. Hvert forsøk trekker fem spørsmål, ett fra hvert par, med minst tre anvendelsesoppgaver. Neste forsøk etter levert prøve får ikke identisk spørsmålssett. Svaralternativer og spørsmålsrekkefølge stokkes. Alle spørsmål har kapittelreferanse, forklaring og stabil ID. Beståttgrense fortsatt 4/5; beste resultat bevares innen samme prøveversjon. Versjon 1-resultat beholdes i historikken ved første v2-forsøk, men gir ikke gyldig v2-merke. Inntil nytt forsøk ligger det gamle resultatet fortsatt i lokal lagring. Nyeste 20 forsøk per gjeldende versjon beholdes med score, spørsmåls-ID-er og tidspunkt. Statisk kontroll: 150 unike spørsmål, korrekt emne- og kapitteldekning, 1500 simulerte uttrekk, beståttgrense og versjonshistorikk. Ingen nettlesertest eller uavhengig faglig godkjenning. Bankstørrelsen og enkelte enkle distraktorer begrenser vurderingens styrke.
