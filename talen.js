// Vertalingen, met de Nederlandse tekst uit index.html als sleutel: [Engels, Duits, Pools].
// Wijzig je een Nederlandse tekst, pas dan hier de sleutel mee aan; anders blijft die tekst Nederlands.
const TALEN = ['en', 'de', 'pl'];
const VERTALINGEN = {
    // Menu
    'Welkom': ['Welcome', 'Willkommen', 'Witamy'],
    'Openingstijden': ['Opening hours', 'Öffnungszeiten', 'Godziny otwarcia'],
    'Service': ['Services', 'Service', 'Usługi'],
    'Over ons': ['About us', 'Über uns', 'O nas'],
    'FAQ': ['FAQ', 'FAQ', 'FAQ'],
    'Contact': ['Contact', 'Kontakt', 'Kontakt'],
    'Menu openen': ['Open menu', 'Menü öffnen', 'Otwórz menu'],

    // Welkom
    'Schoenmakerij de Leest Breda | Schoenen repareren & sleutels bijmaken': [
        'Schoenmakerij de Leest Breda | Shoe repair & key cutting',
        'Schoenmakerij de Leest Breda | Schuhreparatur & Schlüsseldienst',
        'Schoenmakerij de Leest Breda | Naprawa butów i dorabianie kluczy'],
    'Jane van schoenmakerij de Leest': ['Jane from Schoenmakerij de Leest', 'Jane von Schoenmakerij de Leest', 'Jane z Schoenmakerij de Leest'],
    'Welkom bij schoenmakerij de Leest': ['Welcome to Schoenmakerij de Leest', 'Willkommen bei Schoenmakerij de Leest', 'Witamy w Schoenmakerij de Leest'],
    'Zijn uw schoenen toe aan reparatie of heeft u een vraag over uw schoenen? Kom gerust langs en wij helpen je graag verder!': [
        'Do your shoes need repairing, or do you have a question about them? Drop by and we will be happy to help!',
        'Müssen Ihre Schuhe repariert werden oder haben Sie eine Frage dazu? Kommen Sie einfach vorbei, wir helfen Ihnen gerne weiter!',
        'Twoje buty wymagają naprawy albo masz pytanie na ich temat? Zajrzyj do nas, chętnie pomożemy!'],
    'Stuur een WhatsApp': ['Send a WhatsApp', 'WhatsApp schreiben', 'Napisz na WhatsApp'],
    'We reageren alleen tijdens openingstijden.': ['We only reply during opening hours.', 'Wir antworten nur während der Öffnungszeiten.', 'Odpisujemy tylko w godzinach otwarcia.'],
    'Is mijn schoen nog te redden?': ['Can my shoe still be saved?', 'Ist mein Schuh noch zu retten?', 'Czy mój but da się uratować?'],
    'Erkend door Stichting Schoenmakersgilde': ['Recognised by the Dutch shoe repairers’ guild', 'Anerkannt von der niederländischen Schuhmachergilde', 'Uznany przez holenderski cech szewców'],
    'Erkend lid': ['Recognised member', 'Anerkanntes Mitglied', 'Członek cechu'],

    // Kerst (zie kerst.js)
    'Fijne kerst namens Jane, Koen en Yuki': ['Merry Christmas from Jane, Koen and Yuki', 'Frohe Weihnachten von Jane, Koen und Yuki', 'Wesołych Świąt życzą Jane, Koen i Yuki'],
    'Een fijne jaarwisseling namens Jane, Koen en Yuki': ['Wishing you a happy New Year, from Jane, Koen and Yuki', 'Einen guten Rutsch wünschen Jane, Koen und Yuki', 'Udanego sylwestra życzą Jane, Koen i Yuki'],
    'De beste wensen namens Jane, Koen en Yuki': ['Best wishes from Jane, Koen and Yuki', 'Die besten Wünsche von Jane, Koen und Yuki', 'Najlepsze życzenia od Jane, Koena i Yuki'],
    'Nog {tijd} tot {jaar}': ['{tijd} until {jaar}', 'Noch {tijd} bis {jaar}', 'Jeszcze {tijd} do {jaar} roku'],
    'Gelukkig {jaar}!': ['Happy {jaar}!', 'Frohes neues Jahr {jaar}!', 'Szczęśliwego Nowego Roku {jaar}!'],
    'Lampjes aan of uit': ['Turn the lights on or off', 'Lichter an- oder ausschalten', 'Włącz lub wyłącz lampki'],

    // Bel-popup
    'Even een tip!': ['A quick tip!', 'Ein kleiner Tipp!', 'Mała wskazówka!'],
    'Een WhatsAppje is echt makkelijker — soms horen we de telefoon niet!': [
        'A WhatsApp message really is easier. Sometimes we don’t hear the phone!',
        'Eine WhatsApp-Nachricht ist wirklich einfacher. Manchmal hören wir das Telefon nicht!',
        'Wiadomość na WhatsAppie to naprawdę łatwiejszy sposób. Czasem nie słyszymy telefonu!'],
    'Toch bellen': ['Call anyway', 'Trotzdem anrufen', 'Mimo to zadzwoń'],
    'Sluiten': ['Close', 'Schließen', 'Zamknij'],

    // Openingstijden
    'Dag': ['Day', 'Tag', 'Dzień'],
    'Open': ['Opens', 'Öffnet', 'Otwarcie'],
    'Sluit': ['Closes', 'Schließt', 'Zamknięcie'],
    'Gesloten': ['Closed', 'Geschlossen', 'Zamknięte'],
    'Ma': ['Mon', 'Mo', 'Pon.'],
    'Di': ['Tue', 'Di', 'Wt.'],
    'Wo': ['Wed', 'Mi', 'Śr.'],
    'Do': ['Thu', 'Do', 'Czw.'],
    'Vr': ['Fri', 'Fr', 'Pt.'],
    'Za': ['Sat', 'Sa', 'Sob.'],
    'Zo': ['Sun', 'So', 'Niedz.'],
    'ma': ['Mon', 'Mo', 'pon.'],
    'di': ['Tue', 'Di', 'wt.'],
    'wo': ['Wed', 'Mi', 'śr.'],
    'do': ['Thu', 'Do', 'czw.'],
    'vr': ['Fri', 'Fr', 'pt.'],
    'za': ['Sat', 'Sa', 'sob.'],
    'zo': ['Sun', 'So', 'niedz.'],
    'Sluit binnenkort · over {min} min': ['Closing soon · in {min} min', 'Schließt bald · in {min} Min.', 'Wkrótce zamykamy · za {min} min'],
    'Nu open · sluit vandaag om {tijd}': ['Open now · closes today at {tijd}', 'Jetzt geöffnet · schließt heute um {tijd}', 'Teraz otwarte · dziś do {tijd}'],
    'Nu gesloten': ['Closed now', 'Jetzt geschlossen', 'Teraz zamknięte'],
    'Nu gesloten · open vandaag om {tijd}': ['Closed now · opens today at {tijd}', 'Jetzt geschlossen · öffnet heute um {tijd}', 'Teraz zamknięte · otwieramy dziś o {tijd}'],
    'Nu gesloten · open morgen om {tijd}': ['Closed now · opens tomorrow at {tijd}', 'Jetzt geschlossen · öffnet morgen um {tijd}', 'Teraz zamknięte · otwieramy jutro o {tijd}'],
    'Nu gesloten · open {dag} om {tijd}': ['Closed now · opens {dag} at {tijd}', 'Jetzt geschlossen · öffnet {dag} um {tijd}', 'Teraz zamknięte · otwieramy: {dag}, {tijd}'],
    'Op donderdag 24 december zijn wij open <strong>tot 16:00</strong>.': [
        'On Thursday 24 December we are open <strong>until 16:00</strong>.',
        'Am Donnerstag, 24. Dezember, haben wir <strong>bis 16:00 Uhr</strong> geöffnet.',
        'W czwartek 24 grudnia mamy otwarte <strong>do 16:00</strong>.'],
    'Op eerste en tweede kerstdag (25 en 26 december) zijn wij <strong>gesloten</strong>.': [
        'On Christmas Day and Boxing Day (25 and 26 December) we are <strong>closed</strong>.',
        'Am ersten und zweiten Weihnachtstag (25. und 26. Dezember) haben wir <strong>geschlossen</strong>.',
        'W Boże Narodzenie (25 i 26 grudnia) mamy <strong>zamknięte</strong>.'],
    'Op nieuwjaarsdag (1 januari) zijn wij <strong>gesloten</strong>.': [
        'On New Year’s Day (1 January) we are <strong>closed</strong>.',
        'An Neujahr (1. Januar) haben wir <strong>geschlossen</strong>.',
        'W Nowy Rok (1 stycznia) mamy <strong>zamknięte</strong>.'],

    // Service
    'Wat we doen': ['What we do', 'Was wir machen', 'Co robimy'],
    'Schoenen repareren': ['Shoe repair', 'Schuhreparatur', 'Naprawa butów'],
    'Zolen & hakken': ['Soles & heels', 'Sohlen & Absätze', 'Podeszwy i obcasy'],
    'Ritsen & runners': ['Zips & sliders', 'Reißverschlüsse & Schieber', 'Zamki i suwaki'],
    'Oprekken': ['Stretching', 'Schuhe weiten', 'Rozciąganie butów'],
    'Hielvoeringen & teenlappen': ['Heel linings & toe patches', 'Fersenfutter & Zehenflicken', 'Wyściółki pięt i łatki na noski'],
    'Schoenen plakken': ['Gluing shoes', 'Schuhe kleben', 'Klejenie butów'],
    'Klittenband of elastiek vervangen': ['Replacing Velcro or elastic', 'Klettverschluss oder Gummizug ersetzen', 'Wymiana rzepów i gumek'],
    'Veterringen slaan': ['Fitting eyelets', 'Ösen einschlagen', 'Nabijanie oczek na sznurówki'],
    'Schoenhaken vervangen': ['Replacing lace hooks', 'Schuhhaken ersetzen', 'Wymiana haczyków na sznurówki'],
    'Onderwerken zetten': ['Fitting complete new soles', 'Komplette Neubesohlung', 'Wymiana całych spodów'],
    'Tongen vaststikken': ['Stitching tongues in place', 'Zungen festnähen', 'Przyszywanie języków'],
    'Overig': ['Other', 'Sonstiges', 'Pozostałe'],
    'Naast schoenen kun je bij ons ook terecht voor:': ['Besides shoes, you can also come to us for:', 'Neben Schuhen bieten wir auch:', 'Oprócz butów oferujemy też:'],
    'Sleutels bijmaken': ['Key cutting', 'Schlüssel nachmachen', 'Dorabianie kluczy'],
    'Schoenpoets & borstels': ['Shoe polish & brushes', 'Schuhcreme & Bürsten', 'Pasty i szczotki do butów'],
    'Schoenlepels & schoenspray': ['Shoehorns & shoe spray', 'Schuhlöffel & Schuhspray', 'Łyżki i spraye do butów'],
    'Schoenspanners & veters': ['Shoe trees & laces', 'Schuhspanner & Schnürsenkel', 'Prawidła i sznurówki'],
    'Riemen & etui\'s': ['Belts & cases', 'Gürtel & Etuis', 'Paski i etui'],
    'Binnenzolen': ['Insoles', 'Einlegesohlen', 'Wkładki do butów'],
    'Hang- en fietssloten': ['Padlocks & bike locks', 'Vorhänge- & Fahrradschlösser', 'Kłódki i zapięcia rowerowe'],
    'Route': ['Directions', 'Route', 'Dojazd'],
    'Bekijk op Google Maps': ['View on Google Maps', 'Auf Google Maps ansehen', 'Zobacz w Mapach Google'],
    'Weet u niet zeker wat er nodig is? Kom even langs of stuur een berichtje! We kijken graag mee en vertellen u wat de mogelijkheden, kosten en levertijd zijn.': [
        'Not sure what is needed? Drop by or send us a message! We will gladly take a look and tell you about the options, costs and how long it will take.',
        'Sie sind nicht sicher, was nötig ist? Kommen Sie vorbei oder schreiben Sie uns! Wir schauen es uns gerne an und sagen Ihnen, was möglich ist, was es kostet und wie lange es dauert.',
        'Nie wiesz, co trzeba zrobić? Zajrzyj do nas lub napisz! Chętnie obejrzymy buty i powiemy, jakie są możliwości, koszt i czas naprawy.'],

    // Over ons
    'Schoenmakerij de Leest zit al vanaf de jaren 90 in Breda. Hoe lang precies weet ik niet, maar er zijn al paar schoenmakers mij voorgegaan. De enige die ik echt ken is mijn voorganger, u weet wel, de schoenmaker met de hond. Die heeft mij ergens in 2010 achter een bar geplukt, waar ik na mijn studie goudsmeden "even" was gaan werken. Ik ben toen in de leer gegaan en heb de switch gemaakt naar schoenmaker. Samen hebben we toen de verandering van hakkenbar naar kwaliteit schoenmaker gerealiseerd.': [
        'Schoenmakerij de Leest has been in Breda since the nineties. I don’t know exactly how long, but a few shoe repairers came before me. The only one I really know is my predecessor, you know, the shoe repairer with the dog. Somewhere in 2010 he plucked me from behind a bar, where I had gone to work "for a little while" after training as a goldsmith. I became his apprentice and made the switch to shoe repair. Together we turned a heel bar into a quality shoe repair shop.',
        'Schoenmakerij de Leest gibt es seit den 90er-Jahren in Breda. Wie lange genau, weiß ich nicht, aber vor mir waren schon ein paar Schuhmacher hier. Der einzige, den ich wirklich kenne, ist mein Vorgänger, Sie wissen schon, der Schuhmacher mit dem Hund. Er hat mich irgendwann 2010 hinter einer Theke weggeholt, wo ich nach meiner Ausbildung zur Goldschmiedin "kurz" arbeiten wollte. Ich ging bei ihm in die Lehre und sattelte auf Schuhmacherin um. Gemeinsam haben wir aus einer Absatzbar eine Qualitätsschuhmacherei gemacht.',
        'Schoenmakerij de Leest działa w Bredzie od lat 90. Nie wiem dokładnie, od kiedy, ale przede mną było tu już kilku szewców. Jedyny, którego naprawdę znam, to mój poprzednik, wiadomo, ten szewc z psem. Gdzieś w 2010 roku wyciągnął mnie zza baru, gdzie po nauce złotnictwa poszłam pracować "na chwilę". Zaczęłam się u niego uczyć i przekwalifikowałam się na szewca. Razem zmieniliśmy punkt szybkiej wymiany fleków w porządny zakład szewski.'],
    'In 2015 verkondigde hij dat het genoeg was geweest en besloot ik om de toko over te nemen. Ik kreeg nog een jaar oppasrechten voor de hond en moest het vanaf toen helemaal zelf gaan doen. Binnen een maand was ook het gilde langs geweest en ben dus vanaf toen ook weer Gilde schoenmaker. Maar al snel bleek dat het werk wat Nico en ik samen deden niet in m\'n eentje was te doen en is Koen, mijn partner erbij gekomen als verwachtingsmanager. Wat inhoudt dat ik me helemaal kan bezighouden met het repareren en hij met de klanten en andere bijkomende zaken.': [
        'In 2015 he announced that he had done enough, and I decided to take over the shop. I got one more year of dog-sitting rights and from then on had to do it all by myself. Within a month the guild had paid a visit too, so since then I have been a guild shoe repairer again. But it soon turned out that the work Nico and I used to do together was too much for one person, so Koen, my partner, joined as expectations manager. Which means that I can focus entirely on the repairs, and he on the customers and everything else that comes with it.',
        '2015 verkündete er, dass es nun genug sei, und ich beschloss, den Laden zu übernehmen. Ich bekam noch ein Jahr lang Hundesitter-Rechte und musste ab da alles allein machen. Innerhalb eines Monats war auch die Gilde da, und seitdem sind wir wieder Gildeschuhmacher. Doch schnell zeigte sich, dass die Arbeit, die Nico und ich zusammen gemacht hatten, allein nicht zu schaffen war. So kam Koen, mein Partner, als Erwartungsmanager dazu. Das heißt, dass ich mich ganz um die Reparaturen kümmern kann und er sich um die Kunden und alles andere.',
        'W 2015 roku ogłosił, że już wystarczy, a ja postanowiłam przejąć zakład. Dostałam jeszcze na rok prawo do opieki nad psem i odtąd musiałam radzić sobie sama. W ciągu miesiąca odwiedził mnie też cech i od tego czasu znów jesteśmy zakładem cechowym. Szybko jednak okazało się, że pracy, którą robiliśmy z Nico we dwoje, nie da się wykonać w pojedynkę. Dołączył więc Koen, mój partner, jako menedżer oczekiwań. To znaczy, że ja mogę w pełni zająć się naprawami, a on klientami i całą resztą.'],
    'En toen kwam corona. Als essentieel bedrijf mocht ik deze hele periode open blijven, maar aangezien iedereen met sloffen aan thuis zat, was het een stuk rustiger en was er tijd om na te denken. En dus besloot ik mijn stoute schoenen aan te trekken en mijn huurcontract op de Korte Brugstraat op te zeggen. Enkele maanden later kwam de Nieuwstraat in the picture en begon de zomer van verbouwen. En 10 september 2022 was het zover! Eigenlijk zijn we maar twee straatjes verhuisd, maar door deze nieuwe locatie zijn we beter bereikbaar, aan de rand van het centrum.': [
        'And then came corona. As an essential business I was allowed to stay open throughout, but with everyone at home in their slippers it was a lot quieter, and there was time to think. So I decided to take the plunge and give notice on my lease in the Korte Brugstraat. A few months later the Nieuwstraat came into the picture and a summer of renovating began. And on 10 September 2022 the time had come! We really only moved two streets away, but at this new location on the edge of the city centre we are easier to reach.',
        'Und dann kam Corona. Als systemrelevanter Betrieb durfte ich die ganze Zeit geöffnet bleiben, aber da alle in Hausschuhen daheim saßen, war es deutlich ruhiger und es blieb Zeit zum Nachdenken. Also fasste ich mir ein Herz und kündigte meinen Mietvertrag in der Korte Brugstraat. Ein paar Monate später kam die Nieuwstraat ins Spiel und der Sommer des Umbaus begann. Und am 10. September 2022 war es so weit! Eigentlich sind wir nur zwei Straßen weitergezogen, aber am neuen Standort am Rand des Zentrums sind wir besser erreichbar.',
        'A potem przyszła pandemia. Jako zakład o istotnym znaczeniu mogłam przez cały ten czas mieć otwarte, ale skoro wszyscy siedzieli w domu w kapciach, było dużo spokojniej i był czas na przemyślenia. Zebrałam się więc na odwagę i wypowiedziałam umowę najmu na Korte Brugstraat. Kilka miesięcy później pojawiła się Nieuwstraat i zaczęło się lato remontu. 10 września 2022 roku nadszedł ten dzień! Właściwie przenieśliśmy się tylko o dwie uliczki, ale w nowym miejscu, na skraju centrum, łatwiej do nas dotrzeć.'],

    // FAQ
    'Veelgestelde vragen': ['Frequently asked questions', 'Häufig gestellte Fragen', 'Najczęstsze pytania'],
    'Hoe lang duurt het voor mijn schoenen klaar zijn?': ['How long until my shoes are ready?', 'Wie lange dauert es, bis meine Schuhe fertig sind?', 'Kiedy moje buty będą gotowe?'],
    'Afhankelijk van het moment van brengen en hoe druk het is, maar meestal 1 tot 2 weken.': [
        'That depends on when you bring them in and how busy we are, but usually 1 to 2 weeks.',
        'Das hängt davon ab, wann Sie sie bringen und wie viel los ist, meistens aber 1 bis 2 Wochen.',
        'To zależy od dnia przyniesienia i od tego, ile mamy pracy, ale zwykle 1 do 2 tygodni.'],
    'Geldt dat ook voor het oprekken van schoenen?': ['Does that also apply to stretching shoes?', 'Gilt das auch für das Weiten von Schuhen?', 'Czy dotyczy to też rozciągania butów?'],
    'Nee, dat is afhankelijk van de wachtrij. Schoenen moeten sowieso 24 uur op de oprekker. Dus soms een dag, soms meer dan een week.': [
        'No, that depends on the queue. Shoes always need 24 hours on the stretcher. So sometimes a day, sometimes more than a week.',
        'Nein, das hängt von der Warteschlange ab. Schuhe müssen auf jeden Fall 24 Stunden auf den Schuhweiter. Also manchmal ein Tag, manchmal mehr als eine Woche.',
        'Nie, to zależy od kolejki. Buty i tak muszą spędzić 24 godziny na rozciągarce. Czasem trwa to więc jeden dzień, a czasem ponad tydzień.'],
    'En onderwerken voor bergschoenen en Dubarry laarzen?': ['And new soles for hiking boots and Dubarry boots?', 'Und die Neubesohlung von Bergschuhen und Dubarry-Stiefeln?', 'A wymiana spodów w butach górskich i kozakach Dubarry?'],
    'Gemiddeld 2 tot 3 weken.': ['2 to 3 weeks on average.', 'Im Durchschnitt 2 bis 3 Wochen.', 'Średnio 2 do 3 tygodni.'],
    'Een sleutel bijmaken, hoe lang duurt dat?': ['How long does it take to cut a key?', 'Wie lange dauert es, einen Schlüssel nachzumachen?', 'Ile trwa dorobienie klucza?'],
    'Daar kunt u op wachten. U hoeft nooit een sleutel hiervoor bij ons achter te laten.': [
        'You can wait while we do it. You never have to leave a key with us.',
        'Darauf können Sie warten. Sie müssen dafür nie einen Schlüssel bei uns lassen.',
        'Robimy to na poczekaniu. Nigdy nie trzeba zostawiać u nas klucza.'],
    'Moet ik vooraf betalen als ik mijn schoenen breng?': ['Do I have to pay in advance when I bring my shoes?', 'Muss ich im Voraus bezahlen, wenn ich meine Schuhe bringe?', 'Czy muszę płacić z góry, gdy przynoszę buty?'],
    'Nee, bij ons betaalt u bij ophalen. Dit omdat we ook niet altijd van tevoren kunnen zeggen wat het gaat kosten. We kunnen altijd aangeven wat het maximaal gaat kosten, zodat u zelf kunt bepalen of u het de moeite waard vindt.': [
        'No, you pay when you collect them. That is because we cannot always say beforehand what it will cost. We can always tell you the maximum, so you can decide for yourself whether it is worth it.',
        'Nein, bei uns bezahlen Sie bei der Abholung. Denn wir können nicht immer vorab sagen, was es kosten wird. Wir können aber immer den Höchstpreis nennen, sodass Sie selbst entscheiden können, ob es sich für Sie lohnt.',
        'Nie, płaci się przy odbiorze. Nie zawsze możemy bowiem z góry powiedzieć, ile to będzie kosztować. Zawsze możemy jednak podać maksymalną cenę, aby można było samemu zdecydować, czy warto.'],
    'Mag ik de hond aaien?': ['Can I pet the dog?', 'Darf ich den Hund streicheln?', 'Czy mogę pogłaskać psa?'],
    'Uiteraard! Mensen vindt ze altijd erg leuk — andere honden vindt ze wel een beetje spannend.': [
        'Of course! She always loves people, though she finds other dogs a bit scary.',
        'Natürlich! Menschen mag sie immer sehr, nur andere Hunde findet sie ein bisschen aufregend.',
        'Oczywiście! Ludzi zawsze bardzo lubi, tylko innych psów trochę się obawia.'],
    'Ik kan de schoenen niet ophalen op de aangegeven datum, is dat erg?': ['I can’t collect my shoes on the date given. Is that a problem?', 'Ich kann die Schuhe nicht am angegebenen Tag abholen, ist das schlimm?', 'Nie mogę odebrać butów w podanym terminie. Czy to problem?'],
    'Zeker niet, later ophalen is geen probleem — eerder helaas niet. We zijn verplicht de schoenen 6 weken te bewaren, dus het zou fijn zijn als u ze in die tijd ophaalt. Lukt dat om wat voor reden niet, stuur dan een foto van uw kaartje via WhatsApp en we bewaren ze zo lang als nodig.': [
        'Not at all, collecting later is no problem. Earlier, unfortunately, is not possible. We are required to keep the shoes for 6 weeks, so it would be nice if you could collect them within that time. If you can’t for whatever reason, send a photo of your ticket via WhatsApp and we will keep them as long as needed.',
        'Überhaupt nicht, später abholen ist kein Problem, früher geht leider nicht. Wir sind verpflichtet, die Schuhe 6 Wochen aufzubewahren, es wäre also schön, wenn Sie sie in dieser Zeit abholen. Klappt das aus irgendeinem Grund nicht, schicken Sie uns ein Foto Ihres Abholscheins per WhatsApp, und wir bewahren sie so lange wie nötig auf.',
        'Ależ skąd, późniejszy odbiór to żaden problem, wcześniejszy niestety nie jest możliwy. Mamy obowiązek przechowywać buty przez 6 tygodni, więc miło by było odebrać je w tym czasie. Jeśli z jakiegoś powodu się nie uda, wyślij nam zdjęcie kwitka przez WhatsApp, a przechowamy je tak długo, jak trzeba.'],
    'U bent gildeschoenmaakster, wat houdt dat in?': ['You are a guild shoe repairer. What does that mean?', 'Sie sind Gildeschuhmacherin, was bedeutet das?', 'Należy Pani do cechu szewców. Co to oznacza?'],
    'Dat betekent dat ik met originele materialen van Van Bommel en Van Lier (indien voor ons gildeschoenmakers beschikbaar) mag repareren. Eens per jaar word ik gekeurd door het gilde.': [
        'It means that I may do repairs with original materials from Van Bommel and Van Lier (where available to us guild shoe repairers). The guild inspects my work once a year.',
        'Das bedeutet, dass ich mit Originalmaterialien von Van Bommel und Van Lier reparieren darf (sofern sie für uns Gildeschuhmacher erhältlich sind). Einmal im Jahr werde ich von der Gilde geprüft.',
        'To znaczy, że mogę naprawiać buty oryginalnymi materiałami Van Bommel i Van Lier (o ile są dostępne dla nas, szewców cechowych). Raz w roku cech sprawdza moją pracę.'],

    // Contact
    'Tel:': ['Phone:', 'Tel.:', 'Tel.:'],
    'Locatie Schoenmakerij de Leest': ['Location of Schoenmakerij de Leest', 'Standort von Schoenmakerij de Leest', 'Lokalizacja Schoenmakerij de Leest'],
    'Terug naar boven': ['Back to top', 'Nach oben', 'Do góry'],

    // Quiz
    'Schoen quiz': ['Shoe quiz', 'Schuh-Quiz', 'Quiz o butach'],
    'Vraag {nr} van {totaal}': ['Question {nr} of {totaal}', 'Frage {nr} von {totaal}', 'Pytanie {nr} z {totaal}'],
    'Is de zool (deels) los of helemaal versleten?': ['Is the sole (partly) loose or completely worn out?', 'Ist die Sohle (teilweise) lose oder ganz abgelaufen?', 'Czy podeszwa odkleja się (częściowo) albo jest całkiem zużyta?'],
    'Is het leer gescheurd, gebarsten of beschadigd?': ['Is the leather torn, cracked or damaged?', 'Ist das Leder gerissen, brüchig oder beschädigt?', 'Czy skóra jest rozdarta, popękana lub uszkodzona?'],
    'Zit er een kapotte rits, gesp of gebroken hak in?': ['Is there a broken zip, buckle or heel?', 'Ist ein Reißverschluss, eine Schnalle oder ein Absatz kaputt?', 'Czy zepsuł się zamek, klamra lub obcas?'],
    'Zijn de schoenen al een tijdje niet gedragen of vuil?': ['Have the shoes not been worn for a while, or are they dirty?', 'Wurden die Schuhe länger nicht getragen oder sind sie schmutzig?', 'Czy buty są brudne lub dawno nie były noszone?'],
    'Ja': ['Yes', 'Ja', 'Tak'],
    'Nee': ['No', 'Nein', 'Nie'],
    'Stuur voor de zekerheid een berichtje!': ['Send us a message to be sure!', 'Schreiben Sie uns zur Sicherheit!', 'Na wszelki wypadek napisz do nas!'],
    'Wij kijken graag met u mee. De meeste schoenen zijn prima te repareren — beschrijf kort wat er aan de hand is en we geven snel antwoord. Of kom gewoon even langs, dan kijken we ter plekke mee!': [
        'We are happy to take a look. Most shoes can be repaired just fine. Briefly describe what is wrong and we will reply quickly. Or just drop by and we will look at them on the spot!',
        'Wir schauen es uns gerne an. Die meisten Schuhe lassen sich gut reparieren. Beschreiben Sie kurz, was los ist, und wir antworten schnell. Oder kommen Sie einfach vorbei, dann schauen wir direkt vor Ort!',
        'Chętnie pomożemy. Większość butów da się bez problemu naprawić. Opisz krótko, co się stało, a szybko odpowiemy. Albo po prostu wpadnij, obejrzymy je na miejscu!'],
    'Stuur een berichtje via WhatsApp': ['Send a message via WhatsApp', 'Nachricht per WhatsApp senden', 'Wyślij wiadomość przez WhatsApp'],
    'Opnieuw': ['Start again', 'Noch einmal', 'Od nowa'],
    'Hallo, ik heb een vraag over mijn schoenen!': ['Hello, I have a question about my shoes!', 'Hallo, ich habe eine Frage zu meinen Schuhen!', 'Dzień dobry, mam pytanie o moje buty!'],
};

const taalkeuze = document.querySelector('.taalkeuze');
let taal = localStorage.getItem('taal') || 'nl';

function t(tekst, waarden = {}) {
    const vertaald = VERTALINGEN[tekst]?.[TALEN.indexOf(taal)] ?? tekst;
    return vertaald.replace(/\{(\w+)\}/g, (_, naam) => waarden[naam]);
}

// Onthoud de Nederlandse teksten, zodat je vanuit elke taal terug kunt
const teVertalen = [];

const lopen = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (lopen.nextNode()) {
    const node = lopen.currentNode;
    if (node.parentElement.closest('script, .taalkeuze')) continue;
    // Een emoji of ander teken vooraan hoort niet bij de sleutel
    const [, voor, kern, na] = node.data.match(/^([^\p{L}]*)(.*?)(\s*)$/su);
    if (kern) teVertalen.push({ kern, zet: tekst => node.data = voor + tekst + na });
}

['aria-label', 'alt', 'title'].forEach(attribuut =>
    document.querySelectorAll(`body [${attribuut}]`).forEach(el => {
        const kern = el.getAttribute(attribuut);
        if (kern) teVertalen.push({ kern, zet: tekst => el.setAttribute(attribuut, tekst) });
    }));

teVertalen.push({ kern: document.title, zet: tekst => document.title = tekst });

function zetTaal(nieuw) {
    taal = nieuw;
    localStorage.setItem('taal', taal);
    document.documentElement.lang = taal;
    teVertalen.forEach(({ kern, zet }) => zet(t(kern.replace(/\s+/g, ' '))));
    taalkeuze.querySelector('summary').textContent = taal.toUpperCase();
    taalkeuze.querySelectorAll('button').forEach(knop => knop.setAttribute('aria-pressed', knop.lang === taal));
    document.dispatchEvent(new Event('taalwissel'));
}

taalkeuze.querySelectorAll('button').forEach(knop => knop.addEventListener('click', () => {
    zetTaal(knop.lang);
    taalkeuze.open = false;
}));
document.addEventListener('click', e => { if (!taalkeuze.contains(e.target)) taalkeuze.open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') taalkeuze.open = false; });

zetTaal(taal);
