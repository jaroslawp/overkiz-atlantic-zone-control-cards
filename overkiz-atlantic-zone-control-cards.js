/* overkiz-atlantic-zone-control-cards: two dashboard cards for an Atlantic Pass APC Zone Control (Overkiz integration).
 * Built from src/ by build.sh: edit the sources, not this file. */
/*
 * Translations for both cards. Every text the cards show goes through tr("English text", [values]) (tra() for HTML
 * attributes): the English text is the key, {0} {1} … stand for the values. A language without a translation for a text
 * shows the English one.
 *
 * Language = the one chosen in the Home Assistant user profile. Translations come from, in this order:
 *   1. window.overkizAtlanticZoneControlCardsTranslations = { fr: { "Schedule": "Programme", … } }   (set by your own script)
 *   2. the files translations/<language>.json of this project, built into this file by build.sh
 * translations/en.json lists every text (written by build.sh): copy it to <language>.json and replace the values.
 */
// texts that reach tr() through a variable (day names, kinds…): listed here so build.sh puts them into translations/en.json
const OAZC_VARIABLE_TEXTS = /*EXTRA*/["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Comfort", "Eco", "Manual", "Holiday", "comfort", "eco", "manual", "holiday", "off", "on", "Heating", "Cooling", "Off / inactive", "Error", "heating", "cooling", "dry", "drying", "Drying", "override"]/*END-EXTRA*/;
const OAZC_TRANSLATIONS = {"fr":{" (changed, not applied yet)":" (modifié, pas encore appliqué)"," (it switches between heating and cooling by itself)":" (il bascule seul entre chauffage et rafraîchissement)"," The system is {0} now{1}.":" Le système est en mode {0} actuellement{1}.","(applied, waiting for the heating)":"(appliqué, en attente du chauffage)","(saved, but the heating has not confirmed it)":"(enregistré, mais le chauffage ne l'a pas confirmé)",". Click to change.":". Cliquez pour modifier.","0.5° higher":"0,5° de plus","0.5° lower":"0,5° de moins","7 days":"7 jours","A Home Assistant colour name (red, teal, deep-orange…) or a CSS colour. Empty = the theme's colour.":"Un nom de couleur Home Assistant (red, teal, deep-orange…) ou une couleur CSS. Vide = la couleur du thème.","A temporary temperature over the schedule, until it is ended":"Une température temporaire par-dessus le programme, jusqu'à ce qu'elle soit arrêtée","A zone of the Zone Control, or the zone control itself (then the card shows the system).":"Une zone du Zone Control, ou le Zone Control lui-même (la carte affiche alors le système).","Activity":"Activité","Activity list":"Liste d'activité","Add a comfort period":"Ajouter une période confort","Add a zone…":"Ajouter une zone…","Advanced":"Avancé","All Zones":"Toutes les zones","All Zones / Zone: name":"Toutes les zones / Zone : nom","all zones at the holiday temperature":"toutes les zones à la température de vacances","Applied":"Appliqué","applied":"appliqué","Applied ({0} call{1}). Checking with the heating…":"Appliqué (requêtes : {0}). Vérification auprès du chauffage…","Applied. The heating confirms within a minute or two.":"Appliqué. Le chauffage confirme d'ici une à deux minutes.","Applied. The heating reports the new target in about a minute…":"Appliqué. Le chauffage indique la nouvelle consigne dans environ une minute…","Applied: confirmed by the heating ({0} requests).":"Appliqué : confirmé par le chauffage ({0} requêtes).","Applied: confirmed by the heating.":"Appliqué : confirmé par le chauffage.","Apply":"Appliquer","Apply delay (s)":"Délai entre requêtes (s)","Applying {0} ({1}/{2})…":"Application de {0} ({1}/{2})…","Applying {0} failed: {1}. Nothing after it was sent; the pending changes are kept.":"Échec de l'application de {0} : {1}. Rien n'a été envoyé ensuite ; les modifications en attente sont conservées.","Applying…":"Application…","Atlantic Zone Control Settings":"Réglages Atlantic Zone Control","Automatic (every zone of the controller); change it to fix the list":"Automatique (toutes les zones du régulateur) ; modifiez pour figer la liste","Cancel":"Annuler","Changed here, not applied yet":"Modifié ici, pas encore appliqué","Choose when the holiday ends.":"Choisissez la fin des vacances.","Close":"Fermer","Colour strength":"Intensité des couleurs","Colours":"Couleurs","Comfort":"Confort","comfort":"confort","Comfort / Eco for":"Confort / Éco pour","Comfort and eco temperatures shown":"Températures confort et éco affichées","comfort ·":"confort ·","Cool":"Froid","Cooling":"Rafraîchissement","cooling":"rafraîchissement","Cooling off":"Rafraîchissement arrêté","Cooling only":"Rafraîchissement uniquement","Copy Monday to Tuesday–Friday":"Copier lundi vers mardi–vendredi","Copy Saturday to Sunday":"Copier samedi vers dimanche","Copy:":"Copier :","could not be loaded":"chargement impossible","current":"actuel","Currently {0} °C":"Actuellement {0} °C","Days":"Jours","days":"jours","Days from the start (or from now) to the end. Changing it sets the end; with no holiday it starts one from now":"Jours du début (ou de maintenant) à la fin. Le modifier change la date de fin ; sans vacances, il en démarre dès maintenant","Delete this comfort period":"Supprimer cette période confort","Delete {0} comfort period {1}":"Supprimer la période confort {1} de {0}","drag it to move, drag its edges to resize, click an empty spot to add one, × to delete.":"faites-la glisser pour la déplacer, tirez ses bords pour la redimensionner, cliquez sur un espace vide pour en ajouter une, × pour supprimer.","Drop the change":"Abandonner la modification","Dry":"Sec","dry":"déshumidification","dry ·":"déshu. ·","Drying":"Déshumidification","drying":"déshumidification","Drying only":"Déshumidification uniquement","e.g. /lovelace/heating":"p. ex. /lovelace/heating","Each bar is a comfort period, up to {0} a day (eco outside them):":"Chaque barre est une période confort, jusqu'à {0} par jour (éco en dehors) :","eco":"éco","Eco":"Éco","eco ·":"éco ·","Empty: the settings icon opens the Atlantic Zone Control Settings card over this page. With a path, it opens that dashboard view instead: the part of the view's address after the host, for example /lovelace/heating or /my-dashboard/zone-control.":"Vide : l'icône des réglages ouvre la carte Réglages Atlantic Zone Control par-dessus cette page. Avec un chemin, elle ouvre cette vue du tableau de bord : la partie de l'adresse après l'hôte, par exemple /lovelace/heating ou /my-dashboard/zone-control.","End":"Fin","Entity":"Entité","Entity {0} not found":"Entité {0} introuvable","Error":"Erreur","Fill strength":"Intensité du remplissage","Fixed list":"Liste fixe","Follow the schedule (comfort and eco periods)":"Suivre le programme (périodes confort et éco)","Follows its schedule":"Suit son programme","Fri":"ven.","From":"Du","From now: the holiday starts when you press Apply. Pick a date and time to start later.":"Dès maintenant : les vacances commencent quand vous appuyez sur Appliquer. Choisissez une date et une heure pour commencer plus tard.","Heat":"Chaud","heating":"chauffage","Heating":"Chauffage","Heating off":"Chauffage arrêté","Heating only":"Chauffage uniquement","Hide":"Masquer","History of the last 24 hours":"Historique des dernières 24 heures","Hold one temperature, without the schedule, until you change the mode":"Maintenir une température, sans programme, jusqu'au changement de mode","Holiday":"Vacances","holiday":"vacances","Holiday end":"Fin des vacances","Holiday on: from now for the chosen number of days, or between the dates above":"Vacances activées : dès maintenant pour le nombre de jours choisi, ou entre les dates ci-dessus","Holiday planned from {0} to {1}, at {2}°.":"Vacances prévues du {0} au {1}, à {2}°.","Holiday planned from {0} to {1}.":"Vacances prévues du {0} au {1}.","Holiday planned from {0}.":"Vacances prévues à partir du {0}.","Holiday start":"Début des vacances","Holiday temperature down":"Baisser la température de vacances","Holiday temperature up":"Augmenter la température de vacances","Holiday until {0}: all zones at {1}°.":"Vacances jusqu'au {0} : toutes les zones à {1}°.","holiday ·":"vacances ·","Holiday{0}: all zones are kept at the holiday temperature.":"Vacances{0} : toutes les zones sont maintenues à la température de vacances.","Holiday{0}: the zone is kept at the holiday temperature. End the holiday in Zone Control to change it.":"Vacances{0} : la zone est maintenue à la température de vacances. Terminez les vacances dans Zone Control pour la modifier.","Hour":"Heure","How much colour in the fills; the rest is white (pastel). 100 = full colour.":"Part de couleur dans les remplissages ; le reste est blanc (pastel). 100 = couleur pleine.","In Auto the system is {0} now":"En Auto, le système est actuellement en mode {0}","Invalid date.":"Date invalide.","Last 24 hours: what the system did and the room temperature of each zone":"Dernières 24 heures : ce qu'a fait le système et la température ambiante de chaque zone","Latest end 23:59":"Fin au plus tard 23:59","Leave the date empty to start when you press Apply":"Laissez la date vide pour commencer quand vous appuyez sur Appliquer","Length":"Durée","List":"Liste","List: pick the times":"Liste : choisir les heures","Loading data from the heating…":"Chargement des données du chauffage…","Loading the last 24 hours…":"Chargement des dernières 24 heures…","loading…":"chargement…","Look":"Apparence","Lower the temperature by 0.5°":"Baisser la température de 0,5°","manual":"manuel","Manual":"Manuel","manual {0}°":"manuel {0}°","manual ·":"manuel ·","Manual: holds this temperature, without the schedule, until the mode is changed":"Manuel : maintient cette température, sans programme, jusqu'au changement de mode","Material (filled, no outlines)":"Material (formes pleines, sans contours)","Mon":"lun.","Mon › Tue–Fri":"lun. › mar.–ven.","Move down":"Descendre","Move up":"Monter","Name":"Nom","New temperature, not sent yet":"Nouvelle température, pas encore envoyée","next change {0}":"prochain changement {0}","Next month":"Mois suivant","Next schedule change":"Prochain changement du programme","no comfort period in this programme":"aucune période confort dans ce programme","No heating or cooling":"Ni chauffage ni rafraîchissement","No history for the last 24 hours.":"Pas d'historique pour les dernières 24 heures.","No holiday (cancels a running or planned one on Apply)":"Pas de vacances (annule des vacances en cours ou prévues à l'application)","No holiday planned.":"Pas de vacances prévues.","No matching climate entity":"Aucune entité climate correspondante","No overlap":"Pas de chevauchement","No pending changes":"Aucune modification en attente","no zone":"aucune zone","Not changed with this card (room control, app or automation)":"Non modifié avec cette carte (commande dans la pièce, application ou automatisation)","not in use now":"non utilisé actuellement","Nothing in this period.":"Rien sur cette période.","Now":"Actuel","Now line":"Ligne de l'heure actuelle","Now: heating {0}, cooling {1}. Choose a mode to set both.":"Actuellement : chauffage {0}, rafraîchissement {1}. Choisissez un mode pour régler les deux.","Off":"Arrêt","off":"arrêt","Off / inactive":"Arrêt / inactif","off · time = next change · temperatures in °C":"arrêt · heure = prochain changement · températures en °C","On":"Marche","on":"marche","On holiday since {0}, until {1}, at {2}°.":"En vacances depuis le {0}, jusqu'au {1}, à {2}°.","Open Home Assistant's History page":"Ouvrir la page Historique de Home Assistant","Override":"Dérogation","override":"dérogation","Override since":"Dérogation depuis","override {0}°":"dérogation {0}°","override ·":"dérogation ·","Override: this temperature over the schedule until it is ended":"Dérogation : cette température par-dessus le programme jusqu'à son arrêt","Pause between the requests of one Apply (one per changed schedule, zone and the holiday). The Atlantic cloud is rate limited and refuses bursts; 2 s is proven to work. Lower values are untested.":"Pause entre les requêtes d'une application (une par programme modifié, par zone et pour les vacances). Le cloud Atlantic limite le débit et refuse les rafales ; 2 s fonctionne de façon éprouvée. Les valeurs plus basses ne sont pas testées.","Pending":"En attente","pending":"en attente","Period":"Période","Pick a date":"Choisir une date","Pick a time":"Choisir une heure","Picker, a colour name (red, deep-orange, primary…) or any CSS colour; empty = theme.":"Sélecteur, un nom de couleur (red, deep-orange, primary…) ou toute couleur CSS ; vide = thème.","Previous month":"Mois précédent","Raise the temperature by 0.5°":"Monter la température de 0,5°","Rejected by the heating: {0}.":"Refusé par le chauffage : {0}.","Remove":"Retirer","Room":"Pièce","Room temperature now":"Température ambiante actuelle","Room temperature of the last 24 hours with the comfort and eco temperatures":"Température ambiante des dernières 24 heures avec les températures confort et éco","Room: {0} °C":"Pièce : {0} °C","Sat":"sam.","Sat › Sun":"sam. › dim.","Schedule":"Programme","schedule P{0}":"programme P{0}","Schedule view":"Vue des programmes","Schedule: {0} since {1}; the heating still reports {2}. The Atlantic cloud may not have reported the switch yet.":"Programme : {0} depuis {1} ; le chauffage indique encore {2}. Le cloud Atlantic n'a peut-être pas encore signalé le changement.","Schedules":"Programmes","Sending {0} failed: {1}. It was not applied.":"Échec de l'envoi de {0} : {1}. Non appliqué.","Sending {0}{1}…":"Envoi de {0}{1}…","Sent, waiting for the heating to confirm":"Envoyé, en attente de la confirmation du chauffage","Sent. Waiting for the heating to confirm…":"Envoyé. En attente de la confirmation du chauffage…","Settings view (optional)":"Vue des réglages (facultatif)","Show":"Afficher","Show and edit the {0} temperatures.":"Afficher et modifier les températures de {0}.","Show every zone of the controller again":"Afficher de nouveau toutes les zones du régulateur","Show more":"Afficher plus","Show the history icon":"Afficher l'icône d'historique","Show the name":"Afficher le nom","Show the settings icon":"Afficher l'icône des réglages","Shown in this order. Without a list the card shows every zone of the controller.":"Affichées dans cet ordre. Sans liste, la carte affiche toutes les zones du régulateur.","Start":"Début","Start before end, no overlap, last end 23:59":"Début avant la fin, pas de chevauchement, fin au plus tard 23:59","Status:":"État :","Sun":"dim.","Switch the whole system off":"Arrêter tout le système","Switch this zone off":"Arrêter cette zone","Switches between heating and cooling by itself":"Bascule seul entre chauffage et rafraîchissement","System mode":"Mode du système","System off":"Système arrêté","System: {0}":"Système : {0}","Target":"Consigne","Target:":"Consigne :","Temperature":"Température","Temperature °C":"Température °C","temperatures in °C":"températures en °C","The Atlantic cloud is not responding: {0} unavailable, values may be old. Changes can't be saved until it is back.":"Le cloud Atlantic ne répond pas : {0} indisponible, les valeurs peuvent être anciennes. Les modifications ne peuvent pas être enregistrées avant son retour.","The Atlantic Zone Control Settings card is not loaded (install overkiz-atlantic-zone-control-cards.js).":"La carte Réglages Atlantic Zone Control n'est pas chargée (installez overkiz-atlantic-zone-control-cards.js).","The controller reports error {0}. Check the Cozytouch app or the controller for details.":"Le régulateur signale l'erreur {0}. Consultez l'application Cozytouch ou le régulateur pour plus de détails.","The heating chooses heating or cooling itself":"Le système choisit lui-même chauffage ou rafraîchissement","The heating did not confirm within {0} s. The card shows what it reports now.":"Le chauffage n'a pas confirmé en {0} s. La carte affiche ce qu'il indique maintenant.","The heating did not confirm {0} within 20 s. Nothing after it was sent; the other pending changes are kept.":"Le chauffage n'a pas confirmé {0} en 20 s. Rien n'a été envoyé ensuite ; les autres modifications en attente sont conservées.","The heating did not confirm {0} within {1} s. The rest was not sent; the card shows what it reports now.":"Le chauffage n'a pas confirmé {0} en {1} s. Le reste n'a pas été envoyé ; la carte affiche ce qu'il indique maintenant.","The heating reports error {0}. Check the controller or the Cozytouch app.":"Le chauffage signale l'erreur {0}. Consultez le régulateur ou l'application Cozytouch.","The heating reports no end time: an override lasts until it is ended":"Le chauffage n'indique pas de fin : une dérogation dure jusqu'à son arrêt","The heating system is drying. Choose another mode in Zone Control to heat or cool this zone.":"Le système de chauffage est en déshumidification. Choisissez un autre mode dans Zone Control pour chauffer ou rafraîchir cette zone.","The heating system is off. Switch it on in Zone Control to heat or cool this zone.":"Le système de chauffage est arrêté. Mettez-le en marche dans Zone Control pour chauffer ou rafraîchir cette zone.","The holiday end is in the past.":"La fin des vacances est dans le passé.","The holiday must end after it starts.":"Les vacances doivent se terminer après leur début.","The holiday will be cancelled on Apply.":"Les vacances seront annulées à l'application.","the mode":"le mode","the override":"la dérogation","the return to the schedule":"le retour au programme","The settings card could not be opened: {0}":"Impossible d'ouvrir la carte des réglages : {0}","The system is off: no heating or cooling. Choose Auto or Heat above and press Apply to turn it on.":"Le système est arrêté : ni chauffage ni rafraîchissement. Choisissez Auto ou Chaud ci-dessus et appuyez sur Appliquer pour le mettre en marche.","The system is {0} now: the {1} temperatures take effect when it is {2}":"Le système est actuellement en mode {0} : les températures de {1} s'appliquent quand il est en mode {2}","the system mode":"le mode du système","the system mode (heating first)":"le mode du système (chauffage d'abord)","The temperature this zone is driven to now":"La température visée actuellement par cette zone","The zone control is not available. Home Assistant shows the last known values; changes can't be sent.":"Le Zone Control n'est pas disponible. Home Assistant affiche les dernières valeurs connues ; les modifications ne peuvent pas être envoyées.","The zone is not available. Home Assistant shows the last known values; changes can't be sent.":"La zone n'est pas disponible. Home Assistant affiche les dernières valeurs connues ; les modifications ne peuvent pas être envoyées.","the zone on/off":"la marche/arrêt de la zone","theme":"thème","theme default":"valeur du thème","Thermostat dial":"Cadran du thermostat","Thermostat icon":"Icône de thermostat","This zone is off":"Cette zone est arrêtée","Thu":"jeu.","Title":"Titre","To":"Au","touch and hold a bar to select it (or an empty spot to add one), then drag it or its round handles; tap elsewhere to finish, × to delete.":"touchez une barre de façon prolongée pour la sélectionner (ou un espace vide pour en ajouter une), puis faites-la glisser, elle ou ses poignées rondes ; touchez ailleurs pour terminer, × pour supprimer.","Tue":"mar.","Unavailable":"Indisponible","Up to {0} comfort periods a day, 15-minute steps; eco outside them.":"Jusqu'à {0} périodes confort par jour, par pas de 15 minutes ; éco en dehors.","Use automatic":"Utiliser la liste automatique","used by":"utilisé par","Wed":"mer.","Week":"Semaine","Week (default)":"Semaine (par défaut)","Week chart: drag the comfort periods":"Vue semaine : faites glisser les périodes confort","What the heating has now":"Ce que le chauffage a actuellement","What the zone aims for right now":"Ce que la zone vise en ce moment","Zone control":"Zone Control","Zone Control settings":"Réglages Zone Control","Zone Control settings: schedules, comfort and eco temperatures, holiday, all zones":"Réglages Zone Control : programmes, températures confort et éco, vacances, toutes les zones","Zone {0} was not found. Check the entity of this card.":"Zone {0} introuvable. Vérifiez l'entité de cette carte.","Zone: {0}":"Zone : {0}","{0} (auto switch)":"{0} (bascule automatique)","{0} comfort period {1} {2}":"{0} période confort {1} {2}","{0} cooling schedule":"programme de rafraîchissement {0}","{0} date":"date {0}","{0} does not fit: comfort periods must not overlap and the last end is 23:59.":"{0} ne convient pas : les périodes confort ne doivent pas se chevaucher et la dernière fin est 23:59.","{0} down":"baisser {0}","{0} mode":"mode {0}","{0} pending change{1} (kept in this browser tab, also through a reload)":"Modifications en attente : {0} (conservées dans cet onglet, même après un rechargement)","{0} picker":"sélecteur {0}","{0} schedule":"programme {0}","{0} up":"augmenter {0}","{0}: pick a colour":"{0} : choisir une couleur","· outside the card":"· hors de la carte","· target":"· consigne","window open":"fenêtre ouverte","Off, window open: {0}":"Arrêt, fenêtre ouverte : {0}","Window pause entity (optional)":"Entité de pause fenêtre (facultatif)","e.g. input_text.window_pause":"p. ex. input_text.window_pause","An entity that is not empty (or on) while an automation of yours keeps the zone off because a window is open: the history shows these pauses.":"Une entité non vide (ou on) tant que votre automatisation garde la zone arrêtée parce qu'une fenêtre est ouverte : l'historique montre ces pauses.","since {0}":"depuis {0}"},"pl":{" (changed, not applied yet)":" (zmienione, jeszcze nie zastosowane)"," (it switches between heating and cooling by itself)":" (sam przełącza między ogrzewaniem a chłodzeniem)"," The system is {0} now{1}.":" System jest teraz w trybie: {0}{1}.","(applied, waiting for the heating)":"(zastosowano, oczekiwanie na ogrzewanie)","(saved, but the heating has not confirmed it)":"(zapisano, ale ogrzewanie tego nie potwierdziło)",". Click to change.":". Kliknij, aby zmienić.","0.5° higher":"0,5° wyżej","0.5° lower":"0,5° niżej","7 days":"7 dni","A Home Assistant colour name (red, teal, deep-orange…) or a CSS colour. Empty = the theme's colour.":"Nazwa koloru Home Assistant (red, teal, deep-orange…) lub kolor CSS. Puste = kolor motywu.","A temporary temperature over the schedule, until it is ended":"Tymczasowa temperatura ponad harmonogramem, do jej zakończenia","A zone of the Zone Control, or the zone control itself (then the card shows the system).":"Strefa Zone Control albo sam Zone Control (wtedy karta pokazuje system).","Activity":"Aktywność","Activity list":"Lista aktywności","Add a comfort period":"Dodaj okres komfortu","Add a zone…":"Dodaj strefę…","Advanced":"Zaawansowane","All Zones":"Wszystkie strefy","All Zones / Zone: name":"Wszystkie strefy / Strefa: nazwa","all zones at the holiday temperature":"wszystkie strefy w temperaturze urlopowej","Applied":"Zastosowane","applied":"zastosowane","Applied ({0} call{1}). Checking with the heating…":"Zastosowano (żądania: {0}). Sprawdzanie w ogrzewaniu…","Applied. The heating confirms within a minute or two.":"Zastosowano. Ogrzewanie potwierdzi w ciągu minuty lub dwóch.","Applied. The heating reports the new target in about a minute…":"Zastosowano. Ogrzewanie poda nową temperaturę zadaną za około minutę…","Applied: confirmed by the heating ({0} requests).":"Zastosowano: potwierdzone przez ogrzewanie (żądania: {0}).","Applied: confirmed by the heating.":"Zastosowano: potwierdzone przez ogrzewanie.","Apply":"Zastosuj","Apply delay (s)":"Odstęp między żądaniami (s)","Applying {0} ({1}/{2})…":"Stosowanie: {0} ({1}/{2})…","Applying {0} failed: {1}. Nothing after it was sent; the pending changes are kept.":"Nie udało się zastosować: {0}: {1}. Nic więcej nie wysłano; oczekujące zmiany zostały zachowane.","Applying…":"Stosowanie…","Atlantic Zone Control Settings":"Ustawienia Atlantic Zone Control","Automatic (every zone of the controller); change it to fix the list":"Automatycznie (wszystkie strefy sterownika); zmień, aby ustalić listę","Cancel":"Anuluj","Changed here, not applied yet":"Zmienione tutaj, jeszcze nie zastosowane","Choose when the holiday ends.":"Wybierz koniec urlopu.","Close":"Zamknij","Colour strength":"Intensywność kolorów","Colours":"Kolory","Comfort":"Komfort","comfort":"komfort","Comfort / Eco for":"Komfort / Eko dla","Comfort and eco temperatures shown":"Pokazywane temperatury komfortu i eko","comfort ·":"komfort ·","Cool":"Chłodzenie","Cooling":"Chłodzenie","cooling":"chłodzenie","Cooling off":"Chłodzenie wyłączone","Cooling only":"Tylko chłodzenie","Copy Monday to Tuesday–Friday":"Skopiuj poniedziałek na wtorek–piątek","Copy Saturday to Sunday":"Skopiuj sobotę na niedzielę","Copy:":"Kopiuj:","could not be loaded":"nie udało się wczytać","current":"bieżące","Currently {0} °C":"Obecnie {0} °C","Days":"Dni","days":"dni","Days from the start (or from now) to the end. Changing it sets the end; with no holiday it starts one from now":"Dni od początku (lub od teraz) do końca. Zmiana ustawia datę końca; bez urlopu zaczyna go od teraz","Delete this comfort period":"Usuń ten okres komfortu","Delete {0} comfort period {1}":"Usuń okres komfortu {1}: {0}","drag it to move, drag its edges to resize, click an empty spot to add one, × to delete.":"przeciągnij, aby przesunąć; przeciągnij krawędź, aby zmienić długość; kliknij puste miejsce, aby dodać; × usuwa.","Drop the change":"Porzuć zmianę","Dry":"Osuszanie","dry":"osuszanie","dry ·":"osuszanie ·","Drying":"Osuszanie","drying":"osuszanie","Drying only":"Tylko osuszanie","e.g. /lovelace/heating":"np. /lovelace/heating","Each bar is a comfort period, up to {0} a day (eco outside them):":"Każdy pasek to okres komfortu, do {0} dziennie (poza nimi eko):","eco":"eko","Eco":"Eko","eco ·":"eko ·","Empty: the settings icon opens the Atlantic Zone Control Settings card over this page. With a path, it opens that dashboard view instead: the part of the view's address after the host, for example /lovelace/heating or /my-dashboard/zone-control.":"Puste: ikona ustawień otwiera kartę Ustawienia Atlantic Zone Control nad tą stroną. Ze ścieżką otwiera ten widok pulpitu: część adresu po nazwie hosta, na przykład /lovelace/heating lub /my-dashboard/zone-control.","End":"Koniec","Entity":"Encja","Entity {0} not found":"Nie znaleziono encji {0}","Error":"Błąd","Fill strength":"Intensywność wypełnienia","Fixed list":"Stała lista","Follow the schedule (comfort and eco periods)":"Według harmonogramu (okresy komfortu i eko)","Follows its schedule":"Działa według harmonogramu","Fri":"pt.","From":"Od","From now: the holiday starts when you press Apply. Pick a date and time to start later.":"Od teraz: urlop zaczyna się po naciśnięciu Zastosuj. Wybierz datę i godzinę, aby zacząć później.","Heat":"Ogrzewanie","heating":"ogrzewanie","Heating":"Ogrzewanie","Heating off":"Ogrzewanie wyłączone","Heating only":"Tylko ogrzewanie","Hide":"Ukryj","History of the last 24 hours":"Historia z ostatnich 24 godzin","Hold one temperature, without the schedule, until you change the mode":"Utrzymuj jedną temperaturę, bez harmonogramu, do zmiany trybu","Holiday":"Urlop","holiday":"urlop","Holiday end":"Koniec urlopu","Holiday on: from now for the chosen number of days, or between the dates above":"Urlop włączony: od teraz na wybraną liczbę dni albo między powyższymi datami","Holiday planned from {0} to {1}, at {2}°.":"Urlop zaplanowany od {0} do {1}, {2}°.","Holiday planned from {0} to {1}.":"Urlop zaplanowany od {0} do {1}.","Holiday planned from {0}.":"Urlop zaplanowany od {0}.","Holiday start":"Początek urlopu","Holiday temperature down":"Obniż temperaturę urlopową","Holiday temperature up":"Podnieś temperaturę urlopową","Holiday until {0}: all zones at {1}°.":"Urlop do {0}: wszystkie strefy {1}°.","holiday ·":"urlop ·","Holiday{0}: all zones are kept at the holiday temperature.":"Urlop{0}: wszystkie strefy utrzymują temperaturę urlopową.","Holiday{0}: the zone is kept at the holiday temperature. End the holiday in Zone Control to change it.":"Urlop{0}: strefa utrzymuje temperaturę urlopową. Zakończ urlop w Zone Control, aby ją zmienić.","Hour":"Godzina","How much colour in the fills; the rest is white (pastel). 100 = full colour.":"Ile koloru w wypełnieniach; reszta to biel (pastel). 100 = pełny kolor.","In Auto the system is {0} now":"W trybie Auto system jest teraz w trybie: {0}","Invalid date.":"Nieprawidłowa data.","Last 24 hours: what the system did and the room temperature of each zone":"Ostatnie 24 godziny: co robił system i temperatura w każdej strefie","Latest end 23:59":"Najpóźniejszy koniec 23:59","Leave the date empty to start when you press Apply":"Zostaw datę pustą, aby zacząć po naciśnięciu Zastosuj","Length":"Długość","List":"Lista","List: pick the times":"Lista: wybierz godziny","Loading data from the heating…":"Wczytywanie danych z ogrzewania…","Loading the last 24 hours…":"Wczytywanie ostatnich 24 godzin…","loading…":"wczytywanie…","Look":"Wygląd","Lower the temperature by 0.5°":"Obniż temperaturę o 0,5°","manual":"ręczny","Manual":"Ręczny","manual {0}°":"ręczny {0}°","manual ·":"ręczny ·","Manual: holds this temperature, without the schedule, until the mode is changed":"Ręczny: utrzymuje tę temperaturę, bez harmonogramu, do zmiany trybu","Material (filled, no outlines)":"Material (wypełnione, bez obrysów)","Minutes":"Minuty","Mode":"Tryb","Mode {0}":"Tryb {0}","Mode ·":"Tryb ·","Mon":"pon.","Mon › Tue–Fri":"pon. › wt.–pt.","Move down":"W dół","Move up":"W górę","Name":"Nazwa","New temperature, not sent yet":"Nowa temperatura, jeszcze nie wysłana","next change {0}":"następna zmiana {0}","Next month":"Następny miesiąc","Next schedule change":"Następna zmiana harmonogramu","no comfort period in this programme":"brak okresu komfortu w tym harmonogramie","No heating or cooling":"Bez ogrzewania i chłodzenia","No history for the last 24 hours.":"Brak historii z ostatnich 24 godzin.","No holiday (cancels a running or planned one on Apply)":"Bez urlopu (po zastosowaniu anuluje trwający lub zaplanowany)","No holiday planned.":"Brak zaplanowanego urlopu.","No matching climate entity":"Brak pasującej encji climate","No overlap":"Bez nakładania","No pending changes":"Brak oczekujących zmian","no zone":"żadna strefa","Not changed with this card (room control, app or automation)":"Nie zmienione tą kartą (sterownik w pokoju, aplikacja lub automatyzacja)","not in use now":"obecnie nieużywane","Nothing in this period.":"Nic w tym okresie.","Now":"Teraz","Now line":"Linia bieżącej godziny","Now: heating {0}, cooling {1}. Choose a mode to set both.":"Teraz: ogrzewanie {0}, chłodzenie {1}. Wybierz tryb, aby ustawić oba.","Off":"Wył.","off":"wył.","Off / inactive":"Wyłączone / nieaktywne","off · time = next change · temperatures in °C":"wył. · godzina = następna zmiana · temperatury w °C","On":"Wł.","on":"wł.","On holiday since {0}, until {1}, at {2}°.":"Urlop od {0} do {1}, {2}°.","Open Home Assistant's History page":"Otwórz stronę Historia w Home Assistant","Override":"Nadpisanie","override":"nadpisanie","Override since":"Nadpisanie od","override {0}°":"nadpisanie {0}°","override ·":"nadpisanie ·","Override: this temperature over the schedule until it is ended":"Nadpisanie: ta temperatura ponad harmonogramem do jej zakończenia","Pause between the requests of one Apply (one per changed schedule, zone and the holiday). The Atlantic cloud is rate limited and refuses bursts; 2 s is proven to work. Lower values are untested.":"Przerwa między żądaniami jednego zastosowania (jedno na zmieniony harmonogram, strefę i urlop). Chmura Atlantic ogranicza liczbę żądań i odrzuca serie; 2 s jest sprawdzone. Niższe wartości nie były testowane.","Pending":"Oczekujące","pending":"oczekujące","Period":"Okres","Pick a date":"Wybierz datę","Pick a time":"Wybierz godzinę","Picker, a colour name (red, deep-orange, primary…) or any CSS colour; empty = theme.":"Próbnik, nazwa koloru (red, deep-orange, primary…) lub dowolny kolor CSS; puste = motyw.","Previous month":"Poprzedni miesiąc","Programme P{0}":"Harmonogram P{0}","Raise the temperature by 0.5°":"Podnieś temperaturę o 0,5°","Rejected by the heating: {0}.":"Odrzucone przez ogrzewanie: {0}.","Remove":"Usuń","Room":"Pokój","Room temperature now":"Aktualna temperatura w pokoju","Room temperature of the last 24 hours with the comfort and eco temperatures":"Temperatura w pokoju z ostatnich 24 godzin z temperaturami komfortu i eko","Room: {0} °C":"Pokój: {0} °C","Sat":"sob.","Sat › Sun":"sob. › niedz.","Schedule":"Harmonogram","schedule P{0}":"harmonogram P{0}","Schedule view":"Widok harmonogramów","Schedule: {0} since {1}; the heating still reports {2}. The Atlantic cloud may not have reported the switch yet.":"Harmonogram: {0} od {1}; ogrzewanie nadal podaje {2}. Chmura Atlantic mogła jeszcze nie zgłosić zmiany.","Schedules":"Harmonogramy","Sending {0} failed: {1}. It was not applied.":"Nie udało się wysłać: {0}: {1}. Nie zastosowano.","Sending {0}{1}…":"Wysyłanie: {0}{1}…","Sent, waiting for the heating to confirm":"Wysłano, oczekiwanie na potwierdzenie ogrzewania","Sent. Waiting for the heating to confirm…":"Wysłano. Oczekiwanie na potwierdzenie ogrzewania…","Settings view (optional)":"Widok ustawień (opcjonalnie)","Show":"Pokaż","Show and edit the {0} temperatures.":"Pokaż i edytuj temperatury trybu: {0}.","Show every zone of the controller again":"Pokaż ponownie wszystkie strefy sterownika","Show more":"Pokaż więcej","Show the history icon":"Pokaż ikonę historii","Show the name":"Pokaż nazwę","Show the settings icon":"Pokaż ikonę ustawień","Shown in this order. Without a list the card shows every zone of the controller.":"Pokazywane w tej kolejności. Bez listy karta pokazuje wszystkie strefy sterownika.","Standard":"Standardowy","Start":"Początek","Start before end, no overlap, last end 23:59":"Początek przed końcem, bez nakładania, najpóźniejszy koniec 23:59","Status:":"Stan:","Sun":"niedz.","Switch the whole system off":"Wyłącz cały system","Switch this zone off":"Wyłącz tę strefę","Switches between heating and cooling by itself":"Sam przełącza między ogrzewaniem a chłodzeniem","System mode":"Tryb systemu","System off":"System wyłączony","Target":"Zadana","Target:":"Zadana:","Temperature":"Temperatura","Temperature °C":"Temperatura °C","temperatures in °C":"temperatury w °C","The Atlantic cloud is not responding: {0} unavailable, values may be old. Changes can't be saved until it is back.":"Chmura Atlantic nie odpowiada: {0} — niedostępne, wartości mogą być nieaktualne. Zmian nie można zapisać, dopóki nie wróci.","The Atlantic Zone Control Settings card is not loaded (install overkiz-atlantic-zone-control-cards.js).":"Karta Ustawienia Atlantic Zone Control nie jest wczytana (zainstaluj overkiz-atlantic-zone-control-cards.js).","The controller reports error {0}. Check the Cozytouch app or the controller for details.":"Sterownik zgłasza błąd {0}. Sprawdź szczegóły w aplikacji Cozytouch lub na sterowniku.","The heating chooses heating or cooling itself":"System sam wybiera ogrzewanie lub chłodzenie","The heating did not confirm within {0} s. The card shows what it reports now.":"Ogrzewanie nie potwierdziło w ciągu {0} s. Karta pokazuje to, co teraz podaje.","The heating did not confirm {0} within 20 s. Nothing after it was sent; the other pending changes are kept.":"Ogrzewanie nie potwierdziło: {0} w ciągu 20 s. Nic więcej nie wysłano; pozostałe oczekujące zmiany zostały zachowane.","The heating did not confirm {0} within {1} s. The rest was not sent; the card shows what it reports now.":"Ogrzewanie nie potwierdziło: {0} w ciągu {1} s. Reszty nie wysłano; karta pokazuje to, co teraz podaje.","The heating reports error {0}. Check the controller or the Cozytouch app.":"Ogrzewanie zgłasza błąd {0}. Sprawdź sterownik lub aplikację Cozytouch.","The heating reports no end time: an override lasts until it is ended":"Ogrzewanie nie podaje końca: nadpisanie trwa do jego zakończenia","The heating system is drying. Choose another mode in Zone Control to heat or cool this zone.":"System ogrzewania osusza. Wybierz inny tryb w Zone Control, aby ogrzewać lub chłodzić tę strefę.","The heating system is off. Switch it on in Zone Control to heat or cool this zone.":"System ogrzewania jest wyłączony. Włącz go w Zone Control, aby ogrzewać lub chłodzić tę strefę.","The holiday end is in the past.":"Koniec urlopu jest w przeszłości.","The holiday must end after it starts.":"Urlop musi kończyć się po rozpoczęciu.","The holiday will be cancelled on Apply.":"Urlop zostanie anulowany po zastosowaniu.","the mode":"tryb","the override":"nadpisanie","the return to the schedule":"powrót do harmonogramu","The settings card could not be opened: {0}":"Nie udało się otworzyć karty ustawień: {0}","The system is off: no heating or cooling. Choose Auto or Heat above and press Apply to turn it on.":"System jest wyłączony: bez ogrzewania i chłodzenia. Wybierz powyżej Auto lub Ogrzewanie i naciśnij Zastosuj, aby go włączyć.","The system is {0} now: the {1} temperatures take effect when it is {2}":"System jest teraz w trybie: {0}; temperatury trybu {1} obowiązują, gdy działa w trybie: {2}","the system mode":"tryb systemu","the system mode (heating first)":"tryb systemu (najpierw ogrzewanie)","The temperature this zone is driven to now":"Temperatura, do której strefa teraz dąży","The zone control is not available. Home Assistant shows the last known values; changes can't be sent.":"Zone Control jest niedostępny. Home Assistant pokazuje ostatnie znane wartości; zmian nie można wysłać.","The zone is not available. Home Assistant shows the last known values; changes can't be sent.":"Strefa jest niedostępna. Home Assistant pokazuje ostatnie znane wartości; zmian nie można wysłać.","the zone on/off":"włączenie/wyłączenie strefy","theme":"motyw","theme default":"domyślne motywu","Thermostat dial":"Pokrętło termostatu","Thermostat icon":"Ikona termostatu","This zone is off":"Ta strefa jest wyłączona","Thu":"czw.","Title":"Tytuł","To":"Do","touch and hold a bar to select it (or an empty spot to add one), then drag it or its round handles; tap elsewhere to finish, × to delete.":"dotknij i przytrzymaj pasek, aby go zaznaczyć (lub puste miejsce, aby dodać), potem przeciągnij pasek lub jego okrągłe uchwyty; dotknij obok, aby zakończyć, × usuwa.","Tue":"wt.","Unavailable":"Niedostępne","Up to {0} comfort periods a day, 15-minute steps; eco outside them.":"Do {0} okresów komfortu dziennie, co 15 minut; poza nimi eko.","Use automatic":"Użyj automatycznej","used by":"używany przez","Wed":"śr.","Week":"Tydzień","Week (default)":"Tydzień (domyślnie)","Week chart: drag the comfort periods":"Widok tygodnia: przeciągaj okresy komfortu","What the heating has now":"To, co ogrzewanie ma teraz","What the zone aims for right now":"Do czego strefa teraz dąży","Zone":"Strefa","Zone control":"Zone Control","Zone Control settings":"Ustawienia Zone Control","Zone Control settings: schedules, comfort and eco temperatures, holiday, all zones":"Ustawienia Zone Control: harmonogramy, temperatury komfortu i eko, urlop, wszystkie strefy","Zone {0} was not found. Check the entity of this card.":"Nie znaleziono strefy {0}. Sprawdź encję tej karty.","Zone: {0}":"Strefa: {0}","Zones":"Strefy","zones":"strefy","{0} (auto switch)":"{0} (przełączanie automatyczne)","{0} comfort period {1} {2}":"{0} okres komfortu {1} {2}","{0} cooling schedule":"harmonogram chłodzenia: {0}","{0} date":"data: {0}","{0} does not fit: comfort periods must not overlap and the last end is 23:59.":"{0} nie pasuje: okresy komfortu nie mogą się nakładać, a najpóźniejszy koniec to 23:59.","{0} down":"{0} w dół","{0} mode":"tryb: {0}","{0} pending change{1} (kept in this browser tab, also through a reload)":"Oczekujące zmiany: {0} (zachowane w tej karcie przeglądarki, także po odświeżeniu)","{0} picker":"próbnik: {0}","{0} schedule":"harmonogram: {0}","{0} up":"{0} w górę","{0}: pick a colour":"{0}: wybierz kolor","· outside the card":"· poza kartą","· target":"· zadana","window open":"otwarte okno","Off, window open: {0}":"Wyłączone, otwarte okno: {0}","Window pause entity (optional)":"Encja pauzy okna (opcjonalnie)","e.g. input_text.window_pause":"np. input_text.window_pause","An entity that is not empty (or on) while an automation of yours keeps the zone off because a window is open: the history shows these pauses.":"Encja, która nie jest pusta (lub jest on), gdy Twoja automatyzacja trzyma strefę wyłączoną z powodu otwartego okna: historia pokazuje te pauzy.","since {0}":"od {0}"}};
let oazcLang = "en";
let oazcDecimal = ".";
let oazcDateFormat = "language";
function oazcSetLanguage(hass) {
  const loc = (hass && hass.locale) || {};
  const l = loc.language || (hass && hass.language);
  if (l) oazcLang = String(l);
  // decimal separator and date order: the user's Home Assistant profile settings (number format, date format)
  const nf = loc.number_format || "language";
  try {
    oazcDecimal = nf === "decimal_comma" || nf === "space_comma" ? ","
      : nf === "comma_decimal" || nf === "quote_decimal" || nf === "none" ? "."
      : new Intl.NumberFormat(nf === "system" ? undefined : oazcLang).format(1.5).replace(/[0-9]/g, "") || ".";
  } catch (_) { oazcDecimal = "."; }
  oazcDateFormat = loc.date_format || "language";
}
// a temperature with one decimal ("–" when there is none)
function oazcTemp(v) { return v === null || v === undefined ? "–" : (+v).toFixed(1).replace(".", oazcDecimal); }
// a date "YYYY-MM-DD" in the profile's date format
function oazcDate(ymd) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd || "");
  if (!m) return "";
  const [, y, mo, d] = m;
  if (oazcDateFormat === "DMY") return `${d}/${mo}/${y}`;
  if (oazcDateFormat === "MDY") return `${mo}/${d}/${y}`;
  if (oazcDateFormat === "YMD") return `${y}-${mo}-${d}`;
  try {
    return new Date(+y, +mo - 1, +d).toLocaleDateString(oazcDateFormat === "system" ? undefined : oazcLang, { year: "numeric", month: "2-digit", day: "2-digit" });
  } catch (_) { return ymd; }
}
function oazcLookup(text) {
  if (window.overkizAtlanticZoneControlCardsPseudo) return `⟦${text}⟧`; // test aid: shows what is (not) translatable
  const own = window.overkizAtlanticZoneControlCardsTranslations || {};
  for (const lang of [oazcLang, oazcLang.split("-")[0]])
    for (const set of [own, OAZC_TRANSLATIONS]) {
      const t = set[lang] && set[lang][text];
      if (typeof t === "string" && t) return t;
    }
  return text;
}
function oazcFill(t, vars) { return vars ? t.replace(/\{(\d+)\}/g, (m, i) => (vars[i] === undefined || vars[i] === null ? "" : vars[i])) : t; }
function tr(text, vars) { return oazcFill(oazcLookup(text), vars); }
// for an HTML attribute value: the translated text is escaped, the values are inserted as they are
function tra(text, vars) {
  return oazcFill(oazcLookup(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), vars);
}
{
/*
 * overkiz-atlantic-zone-control-settings-card ("Atlantic Zone Control Settings") - one card for an Atlantic Pass APC Zone Control (Overkiz, with the local patch:
 * time programmes, zone settings, override and holiday services).
 *
 *   type: custom:overkiz-atlantic-zone-control-settings-card
 *   entity: climate.zone_control            # the zone control (main component)
 *   zones:                                  # optional; default = every climate with active_heating_time_program
 *     - climate.zone_control_living
 *     - entity: climate.zone_control_child1
 *       name: Child 1
 *   title: Zone Control                     # optional
 *   show_icon: true                         # optional, thermostat icon before the title
 *   look: material                          # optional: filled controls without outlines or separator lines, 40 px high (Material themes)
 *   default_view: week                      # optional, programme editor: week (default) | list
 *   save_delay: 2                           # optional, seconds between cloud calls while saving
 *   time_programs_action: true              # optional; false = read the programmes from the time_programs attribute (local patch) even
 *                                           # when the integration has the overkiz.get_time_programs action
 *   system_mode_action: climate             # optional; overkiz = the local patch's overkiz.set_system_mode instead of climate.set_hvac_mode
 *   zone_entities: true                     # optional; false = never use the zones' number / select / switch entities (programme, comfort /
 *                                           # eco temperatures, heating / cooling on-off, override end), always the climate attributes and the
 *                                           # batched overkiz.set_zone_settings
 *   fill_strength: 100                      # optional, 0-100: % of the colour in fills, the rest is white (pastel); 100 = full colour
 *   fill_text: "rgba(0,0,0,.8)"             # optional, text colour on filled items
 *   colors:                                 # optional; HA colour names (primary, accent, red, deep-orange...) or CSS
 *     heating: ...  cooling: ...  drying: ...  pending: ...  sent: ...  error: ...  away: ...  now: ... (time line in the week chart)   (heating/cooling = current_heating/current_cooling)
 * All options can also be set in the dashboard's visual card editor.
 *
 * Every edit stays in this browser tab until Save; Save sends one service call per changed programme,
 * per changed zone and for the holiday, one after the other (the Atlantic cloud is rate limited), and
 * stops at the first error. Controls are plain HTML styled with the theme's CSS variables (no HA-internal
 * elements). Source: src/settings-card.js; distributed with the thermostat card in one file, overkiz-atlantic-overkiz-atlantic-zone-control-settings-cards.js (build.sh).
 */
const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const PROGRAMS = ["1", "2", "3", "4"];
// zone settings that the integration may expose as entities: [domain, Overkiz state name (end of the unique id)]
const ZONE_ENTITIES = {
  program: ["select", "core:ActiveHeatingTimeProgramState"],
  program_cooling: ["select", "core:ActiveCoolingTimeProgramState"],
  comfort_heating: ["number", "core:ComfortHeatingTargetTemperatureState"],
  eco_heating: ["number", "core:EcoHeatingTargetTemperatureState"],
  comfort_cooling: ["number", "core:ComfortCoolingTargetTemperatureState"],
  eco_cooling: ["number", "core:EcoCoolingTargetTemperatureState"],
  heating_on: ["switch", "core:HeatingOnOffState"],
  cooling_on: ["switch", "core:CoolingOnOffState"],
  derogation: ["switch", "core:DerogationOnOffState"],
};
const MAX_WINDOWS = 3;
const DAY_END = 1439; // 23:59: the controller accepts it (tested 2026-12-18 on P3); "24:00" is not a valid time
const STEP_MIN = 15;
const LONG_PRESS_MS = 450;
// Material Design Icons (Apache 2.0) used by HA's own alerts, inlined (no HA-internal elements)
const ALERT_ICONS = {
  info: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",
  warn: "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16",
  err: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z",
};
const TARGET_KINDS = { comfort: "C", eco: "E", manual: "M", override: "T", holiday: "H", drying: "D", off: "O" };
// what a kind letter stands for (legend, tooltips)
const KIND_WORDS = { override: "override", drying: "dry" };
// mdi:thermostat (Material Design Icons, Apache 2.0), inlined so the card needs no HA-internal icon element
// mdi: thermostat-auto, fire, snowflake, power, close, check, calendar-week, format-list-bulleted (as in the thermostat card)
const BTN_ICONS = {
  show: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z", // eye-outline
  hide: "M2,5.27L3.28,4L20,20.72L18.73,22L15.65,18.92C14.5,19.3 13.28,19.5 12,19.5C7,19.5 2.73,16.39 1,12C1.69,10.24 2.79,8.69 4.19,7.46L2,5.27M12,9A3,3 0 0,1 15,12C15,12.35 14.94,12.69 14.83,13L11,9.17C11.31,9.06 11.65,9 12,9M12,4.5C17,4.5 21.27,7.61 23,12C22.18,14.08 20.79,15.88 19,17.19L17.58,15.76C18.94,14.82 20.06,13.54 20.82,12C19.17,8.64 15.76,6.5 12,6.5C10.91,6.5 9.84,6.68 8.84,7L7.3,5.47C8.74,4.85 10.33,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C12.69,17.5 13.37,17.43 14,17.29L11.72,15C10.29,14.85 9.15,13.71 9,12.28L5.6,8.87C4.61,9.72 3.78,10.78 3.18,12Z", // eye-off-outline
  schedule: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", // clock-outline
  override: "M6,2H18V8H18V8L14,12L18,16V16H18V22H6V16H6V16L10,12L6,8V8H6V2M16,16.5L12,12.5L8,16.5V20H16V16.5M12,11.5L16,7.5V4H8V7.5L12,11.5M10,6H14V6.75L12,8.75L10,6.75V6Z", // timer-sand
  manual: "M21 7C21 5.62 19.88 4.5 18.5 4.5C18.33 4.5 18.16 4.5 18 4.55V4C18 2.62 16.88 1.5 15.5 1.5C15.27 1.5 15.04 1.53 14.83 1.59C14.46 .66 13.56 0 12.5 0C11.27 0 10.25 .89 10.04 2.06C9.87 2 9.69 2 9.5 2C8.12 2 7 3.12 7 4.5V10.39C6.66 10.08 6.24 9.85 5.78 9.73L5 9.5C4.18 9.29 3.31 9.61 2.82 10.35C2.44 10.92 2.42 11.66 2.67 12.3L5.23 18.73C6.5 21.91 9.57 24 13 24C17.42 24 21 20.42 21 16V7M19 16C19 19.31 16.31 22 13 22C10.39 22 8.05 20.41 7.09 18L4.5 11.45L5 11.59C5.5 11.71 5.85 12.05 6 12.5L7 15H9V4.5C9 4.22 9.22 4 9.5 4S10 4.22 10 4.5V12H12V2.5C12 2.22 12.22 2 12.5 2S13 2.22 13 2.5V12H15V4C15 3.72 15.22 3.5 15.5 3.5S16 3.72 16 4V12H18V7C18 6.72 18.22 6.5 18.5 6.5S19 6.72 19 7V16Z", // hand-back-right-outline
  zoff: "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4M9,9V15H15V9", // stop-circle-outline
  auto: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z",
  heating: "M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z",
  cooling: "M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z",
  drying: "M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z", // water-percent, the icon Home Assistant uses for the dry mode
  power: "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13",
  cancel: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
  apply: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z",
  week: "M6 1H8V3H16V1H18V3H19C20.11 3 21 3.9 21 5V19C21 20.11 20.11 21 19 21H5C3.89 21 3 20.1 3 19V5C3 3.89 3.89 3 5 3H6V1M5 8V19H19V8H5M7 10H17V12H7V10Z",
  list: "M7,5H21V7H7V5M7,13V11H21V13H7M4,4.5A1.5,1.5 0 0,1 5.5,6A1.5,1.5 0 0,1 4,7.5A1.5,1.5 0 0,1 2.5,6A1.5,1.5 0 0,1 4,4.5M4,10.5A1.5,1.5 0 0,1 5.5,12A1.5,1.5 0 0,1 4,13.5A1.5,1.5 0 0,1 2.5,12A1.5,1.5 0 0,1 4,10.5M7,19V17H21V19H7M4,16.5A1.5,1.5 0 0,1 5.5,18A1.5,1.5 0 0,1 4,19.5A1.5,1.5 0 0,1 2.5,18A1.5,1.5 0 0,1 4,16.5Z",
};
const bi = (k) => `<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><path d="${BTN_ICONS[k]}"/></svg>`;
const ICON_THERMOSTAT = "M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";
const SENT_TIMEOUT_MS = 5 * 60 * 1000;
const TEMP_FIELDS = {
  heating: { comfort: "comfort_heating", eco: "eco_heating" },
  cooling: { comfort: "comfort_cooling", eco: "eco_cooling" },
};

// a theme can set these for the cards only: --overkiz-atlantic-zone-control-<name>-color (heating, cooling, drying, pending, sent, error, away, now)
const DEFAULT_COLORS = {
  current_heating: "var(--overkiz-atlantic-zone-control-heating-color, var(--state-climate-heat-color, #ff8100))",
  current_cooling: "var(--overkiz-atlantic-zone-control-cooling-color, var(--state-climate-cool-color, #2b9af9))",
  // not the theme's --state-climate-dry-color: that one is an orange close to heating
  drying: "var(--overkiz-atlantic-zone-control-drying-color, #009688)",
  pending: "var(--overkiz-atlantic-zone-control-pending-color, var(--warning-color, #ffa600))",
  sent: "var(--overkiz-atlantic-zone-control-sent-color, var(--info-color, #039be5))",
  error: "var(--overkiz-atlantic-zone-control-error-color, var(--error-color, #db4437))",
  away: "var(--overkiz-atlantic-zone-control-away-color, var(--state-unavailable-color, var(--disabled-text-color, #9e9e9e)))", // --disabled-color is black in some themes
  now: "var(--overkiz-atlantic-zone-control-now-color, var(--primary-color, #03a9f4))",
};

// Unsaved edits per zone control, kept for the life of the browser tab (survive view switches).
const STORE_KEY = "zone-control-card-edits";
const STORE = (window.__zoneControlEdits = window.__zoneControlEdits || (() => {
  try { return JSON.parse(sessionStorage.getItem(STORE_KEY) || "{}"); } catch (e) { return {}; }
})());
function persistStore() {
  try { sessionStorage.setItem(STORE_KEY, JSON.stringify(STORE)); } catch (e) { /* private mode: in memory only */ }
}

const fmt = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
const toMin = (t) => {
  const m = String(t).match(/^(\d{1,2}):(\d{2})/);
  return m ? +m[1] * 60 + +m[2] : NaN;
};
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const num = (v) => (v === null || v === undefined || v === "" || isNaN(+v) ? null : +v);
const t1 = (v) => oazcTemp(v); // one decimal, the profile's decimal separator
const half = (v) => Math.round(v * 2) / 2;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function color(value) {
  if (!value) return null;
  return /^[a-z][a-z-]*$/.test(value) && !["transparent", "currentcolor", "inherit"].includes(value)
    ? `var(--${value}-color, ${value})`
    : value;
}

function parseText(text) {
  const out = [];
  let ok = true;
  for (const part of String(text || "").split(",")) {
    if (!part.trim()) continue;
    const m = part.trim().match(/^(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})$/);
    if (!m) { ok = false; continue; }
    const s = +m[1] * 60 + +m[2];
    const e = +m[3] * 60 + +m[4];
    if (e > s && e <= 1439) out.push({ s, e }); else ok = false;
  }
  out.sort((a, b) => a.s - b.s);
  for (let i = 1; i < out.length; i++) if (out[i].s < out[i - 1].e) ok = false;
  if (out.length > MAX_WINDOWS) ok = false;
  return { list: out, ok };
}
const toText = (list) => list.map((w) => `${fmt(w.s)}-${fmt(w.e)}`).join(", ");
const sameList = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// local "YYYY-MM-DDTHH:MM" for <input type=datetime-local>
function localInput(date) {
  if (!date) return "";
  const d = new Date(date);
  if (isNaN(d)) return "";
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

class ZoneControlCard extends HTMLElement {
  static getConfigElement() { return document.createElement("overkiz-atlantic-zone-control-settings-card-editor"); }

  static getStubConfig(hass) {
    const main = Object.keys(hass.states).find((e) => e.startsWith("climate.") && hass.states[e].attributes.time_programs);
    return { entity: main || "climate.zone_control" };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("overkiz-atlantic-zone-control-settings-card: 'entity' (the zone control climate) is required");
    this._cfg = { save_delay: 2, ...config }; // no title = the default one, in the user's language
    if (config.look === "material") this.setAttribute("look", "material"); else this.removeAttribute("look");
    const c = { ...DEFAULT_COLORS };
    const user = config.colors || {};
    if (user.current) c.current_heating = c.current_cooling = color(user.current);
    if (user.heating) c.current_heating = color(user.heating);
    if (user.cooling) c.current_cooling = color(user.cooling);
    for (const k of Object.keys(DEFAULT_COLORS)) if (user[k]) c[k] = color(user[k]);
    this._colors = c;
    const fs = Number(config.fill_strength);
    this._fill = Number.isFinite(fs) ? Math.max(0, Math.min(100, fs)) : 100;
    this._fillText = config.fill_text || "rgba(0, 0, 0, 0.8)";
    this._program = this._program || "1";
    // undefined = automatic (List on narrow cards); set once the user picks Week or List
    if (this._cfg.default_view === "list") this._textMode = this._textMode ?? true;
    else if (this._cfg.default_view === "week") this._textMode = this._textMode ?? false;
    this._sent = this._sent || {};
    this._status = this._status || null;
    this._renderKey = null;
    if (this.shadowRoot) this._render(true);
  }

  getCardSize() { return 14; }
  getGridOptions() { return { columns: "full", rows: "auto" }; }

  get _edits() {
    const k = this._cfg.entity;
    return (STORE[k] = STORE[k] || { programs: {}, zones: {}, absence: null });
  }

  set hass(hass) {
    this._hass = hass;
    oazcSetLanguage(hass);
    if (!this.shadowRoot) this._build();
    if (this._drag) return;
    this._render(false);
  }

  connectedCallback() {
    this._unload = (ev) => { if (this._pendingCount() > 0) { ev.preventDefault(); ev.returnValue = ""; } };
    window.addEventListener("beforeunload", this._unload);
    // a tap anywhere outside the card closes the override popup
    this._outside = (ev) => { if ((this._ovrOpen || this._tpOpen) && !ev.composedPath().includes(this)) { this._ovrOpen = null; this._tpOpen = null; this._render(true); } };
    document.addEventListener("pointerdown", this._outside, true);
    // Escape closes the popup wherever the focus is (a re-render moves focus out of the card)
    this._esc = (ev) => {
      if (ev.key !== "Escape" || !(this._ovrOpen || this._tpOpen)) return;
      const sel = this._ovrOpen ? `.ovr-wide .ovr-btn[data-z="${CSS.escape(this._ovrOpen)}"]`
        : `.tchip[data-tp="${CSS.escape(this._tpOpen)}"]`;
      this._ovrOpen = null;
      this._tpOpen = null;
      this._render(true);
      const btn = this.shadowRoot.querySelector(sel);
      if (btn) btn.focus();
    };
    document.addEventListener("keydown", this._esc, true);
  }
  disconnectedCallback() {
    window.removeEventListener("beforeunload", this._unload);
    document.removeEventListener("pointerdown", this._outside, true);
    document.removeEventListener("keydown", this._esc, true);
  }

  // ------------------------------------------------------------------ data

  get _main() { return this._hass && this._hass.states[this._cfg.entity]; }

  _zones() {
    const hass = this._hass;
    let list = this._cfg.zones;
    if (!list) {
      list = Object.keys(hass.states)
        .filter((e) => e.startsWith("climate.") && e !== this._cfg.entity && hass.states[e].attributes.active_heating_time_program !== undefined)
        .sort((a, b) => String(hass.states[a].attributes.friendly_name).localeCompare(String(hass.states[b].attributes.friendly_name)));
    }
    return list
      .map((z) => (typeof z === "string" ? { entity: z } : z))
      .filter((z) => hass.states[z.entity])
      .map((z) => {
        const st = hass.states[z.entity];
        return { ...z, st, a: st.attributes, name: z.name || st.attributes.friendly_name || z.entity };
      });
  }

  _mode() {
    const op = this._main && this._main.attributes.operating_mode;
    return op === "cooling" ? "cooling" : op === "heating" ? "heating" : op || null;
  }

  _tempView() { return this._view || (this._mode() === "cooling" ? "cooling" : "heating"); }

  // The time programmes: from the integration's get_time_programs action when it exists (read again when the zone
  // control changes, after a save and once a minute), else from the time_programs attribute of the local patch.
  _progs() {
    const attr = this._main && this._main.attributes.time_programs;
    const svc = this._hass.services && this._hass.services.overkiz;
    if (this._cfg.time_programs_action === false || !svc || !svc.get_time_programs) return attr || null;
    const stamp = `${this._main ? this._main.last_updated : ""}|${Math.floor(Date.now() / 60000)}|${this._tpForce || 0}`;
    if (stamp !== this._tpStamp && !this._tpLoading && this._main) {
      this._tpStamp = stamp;
      this._tpLoading = true;
      this._hass.callWS({ type: "call_service", domain: "overkiz", service: "get_time_programs", target: { entity_id: this._cfg.entity }, return_response: true })
        .then((r) => {
          const res = r && r.response && r.response[this._cfg.entity];
          if (res && res.time_programs) { this._tp = res.time_programs; this._tpFailed = false; } else this._tpFailed = true;
        })
        .catch(() => { this._tpFailed = true; })
        .finally(() => { this._tpLoading = false; this._render(false); });
    }
    return this._tp || (this._tpFailed ? attr : null) || null;
  }

  _devWindows(p, day) {
    const progs = this._progs() || {};
    return ((progs[p] || {})[day] || [])
      .map((w) => ({ s: toMin(w.start), e: toMin(w.end) }))
      .filter((w) => !isNaN(w.s) && !isNaN(w.e) && w.e > w.s)
      .sort((a, b) => a.s - b.s);
  }

  _windows(p, day) {
    const e = this._edits.programs[p];
    return e && e[day] ? e[day].map((w) => ({ ...w })) : this._devWindows(p, day);
  }

  _setWindows(p, day, list) {
    const progs = this._edits.programs;
    progs[p] = progs[p] || {};
    const clean = [...list].sort((a, b) => a.s - b.s);
    if (sameList(clean, this._devWindows(p, day))) delete progs[p][day];
    else progs[p][day] = clean;
    if (!Object.keys(progs[p]).length) delete progs[p];
  }

  // The zone's own number / select entity for a setting, when the integration provides one; null = use the
  // climate attribute and the batched Overkiz action. Matched through the entity registry: the zone climate's
  // unique id is the device URL and its setting entities are "<device URL>-<state name>" (all zones can share
  // one HA device, so the device alone does not tell them apart).
  _loadZoneEnts() {
    if (this._zoneEnts || this._zoneEntsLoading || this._cfg.zone_entities === false) return;
    this._zoneEntsLoading = true;
    this._hass.callWS({ type: "config/entity_registry/list" }).then((list) => {
      const byId = {};
      for (const e of list) if (e.platform === "overkiz") byId[e.entity_id] = e.unique_id;
      const map = {};
      for (const [climate, uid] of Object.entries(byId)) {
        if (!climate.startsWith("climate.")) continue;
        for (const [id, u] of Object.entries(byId)) {
          if (!u.startsWith(uid + "-")) continue;
          for (const [field, def] of Object.entries(ZONE_ENTITIES))
            if (id.startsWith(def[0] + ".") && u === `${uid}-${def[1]}`) map[`${climate}|${field}`] = id;
        }
      }
      this._zoneEnts = map;
      this._render(true);
    }).catch(() => { this._zoneEnts = {}; }).finally(() => { this._zoneEntsLoading = false; });
  }

  _zoneEnt(z, field) {
    if (this._cfg.zone_entities === false) return null;
    if (!this._zoneEnts) { this._loadZoneEnts(); return null; }
    const id = this._zoneEnts[`${z.entity}|${field}`];
    const st = id && this._hass.states[id];
    return st && st.state !== "unavailable" && st.state !== "unknown" ? id : null;
  }

  _zoneDev(z, field) {
    const a = z.a;
    const ent = this._zoneEnt(z, field);
    if (ent) {
      const v = this._hass.states[ent].state;
      if (field === "heating_on" || field === "cooling_on" || field === "derogation") return v === "on";
      return field === "program" ? String(v) : num(v);
    }
    switch (field) {
      case "program": return a.active_heating_time_program !== undefined ? String(a.active_heating_time_program) : null;
      case "heating_on": return a.heating_on === undefined ? null : a.heating_on;
      case "cooling_on": return a.cooling_on === undefined ? null : a.cooling_on;
      case "comfort_heating": return num(a.comfort_heating_temperature);
      case "eco_heating": return num(a.eco_heating_temperature);
      case "comfort_cooling": return num(a.comfort_cooling_temperature);
      case "eco_cooling": return num(a.eco_cooling_temperature);
      default: return null;
    }
  }

  _zoneEdit(z) { return this._edits.zones[z.entity] || {}; }

  _setZoneEdit(z, field, value) {
    const zs = this._edits.zones;
    const e = (zs[z.entity] = zs[z.entity] || {});
    if (value === undefined || (field !== "derogation_temperature" && field !== "derogation" && value === this._zoneDev(z, field))) delete e[field];
    else e[field] = value;
    if (!Object.keys(e).length) delete zs[z.entity];
  }

  _limits(z, mode) {
    const a = z.a;
    return mode === "cooling"
      ? [num(a.minimum_cooling_temperature) ?? 18, num(a.maximum_cooling_temperature) ?? 27]
      : [num(a.minimum_heating_temperature) ?? 16, num(a.maximum_heating_temperature) ?? 24];
  }

  _absenceDev() {
    const a = (this._main && this._main.attributes) || {};
    return {
      start: a.absence_start || null,
      end: a.absence_end || null,
      temp: num(a.absence_heating_temperature),
      active: !!a.absence_active,
      planned: !!a.absence_planned,
    };
  }

  // the system's mode as the switch shows it: auto (heating/cooling switch on), heating, cooling, drying, off
  _systemDev() {
    const a = (this._main && this._main.attributes) || {};
    if (a.auto_switch === "on") return "auto";
    return { heating: "heating", cooling: "cooling", drying: "drying", stop: "off" }[a.operating_mode] || null;
  }

  _zoneOff(z, mode) {
    const e = this._zoneEdit(z);
    const f = mode === "cooling" ? "cooling_on" : "heating_on";
    const v = e[f] !== undefined ? e[f] : this._zoneDev(z, f);
    return v === false;
  }

  // the zone's next programme change ("13:30 E", "Mon 04:30 C"), from the programme on the heating
  _nextChange(z) {
    if (z.a.derogation === true || this._absenceDev().active || z.a.heating_mode !== "internalScheduling") return "";
    const prog = this._zoneDev(z, "program");
    if (!prog) return "";
    const now = new Date();
    const today = (now.getDay() + 6) % 7;
    const m = now.getHours() * 60 + now.getMinutes();
    for (let k = 0; k < 8; k++) {
      const d = (today + k) % 7;
      for (const w of this._devWindows(prog, DAYS[d])) {
        const day = k === 0 ? "" : `${tr(DAY_LABELS[d])} `;
        if (k === 0 && w.s <= m && m < w.e) return `${day}${fmt(w.e)} ${TARGET_KINDS.eco}`;
        if (k > 0 || w.s > m) return `${day}${fmt(w.s)} ${TARGET_KINDS.comfort}`;
      }
    }
    return "";
  }

  // what the programme says now (comfort/eco) and since when (minutes today), for zones on their programme
  _programmeNow(z) {
    if (z.a.derogation === true || this._absenceDev().active || z.a.heating_mode !== "internalScheduling") return null;
    const prog = this._zoneDev(z, "program");
    if (!prog) return null;
    const now = new Date();
    const m = now.getHours() * 60 + now.getMinutes();
    const list = this._devWindows(prog, DAYS[(now.getDay() + 6) % 7]);
    const inW = list.find((w) => w.s <= m && m < w.e);
    if (inW) return { kind: "comfort", since: inW.s };
    const before = list.filter((w) => w.e <= m).pop();
    return { kind: "eco", since: before ? before.e : 0 };
  }

  _staleTip(z, mode) {
    const p = this._programmeNow(z);
    const kind = this._targetKind(z, mode);
    if (!p || (kind !== "comfort" && kind !== "eco") || p.kind === kind) return "";
    const now = new Date();
    if (now.getHours() * 60 + now.getMinutes() - p.since < 2) return ""; // normal delay right after a change
    return tr("Schedule: {0} since {1}; the heating still reports {2}. The Atlantic cloud may not have reported the switch yet.", [p.kind, fmt(p.since), kind]);
  }

  _pendingCount() {
    const e = this._edits;
    let n = 0;
    for (const p of Object.values(e.programs)) n += Object.keys(p).length;
    for (const z of Object.values(e.zones)) n += Object.keys(z).length;
    if (e.absence) n += 1;
    if (e.system) n += 1;
    return n;
  }

  _absenceError() {
    const ab = this._edits.absence;
    if (!ab || ab.cancel) return null;
    if (!ab.end) return tr("Choose when the holiday ends.");
    const s = ab.start ? new Date(ab.start) : new Date();
    const en = new Date(ab.end);
    if (isNaN(en) || isNaN(s)) return tr("Invalid date.");
    if (en <= s) return tr("The holiday must end after it starts.");
    if (en <= new Date()) return tr("The holiday end is in the past.");
    return null;
  }

  // "sent" markers: what was saved, shown in the sent colour until the device reports it
  _sentState(key, devValue) {
    const s = this._sent[key];
    if (!s) return null;
    if (JSON.stringify(s.value) === JSON.stringify(devValue)) { delete this._sent[key]; return null; }
    if (Date.now() - s.at > SENT_TIMEOUT_MS) { delete this._sent[key]; return "error"; }
    return "sent";
  }

  // ------------------------------------------------------------------ DOM

  _build() {
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${this._css()}</style><ha-card><div class="card"></div></ha-card>`;
    this._el = root.querySelector(".card");
    root.addEventListener("click", (ev) => this._onClick(ev));
    root.addEventListener("change", (ev) => this._onChange(ev));
    root.addEventListener("pointerdown", (ev) => this._onPointerDown(ev));
    root.addEventListener("dblclick", (ev) => this._onDblClick(ev));
    // while a bar is dragged by touch the page must not scroll
    root.addEventListener("touchmove", (ev) => { if (this._drag) ev.preventDefault(); }, { passive: false });
    root.addEventListener("focusout", () => setTimeout(() => { if (this._deferred) this._render(false); }, 0));
  }

  _css() {
    return `
      :host { display: block; }
      ha-card { padding: var(--ha-space-4, 16px); box-sizing: border-box; height: 100%; }
      .card { container-type: inline-size; color: var(--primary-text-color, var(--ha-color-text-primary)); font-size: var(--ha-font-size-m, 14px); }
      .zc { font-family: var(--mdc-typography-font-family, var(--ha-font-family-body, inherit)); --zc-now: ${this._colors.now};
            --zc-bg: var(--card-background-color, var(--ha-card-background, #fff));
            --zc-cur-fill: color-mix(in srgb, var(--zc-cur) ${this._fill}%, #fff);
            --zc-pend-fill: color-mix(in srgb, var(--zc-pend) ${this._fill}%, #fff);
            --zc-fill-text: ${this._fillText};
            --zc-pend: ${this._colors.pending}; --zc-sent: ${this._colors.sent}; --zc-err: ${this._colors.error}; --zc-away: ${this._colors.away}; --zc-dry: ${this._colors.drying}; }
      .zc.heating { --zc-cur: ${this._colors.current_heating}; }
      .zc.cooling { --zc-cur: ${this._colors.current_cooling}; }
      .head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px var(--ha-space-6, 24px); margin-bottom: var(--ha-space-3, 12px);
        padding-bottom: var(--ha-space-3, 12px); border-bottom: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary))); }
      .head + .banners { border-top: 0; margin-top: calc(-1 * var(--ha-space-3, 12px)); }
      .head .tl { display: flex; align-items: center; gap: var(--ha-space-3, 12px); min-width: 0; }
      .sysw { margin-left: auto; display: inline-flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: var(--ha-space-1, 4px) var(--ha-space-2, 8px); font-weight: normal; }
      /* phones: the five system modes would be too wide for one line: own full-width line, 3 + 2 buttons in two rows */
      @container (max-width: 520px) {
        .sysw { margin-left: 0; width: 100%; justify-content: flex-start; }
        .seg.sys { display: grid; grid-template-columns: repeat(6, 1fr); width: 100%; border-radius: var(--ha-border-radius-xl, 16px) !important; }
        .seg.sys button { grid-column: span 2; }
        .seg.sys button:nth-child(n+4) { grid-column: span 3; border-top: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); }
        .seg.sys button:nth-child(4) { border-left: 0; }
        /* the four zone modes: two rows of two */
        .seg.zmodes { display: grid; grid-template-columns: repeat(2, 1fr); width: 100%; border-radius: var(--ha-border-radius-xl, 16px) !important; }
        .seg.zmodes button:nth-child(n+3) { border-top: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); }
        .seg.zmodes button:nth-child(3) { border-left: 0; }
      }
      .sysnow { display: inline-flex; align-items: center; gap: 2px; font-size: var(--ha-font-size-s, 12px); font-weight: 500; }
      .sysnow .bi { width: 16px; height: 16px; }
      .notused { font-size: var(--ha-font-size-s, 12px); color: var(--zc-pend); }
      .head .rt { justify-self: end; }
      .title { font-size: var(--ha-font-size-xl, 20px); font-weight: 500; }
      .logo { width: 28px; height: 28px; fill: var(--primary-text-color, var(--ha-color-text-primary)); flex: none; margin-right: -4px; }
      .chip { border-radius: var(--ha-border-radius-lg, 12px); padding: 3px 10px; font-size: var(--ha-font-size-s, 12px); border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); white-space: nowrap; }
      .chip.cur { background: color-mix(in srgb, var(--zc-cur) 18%, transparent); border-color: var(--zc-cur); }
      .chip.away { background: color-mix(in srgb, var(--zc-away) 30%, transparent); border-color: var(--zc-away); }
      .cols { display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 340px); gap: var(--ha-space-4, 16px) 32px; }
      @container (max-width: 1000px) { .cols { grid-template-columns: minmax(0, 1fr); } }
      .zwrap { container-type: inline-size; min-width: 0; }
      .dot { color: var(--zc-cur); font-size: var(--ha-font-size-xs, 10px); vertical-align: middle; }
      .seg button.sel .dot { color: inherit; }
      h3 { font-size: var(--ha-font-size-l, 16px); font-weight: 500; margin: var(--ha-space-1, 4px) 0 var(--ha-space-2, 8px); display: flex; align-items: center; gap: var(--ha-space-2, 8px); flex-wrap: wrap; }
      h3 .grow { flex: 1; }
      .muted { color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-size: var(--ha-font-size-s, 12px); }
      section { margin-bottom: var(--ha-space-4, 16px); }
      .zc > .zwrap + section, .zc > section + section { border-top: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary))); padding-top: var(--ha-space-3, 12px); }
      button { border-radius: var(--ha-border-radius-pill, 9999px) !important; }
      button { font: inherit; color: var(--primary-text-color, var(--ha-color-text-primary)); background: var(--oazc-tonal, var(--secondary-background-color, rgba(127,127,127,.12)));
               border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); border-radius: var(--ha-border-radius-md, 8px); padding: var(--ha-space-1, 4px) 10px; cursor: pointer; min-height: 32px; }
      button:hover:not(:disabled) { border-color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); }
      button:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid var(--ha-color-focus, var(--primary-color)); outline-offset: 2px; }
      button:disabled { opacity: .45; cursor: default; }
      button.icon { min-width: 30px; padding: 0 6px; font-weight: 600; }
      input { font: inherit; color: var(--primary-text-color, var(--ha-color-text-primary)); background: var(--card-background-color, transparent);
              border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); border-radius: var(--ha-border-radius-md, 8px); padding: var(--ha-space-1, 4px) var(--ha-space-2, 8px); min-height: 32px; box-sizing: border-box; }
      input.bad { border-color: var(--zc-err); }
      .seg { border-radius: var(--ha-border-radius-pill, 9999px) !important; display: inline-flex; border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); overflow: hidden; }
      .seg button { border: 0; border-radius: 0 !important; background: transparent; min-width: 36px; font-size: var(--ha-font-size-m, 14px); font-weight: normal; min-height: 32px; }
      h3 button { font-size: var(--ha-font-size-m, 14px); font-weight: normal; }
      h3 .rt, .foot .rt { margin-left: auto; } /* right-hand switches stay right, also on their own line */
      .seg button:has(.bi) { display: inline-flex; align-items: center; justify-content: center; gap: 4px; }
      .bi { width: 18px; height: 18px; fill: currentColor; flex: none; }
      .seg button + button { border-left: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); }
      .seg button.on { background: var(--zc-cur-fill); color: var(--zc-fill-text); }
      .seg button.sel { background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); color: var(--text-primary-color, var(--ha-color-on-primary-loud, #fff)); }
      /* pending = dashed outline + stripes (distinguishable from "current" even when the colours are close) */
      .pend { outline: 2px dashed var(--zc-pend); outline-offset: -2px;
              background: repeating-linear-gradient(135deg, color-mix(in srgb, var(--zc-pend) 35%, transparent) 0 5px, transparent 5px 10px) !important; }
      .bar.pend { background: repeating-linear-gradient(135deg, var(--zc-pend-fill) 0 6px, color-mix(in srgb, var(--zc-pend-fill) 55%, #fff) 6px 12px) !important; }
      .bar.pend .t { font-weight: 600; }
      .seg button.sel.pend { background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)) !important; outline-width: 3px; }
      .sent { outline: 2px dotted var(--zc-sent); outline-offset: -2px; }
      .err { outline: 2px solid var(--zc-err); outline-offset: -2px; }
      .zones { display: grid; grid-template-columns: minmax(64px, auto) auto auto auto auto auto auto; gap: 6px var(--ha-space-3, 12px); align-items: center; }
      .zones .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
      .zones .kind { font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-weight: 600; margin-left: 2px; }
      .zones .kind.dry { color: var(--zc-dry); }
      .act .ar { display: flex; gap: var(--ha-space-2, 8px); font-size: var(--ha-font-size-m, 14px); padding: 2px 0; align-items: baseline; flex-wrap: wrap; }
      .act .ar .at { color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-variant-numeric: tabular-nums; min-width: 3.2em; }
      .act .ar.bad { color: var(--zc-err); }
      .act .alist { max-height: 360px; overflow-y: auto; }
      .zrow { display: contents; }
      .zrow.zoff > .znow, .zrow.zoff > .target { opacity: .45; } /* schedule, comfort and eco stay editable while off */
      .ovr-btn.zon { display: inline-flex; align-items: center; justify-content: center; gap: 4px; }
      .zmw { position: relative; display: inline-block; }
      .stale { text-decoration: underline dotted var(--zc-pend) 2px; text-underline-offset: 3px; cursor: help; }
      .next { font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-weight: normal; }
      /* same look as HA's own alerts: 12 % tint, 4 px corners, coloured icon, normal text */
      .banner { display: flex; align-items: center; gap: var(--ha-space-2, 8px); padding: var(--ha-space-2, 8px); border-radius: var(--ha-border-radius-sm, 4px); margin: 0 0 var(--ha-space-2, 8px); font-size: var(--ha-font-size-m, 14px);
                color: var(--primary-text-color, var(--ha-color-text-primary)); background: color-mix(in srgb, var(--b) 12%, transparent); }
      .banners { border-top: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary))); border-bottom: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary)));
                 padding: var(--ha-space-3, 12px) 0 var(--ha-space-1, 4px); margin-bottom: var(--ha-space-3, 12px); }
      .banner svg { width: 24px; height: 24px; flex: none; fill: var(--b); }
      .banner.err { --b: var(--error-color, #db4437); } .banner.warn { --b: var(--warning-color, #ffa600); } .banner.info { --b: var(--info-color, #039be5); }
      @media (pointer: coarse) {
        .stepper button, .seg button, .ovr-btn, .tchip, .foot .seg button { min-height: 40px; min-width: 40px; }
        .stepper button { width: 40px; }
      }
      /* 6. an unavailable zone is greyed out like everywhere in Home Assistant */
      .zrow.zna > * { opacity: .45; }
      .klegend { display: flex; gap: var(--ha-space-3, 12px); flex-wrap: wrap; font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); margin-top: 6px; }
      .klegend b { font-weight: 600; }
      .klegend { align-items: baseline; }
      .dashtop { border-top: 1px dashed var(--primary-text-color, var(--ha-color-text-primary)); padding-top: var(--ha-space-2, 8px); margin-top: var(--ha-space-2, 8px); }
      /* an Activity entry: the time stays left, the text wraps beside it */
      .act .ar { flex-wrap: nowrap !important; }
      .act .ar > .tx { flex: 1; min-width: 0; overflow-wrap: anywhere; }
      .act .ar > .muted, .act .ar > .at { flex: none; }
      .klegend { border-top: 1px dashed var(--primary-text-color, var(--ha-color-text-primary)); padding-top: var(--ha-space-2, 8px); margin-top: var(--ha-space-2, 8px); }
      .zones .h { font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
      .zname { font-weight: 500; }
      .tgt-narrow { display: none; }
      .znow { font-size: var(--ha-font-size-m, 14px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); white-space: nowrap; }
      .stepper { display: inline-flex; align-items: center; gap: 2px; }
      .stepper .v { min-width: 38px; text-align: center; padding: var(--ha-space-1, 4px) 2px; border-radius: var(--ha-border-radius-md, 8px); font-variant-numeric: tabular-nums; }
      .stepper button { min-width: 26px; min-height: 26px; padding: 0; }
      .ovr { display: flex; align-items: center; gap: var(--ha-space-1, 4px); flex-wrap: wrap; }
      .v.on-v { background: var(--zc-cur-fill); color: var(--zc-fill-text); }
      .ovr-cell { position: relative; }
      .zlabel { font-weight: 500; }
      .offt { color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
      .ovr-btn.mode { width: auto; min-width: 104px; display: inline-flex; align-items: center; justify-content: center; gap: 4px; padding: var(--ha-space-1, 4px) var(--ha-space-3, 12px); }
      .mdp { min-width: 280px; display: flex; flex-direction: column; gap: var(--ha-space-2, 8px); }
      .mdp .md-t { display: flex; align-items: center; justify-content: space-between; gap: var(--ha-space-2, 8px); }
      .mdp .md-t.dis { opacity: .45; }
      .pop-a .ok { background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); color: var(--text-primary-color, var(--ha-color-on-primary-loud, #fff)); border-color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); }
      .ovr-narrow { display: none; }
      .ovr-btn { width: 64px; padding: var(--ha-space-1, 4px) var(--ha-space-1, 4px); font-variant-numeric: tabular-nums; }
      .ovr-btn.on { background: var(--zc-cur-fill); color: var(--zc-fill-text); }
      /* raised surface: the card colour moved 10 % toward the text colour (lighter on dark themes), a primary-colour frame and a two-layer shadow */
      .pop { position: absolute; z-index: 5; right: 0; top: calc(100% + 4px); min-width: 200px; padding: 10px var(--ha-space-3, 12px); border-radius: var(--ha-border-radius-lg, 12px);
             background: color-mix(in srgb, var(--primary-text-color, #000) 10%, var(--card-background-color, var(--ha-card-background, #fff)));
             border: 2px solid var(--primary-color, var(--ha-color-fill-primary-loud-resting));
             box-shadow: 0 2px 6px rgba(0,0,0,.4), 0 10px 28px rgba(0,0,0,.5); display: flex; flex-direction: column; gap: var(--ha-space-2, 8px); }
      .pop.up { top: auto; bottom: calc(100% + 4px); }
      .tpw { position: relative; display: inline-block; }
      .tchip { font-variant-numeric: tabular-nums; min-width: 62px; }
      .tchip[aria-expanded="true"] { border-color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); }
      .pop.tp { left: 0; right: auto; min-width: 0; width: 252px; }
      .tp-h { display: grid; grid-template-columns: repeat(6, 1fr); gap: var(--ha-space-1, 4px); }
      .tp-m { display: grid; grid-template-columns: repeat(auto-fit, minmax(40px, 1fr)); gap: var(--ha-space-1, 4px); }
      .tp-h button, .tp-m button { padding: var(--ha-space-1, 4px) 0; min-height: 32px; font-variant-numeric: tabular-nums; }
      .tp-h button.cur, .tp-m button.cur { background: var(--zc-cur-fill); color: var(--zc-fill-text); }
      .pop.cal { width: 280px; }
      .cal-h { display: flex; align-items: center; justify-content: space-between; gap: var(--ha-space-2, 8px); }
      .cal-g { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; }
      .cal-g .wd { text-align: center; color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-size: var(--ha-font-size-s, 12px); padding: 2px 0; }
      .cal-g button { padding: 0; min-height: 32px; font-variant-numeric: tabular-nums; }
      .cal-g button.o { opacity: .5; }
      .cal-g button.td { border-color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); }
      .cal-g button.cur { background: var(--zc-cur-fill); color: var(--zc-fill-text); opacity: 1; }
      .tp-w { color: var(--zc-err); font-size: var(--ha-font-size-m, 14px); font-weight: 500; white-space: nowrap; }
      .tp-a .grow { flex: 1; }
      .tp-a { border-top: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); padding-top: var(--ha-space-2, 8px); display: flex; align-items: center; gap: var(--ha-space-2, 8px); }
      .tp-a .tp-ok { background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); color: var(--text-primary-color, var(--ha-color-on-primary-loud, #fff)); border-color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); }
      .pop-t { font-weight: 500; font-size: var(--ha-font-size-m, 14px); }
      .pop-a { display: flex; gap: var(--ha-space-2, 8px); justify-content: flex-end; flex-wrap: wrap; }
      .ovr .tag { font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
      @container (max-width: 700px) {
        .zones { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: var(--ha-space-1, 4px) var(--ha-space-3, 12px); }
        .zones .num.target { display: none; }
        /* room · target · next change: right aligned, wraps between the parts when the line is too short */
        .zones .znow { white-space: normal; text-align: right; line-height: 1.35; }
        .znow .room, .tgt-narrow .nw, .tgt-narrow .next { display: inline-block; white-space: nowrap; }
        .tgt-narrow .next { margin-left: 4px; font-size: inherit; opacity: .65; } /* same size as the line, greyer */
        .ovr-wide { display: none; }
        .ovr-narrow { display: flex; flex: 1; flex-wrap: wrap; align-items: center; justify-content: center; gap: var(--ha-space-2, 8px); }
        .ovr-cell { flex: 1; }
        .zones .cell.wide .ovr-narrow .seg { flex: 1 0 100%; } /* the manual temperature goes on its own line */
        .ovr-narrow button { min-width: 40px; min-height: 40px; }
        .ovr-narrow .stepper button { min-width: 40px; min-height: 40px; }
        .tgt-narrow { display: inline; margin-left: 4px; }
        .zones .h { display: none; }
        .zones .zname { grid-column: 1; }
        /* a thin dashed line in the text colour above every zone */
        .zrow::before { content: ""; grid-column: 1 / -1; border-top: 1px dashed var(--oazc-dash, var(--primary-text-color, var(--ha-color-text-primary))); margin: var(--ha-space-2, 8px) 0 var(--ha-space-1, 4px); }
        /* room, target and next change on the zone name's line: right-aligned, may reach into the name's column */
        /* at most 2/3 of the width; wraps between its parts (room, target, next change), right aligned */
        .zones .znow { grid-column: 2; display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: baseline; column-gap: 4px; white-space: normal; min-width: 0; }
        .zones .znow .tgt-narrow { display: contents; }
        .zones .zname { overflow-wrap: anywhere; }
        .zones .zname { align-self: baseline; }
        .zones .cell.wide { grid-column: 1 / -1; display: flex; align-items: center; gap: var(--ha-space-2, 8px); }
        .zones .cell[data-lbl]::before { content: attr(data-lbl); font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); min-width: 64px; }
        /* Schedule, Comfort and Eco: one line each, label left, control right */
        .zones .stepper.cell { grid-column: 1 / -1; display: flex; align-items: center; justify-content: flex-end; }
        .zones .stepper.cell::before { margin-right: auto; }
        .zones .cell.wide .seg { flex: 1; } .zones .cell.wide .seg button { flex: 1; }
        .zones .cell.wide[data-lbl] .seg { flex: 0 0 auto; margin-left: auto; }
        .zones .cell.wide[data-lbl] .seg button { flex: 0 0 auto; min-width: 44px; }
      }
      .hol { display: flex; flex-wrap: wrap; gap: var(--ha-space-2, 8px) 22px; align-items: center; }
      .hol .hf { display: inline-flex; align-items: center; gap: var(--ha-space-2, 8px); }
      .hol .lbl { min-width: 2.6em; } /* From and To equally wide, so they line up when the row wraps */
      .hol .dt { display: inline-flex; gap: var(--ha-space-1, 4px); padding: 2px; border-radius: var(--ha-border-radius-lg, 12px); }
      .hol .dt.bad { outline: 2px solid var(--zc-err); }
      .hol .dt { position: relative; }
      .dchip { min-width: 104px; }
      .dhid { position: absolute; left: 0; bottom: 0; width: 1px; height: 1px; min-height: 0; padding: 0; border: 0; opacity: 0; pointer-events: none; }
      .hol select { font: inherit; color: var(--primary-text-color, var(--ha-color-text-primary)); background: var(--card-background-color, transparent);
        border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); border-radius: var(--ha-border-radius-md, 8px); padding: var(--ha-space-1, 4px) 6px; min-height: 32px; font-variant-numeric: tabular-nums; }
      .hol .row { display: flex; gap: var(--ha-space-2, 8px); align-items: center; flex-wrap: wrap; }
      .msg { font-size: var(--ha-font-size-m, 14px); margin-top: 6px; }
      .msg.err { outline: none; color: var(--zc-err); }
      .wk { display: flex; gap: 3px; }
      .axis { position: relative; width: 22px; color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-size: var(--ha-font-size-xs, 10px); }
      .axis span { position: absolute; transform: translateY(-50%); }
      .day { flex: 1; text-align: center; font-size: var(--ha-font-size-s, 12px); min-width: 0; }
      .col { position: relative; margin-top: 2px; background: color-mix(in srgb, var(--primary-text-color, var(--ha-color-text-primary)) 7%, transparent); border-radius: var(--ha-border-radius-sm, 4px);
             overflow: hidden; cursor: crosshair; user-select: none; -webkit-user-select: none; touch-action: pan-y; -webkit-touch-callout: none; }
      .col:has(.bar.sel) { overflow: visible; }
      .bar.sel { overflow: visible; touch-action: none; z-index: 4; outline: 2px solid var(--primary-color, var(--ha-color-fill-primary-loud-resting)); outline-offset: 1px; }
      .grip { position: absolute; left: 50%; width: 40px; height: 24px; margin-left: -20px; border-radius: var(--ha-border-radius-lg, 12px); z-index: 5; touch-action: none;
              background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); box-shadow: 0 1px 4px rgba(0,0,0,.4); }
      .grip::after { content: ""; position: absolute; left: 12px; right: 12px; top: 11px; height: 2px; background: var(--text-primary-color, var(--ha-color-on-primary-loud, #fff)); }
      .grip.top { top: -26px; } .grip.bot { bottom: -26px; } /* fully outside: the whole bar stays free for moving */
      /* touch screens: no × on unselected bars (a touch on a short bar hit it by accident); the selected bar
         gets a large × outside, on its right at mid-height, clear of the body and the grips */
      @media (pointer: coarse) {
        .bar:not(.sel) .x { display: none; }
        .bar.sel .x { top: 50%; right: -16px; width: 28px; height: 28px; margin-top: -14px; padding: 0; line-height: 1; font-size: var(--ha-font-size-xl, 20px);
                      display: flex; align-items: center; justify-content: center; border-radius: 50%; z-index: 6;
                      /* same look as the grips */
                      background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); color: var(--text-primary-color, var(--ha-color-on-primary-loud, #fff)); box-shadow: 0 1px 4px rgba(0,0,0,.4); }
      }
      .col.arming { outline: 2px solid var(--primary-color, var(--ha-color-fill-primary-loud-resting)); outline-offset: -2px; transition: outline-color .45s; }
      .now { position: absolute; left: 0; right: 0; height: 0; border-top: 2px dashed var(--zc-now); z-index: 2; pointer-events: none; }
      .day.today > div:first-child { font-weight: 600; }
      .grid { position: absolute; left: 0; right: 0; height: 1px; background: var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); pointer-events: none; }
      .bar { position: absolute; left: 2px; right: 2px; background: var(--zc-cur-fill); border-radius: var(--ha-border-radius-sm, 4px); cursor: grab; box-sizing: border-box;
             overflow: hidden; color: var(--zc-fill-text); }
      .bar.drag { opacity: .85; cursor: grabbing; }
      .bar .t { position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%); font-size: var(--ha-font-size-s, 12px); line-height: 1.15; pointer-events: none; }
      @container (max-width: 700px) { .bar .t { font-size: var(--ha-font-size-xs, 10px); line-height: 1.1; } }
      .bar .x { position: absolute; top: 1px; right: 1px; width: 16px; height: 16px; line-height: 15px; font-size: var(--ha-font-size-m, 14px); font-weight: 600;
                cursor: pointer; z-index: 3; border-radius: var(--ha-border-radius-md, 8px); }
      .bar .x:hover { background: rgba(0,0,0,.2); }
      .bar .hd { position: absolute; left: 0; right: 0; height: 8px; cursor: ns-resize; }
      .bar .hd.top { top: 0; } .bar .hd.bot { bottom: 0; }
      .tg { display: grid; grid-template-columns: 40px repeat(3, auto); gap: 6px 14px; align-items: center; justify-content: start; }
      .tfoot { display: flex; gap: var(--ha-space-2, 8px); align-items: center; flex-wrap: wrap; margin-top: var(--ha-space-2, 8px); }
      .tfoot .grow { flex: 1; }
      .tfoot button { white-space: nowrap; padding: var(--ha-space-1, 4px) var(--ha-space-2, 8px); }
      .tfoot .copy { display: inline-flex; gap: 6px; align-items: center; flex-wrap: nowrap; margin-left: auto; }
      .tg .win { display: inline-flex; align-items: center; gap: var(--ha-space-1, 4px); padding: 2px var(--ha-space-1, 4px); border-radius: var(--ha-border-radius-md, 8px); }
      .tg select { font: inherit; color: var(--primary-text-color, var(--ha-color-text-primary)); background: var(--card-background-color, transparent);
        border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); border-radius: var(--ha-border-radius-md, 8px); padding: var(--ha-space-1, 4px) 6px; min-height: 32px; font-variant-numeric: tabular-nums; }
      .tg select.bad { border-color: var(--zc-err); }
      .tg .add { min-width: 34px; justify-self: start; }
      @container (max-width: 760px) { .tg { grid-template-columns: 40px minmax(0, 1fr); } .tg .win, .tg .add { grid-column: 2; justify-self: start; } .tg > span:empty { display: none; } }
      .foot { display: flex; gap: 10px; align-items: center; justify-content: flex-end; flex-wrap: wrap; border-top: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary)));
              padding-top: var(--ha-space-3, 12px); margin-top: var(--ha-space-1, 4px); }
      .foot .grow { flex: 1; font-size: var(--ha-font-size-m, 14px); }
      @container (max-width: 560px) { .foot .grow { flex-basis: 100%; } } /* phones: legend + message on their own line, buttons below */
      .foot .seg button { min-width: 80px; }
      .legend { display: flex; gap: var(--ha-space-3, 12px); flex-wrap: wrap; font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); margin-bottom: var(--ha-space-1, 4px); }
      .legend i { display: inline-block; width: 18px; height: 10px; border-radius: var(--ha-border-radius-sm, 4px); vertical-align: middle; margin-right: 4px; }
      .loading { padding: var(--ha-space-6, 24px); text-align: center; color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
    
      /* look: material = filled shapes without outlines or separator lines, 40 px controls (for Material themes) */
      :host([look="material"]) { --oazc-line: transparent;
        --oazc-tonal: color-mix(in srgb, var(--primary-text-color, #888) 9%, transparent); }
      :host([look="material"]) .seg { background: var(--oazc-tonal); border-color: transparent; }
      :host([look="material"]) .seg button { border-radius: var(--ha-border-radius-pill, 9999px) !important; }
      :host([look="material"]) .seg button:not(.on):not(.sel):not(.pend):not(.sent) { background: transparent; }
      :host([look="material"]) button:hover:not(:disabled) { border-color: transparent; filter: brightness(1.12); }
      :host([look="material"]) button { transition: transform 80ms ease-out, filter 120ms ease-out; }
      :host([look="material"]) button:active:not(:disabled) { transform: scale(.96); filter: brightness(1.3); }
      @media (prefers-reduced-motion: reduce) { :host([look="material"]) button { transition: none; } :host([look="material"]) button:active:not(:disabled) { transform: none; } }
      :host([look="material"]) input, :host([look="material"]) select { background: var(--oazc-tonal); border-color: transparent; border-radius: var(--ha-border-radius-lg, 12px); }
      :host([look="material"]) .stepper button, :host([look="material"]) .seg button, :host([look="material"]) .ovr-btn,
      :host([look="material"]) .tchip, :host([look="material"]) .foot .seg button { min-height: 40px; min-width: 40px; }
      :host([look="material"]) .stepper button { width: 40px; }
      :host([look="material"]) .pop { border-radius: min(var(--ha-card-border-radius, 16px), 28px); padding: var(--ha-space-4, 16px); }
      :host([look="material"]) .zc > .zwrap + section, :host([look="material"]) .zc > section + section { margin-top: var(--ha-space-2, 8px); }
    `;
  }

  _render(force) {
    if (!this._hass || !this._el) return;
    const zones = this._zones();
    const key = JSON.stringify([
      this._main && this._main.attributes, this._main && this._main.state, this._tp,
      zones.map((z) => [z.st.state, z.a, ...Object.keys(ZONE_ENTITIES).map((f) => { const id = this._zoneEnts && this._zoneEnts[`${z.entity}|${f}`]; return id && this._hass.states[id] ? this._hass.states[id].state : null; })]), this._edits, this._program, this._isList(), this._view,
      this._status, Object.keys(this._sent), this._saving, Math.floor(Date.now() / 60000), this._ovrStart, this._sel, this._act && [this._act.at, this._act.open, this._act.days, this._act.busy, this._act.items && this._act.items.length], this._hass.language, this._ovrOpen, this._tpOpen, this._tpWarn,
    ]);
    persistStore(); // every edit ends in a render
    if (!force && key === this._renderKey) return;
    // do not rebuild while someone types in a field of this card
    const active = this.shadowRoot.activeElement;
    if (!force && active && ((active.tagName === "INPUT" && active.type !== "button") || active.tagName === "SELECT")) { this._deferred = true; return; }
    this._renderKey = key;
    this._deferred = false;

    if (!this._main || !this._progs() || !zones.length) {
      this._el.innerHTML = `<div class="loading">${this._main ? tr("Loading data from the heating…") : tr("Entity {0} not found", [esc(this._cfg.entity)])}</div>`;
      return;
    }
    const mode = this._mode();
    const view = this._tempView();
    const ab = this._absenceDev();
    const chips = this._systemSwitch();
    this._el.innerHTML = `
      <div class="zc ${view}">
        <div class="head"><div class="tl">${this._cfg.show_icon === false ? "" : `<svg class="logo" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON_THERMOSTAT}"/></svg>`}<div class="title">${esc(this._cfg.title ?? tr("Atlantic Zone Control Settings"))}</div></div>${chips}
        </div>
        ${this._bannersHtml(zones, ab)}
        <div class="zwrap">${this._zonesHtml(zones, view, mode)}</div>
        ${this._editorHtml(zones)}
        ${this._holidayHtml(ab)}
        ${this._activityHtml()}
        ${this._footHtml()}
      </div>`;
    if (!this._isList()) this._renderWeek();
    for (const pop of this.shadowRoot.querySelectorAll(".pop")) {
      if (!pop.offsetParent) continue; // hidden layout variant
      const r = pop.getBoundingClientRect();
      if (r.bottom > window.innerHeight - 8 && r.top - r.height > 60) pop.classList.add("up");
      const card = this._el.getBoundingClientRect();
      if (r.right > card.right) pop.style.transform = `translateX(${card.right - r.right}px)`;
      else if (r.left < card.left) pop.style.transform = `translateX(${card.left - r.left}px)`;
    }
  }

  // Week chart or List of times: the user's choice, else default_view (Week by default, also on phones:
  // touch editing works by long press + grips)
  _isList() {
    return this._textMode === true;
  }

  _systemSwitch() {
    const dev = this._systemDev();
    const pend = this._edits.system;
    const cur = pend || dev;
    const names = { auto: tr("Auto"), heating: tr("Heat"), cooling: tr("Cool"), drying: tr("Dry"), off: tr("Off") };
    const tips = { auto: tr("Switches between heating and cooling by itself"), heating: tr("Heating only"), cooling: tr("Cooling only"), drying: tr("Drying only"), off: tr("No heating or cooling") };
    // what the switch is for, and in Auto what the system does right now
    const op = this._mode();
    const nowHtml = dev === "auto" && (op === "heating" || op === "cooling")
      ? `<span class="sysnow" style="color: ${this._colors[op === "cooling" ? "current_cooling" : "current_heating"]}" title="${tra("In Auto the system is {0} now", [tr(op)])}">${bi(op)}${tr(op)}</span>` : "";
    return `<span class="sysw"><span class="muted">${tr("System mode")}</span>${nowHtml}<span class="seg sys" role="radiogroup" aria-label="${tra("System mode")}">${Object.keys(names).map((k) =>
      `<button data-act="sys" data-v="${k}" class="${cur === k ? (pend ? "sel pend" : "sel") : ""}" aria-pressed="${cur === k}" title="${tra("System: {0}", [tips[k]])}">${bi(k === "off" ? "power" : k)}${names[k]}</button>`).join("")}</span></span>`;
  }

  // one line per situation that needs attention; nothing when all is normal
  _bannersHtml(zones, ab) {
    const out = [];
    const a = (this._main && this._main.attributes) || {};
    const gone = zones.filter((z) => z.st.state === "unavailable").length;
    if (this._main.state === "unavailable" || gone)
      out.push(["err", tr("The Atlantic cloud is not responding: {0} unavailable, values may be old. Changes can't be saved until it is back.", [this._main.state === "unavailable" ? "the controller" : `${gone} zone${gone > 1 ? "s" : ""}`])]);
    if (num(a.error_code)) out.push(["err", tr("The controller reports error {0}. Check the Cozytouch app or the controller for details.", [a.error_code])]);
    if (this._systemDev() === "off") out.push(["warn", tr("The system is off: no heating or cooling. Choose Auto or Heat above and press Apply to turn it on.")]);
    if (ab.active) out.push(["info", tr("Holiday until {0}: all zones at {1}°.", [this._fmtDate(ab.end), t1(ab.temp)])]);
    else if (ab.planned) out.push(["info", tr("Holiday planned from {0} to {1}.", [this._fmtDate(ab.start), this._fmtDate(ab.end)])]);
    if (!out.length) return "";
    return `<div class="banners">${out.map(([k, t]) => `<div class="banner ${k}" role="alert">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ALERT_ICONS[k]}"/></svg><span>${esc(t)}</span></div>`).join("")}</div>`;
  }

  _modeTitle(m) {
    const running = this._mode() === m;
    const auto = this._main.state === "auto";
    return tr("Show and edit the {0} temperatures.", [tr(m)]) + (running ? tr(" The system is {0} now{1}.", [tr(m), auto ? tr(" (it switches between heating and cooling by itself)") : ""]) : "");
  }

  _modeLabel() {
    const m = this._main;
    const op = m.attributes.operating_mode;
    const names = { heating: tr("Heating"), cooling: tr("Cooling"), drying: tr("Drying"), stop: tr("Off") };
    const label = names[op] || (m.state === "off" ? tr("Off") : m.state);
    return m.state === "auto" ? tr("{0} (auto switch)", [label]) : label;
  }

  _fmtDate(iso) {
    if (!iso) return "–";
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleString(this._hass.language || undefined, { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  }

  _stepper(act, z, field, value, cls, label, extra = "", cell = true) {
    return `<span class="stepper${cell ? " cell" : ""}" ${cell ? `data-lbl="${esc(label)}"` : ""}>
      <button class="icon" data-act="${act}" data-z="${esc(z.entity)}" data-f="${field}" data-d="-0.5" aria-label="${tra("{0} down", [esc(label)])}" ${extra}>−</button>
      <span class="v ${cls}">${t1(value)}°</span>
      <button class="icon" data-act="${act}" data-z="${esc(z.entity)}" data-f="${field}" data-d="0.5" aria-label="${tra("{0} up", [esc(label)])}" ${extra}>+</button></span>`;
  }

  _zonesHtml(zones, view, mode) {
    const f = TEMP_FIELDS[view];
    const rows = zones.map((z) => {
      const e = this._zoneEdit(z);
      const devProg = this._zoneDev(z, "program");
      const sentTarget = this._sent[`${z.entity}|program`];
      const sentProg = this._sentState(`${z.entity}|program`, devProg);
      const progBtns = PROGRAMS.map((p) => {
        let cls;
        if (e.program !== undefined) cls = e.program === p ? "pend" : "";
        else if (sentProg === "sent") cls = sentTarget.value === p ? "sent" : "";
        else cls = devProg === p ? (sentProg === "error" ? "on err" : "on") : "";
        return `<button data-act="prog" data-z="${esc(z.entity)}" data-v="${p}" class="${cls}" aria-pressed="${(e.program ?? devProg) === p}">P${p}</button>`;
      }).join("");
      const temp = (kind) => {
        const field = f[kind];
        const dev = this._zoneDev(z, field);
        const val = e[field] !== undefined ? e[field] : dev;
        const st = e[field] !== undefined ? "pend" : this._sentState(`${z.entity}|${field}`, dev) || "";
        // the label is only shown on phones, where "Comfort" does not fit
        return this._stepper("temp", z, field, val, st === "error" ? "err" : st, kind === "comfort" ? tr("Comfort") : tr("Eco"));
      };
      const off = this._zoneOff(z, mode);
      const onPend = e.heating_on !== undefined || e.cooling_on !== undefined;
      // while the system dries the zones run at their cooling targets, outside the schedule
      const drying = this._mode() === "drying";
      const next = drying || off || this._zoneMode(z, {}) === "off" ? "" : this._nextChange(z);
      const stale = drying || off || this._zoneMode(z, {}) === "off" ? "" : this._staleTip(z, mode);
      // in manual mode the zone aims for the manual temperature; the heating does not put it in the current target
      const tgtKind = drying ? "drying" : this._targetKind(z, mode);
      const tgtVal = `${t1(tgtKind === "override" ? this._overrideBase(z) : z.a.current_target_temperature ?? z.a.target_temp_low)}° ${this._kindBadge(tgtKind)}`;
      // being switched on: the heating has no target for the zone yet (it reports 8)
      const comingOn = !off && this._zoneMode(z, {}) === "off";
      const tgt = off ? this._kindBadge("off") : comingOn ? `<span class="offt">–</span>` : stale ? `<span class="stale" title="${esc(stale)}">${tgtVal}</span>` : tgtVal;
      return `<div class="zrow ${off ? "zoff" : ""} ${z.st.state === "unavailable" ? "zna" : ""}">
        <div class="zname"><span class="zlabel">${esc(z.name)}</span></div>
        <div class="num znow" title="${tra("Room temperature now")}"><span class="room">${t1(z.a.current_temperature)}°</span><span class="tgt-narrow"><span class="nw">${tr("· target")} ${tgt}</span>${next ? ` <span class="next">${next}</span>` : ""}</span></div>
        <div class="num target" title="${tra("What the zone aims for right now")}">${tgt}${next ? `<div class="next" title="${tra("Next schedule change")}">${next}</div>` : ""}</div>
        <div class="cell wide" data-lbl="${tra("Schedule")}"><span class="seg" role="radiogroup" aria-label="${tra("{0} schedule", [esc(z.name)])}">${progBtns}</span></div>
        ${temp("comfort")}
        ${temp("eco")}
        <div class="cell wide nolbl">${this._modeHtml(z, e, mode)}</div></div>`;
    }).join("");
    return `<section>
      <h3>${tr("Zones")} <span class="grow"></span>
          <span class="sysw">${(mode === "heating" || mode === "cooling") && mode !== view ? `<span class="notused" title="${tra("The system is {0} now: the {1} temperatures take effect when it is {2}", [tr(mode), tr(view), tr(view)])}">${tr("not in use now")}</span>` : ""}
          <span class="muted">${tr("Comfort / Eco for")}</span>
          <span class="seg" role="radiogroup" aria-label="${tra("Comfort and eco temperatures shown")}">
            ${["heating", "cooling"].map((m) => `<button data-act="view" data-v="${m}" class="${view === m ? "sel" : ""}" aria-pressed="${view === m}"
              title="${esc(this._modeTitle(m))}">${bi(m)}${m === "heating" ? tr("Heating") : tr("Cooling")}</button>`).join("")}
          </span></span></h3>
      <div class="zones">
        <div class="h">${tr("Zone")}</div><div class="h" title="${tra("Room temperature now")}">${tr("Now")}</div><div class="h" title="${tra("What the zone aims for right now")}">${tr("Target")}</div><div class="h">${tr("Schedule")}</div><div class="h">${tr("Comfort")}</div><div class="h">${tr("Eco")}</div><div class="h">${tr("Mode")}</div>
        ${rows}
      </div>
      <div class="klegend"><span>${tr("Target:")}</span>${Object.entries(TARGET_KINDS).map(([k, l]) => `<span><b>${l}</b> ${tr(KIND_WORDS[k] || k)}</span>`).join("")}<span>${tr("temperatures in °C")}</span></div>
    </section>`;
  }

  // why the zone aims for its target: override, holiday, else comfort/eco by comparing temperatures
  // (the controller's profile is not reliable: a zone can say "stop" while aiming for its eco value)
  _targetKind(z, view) { // view = the system's operating mode (the target belongs to it, not to the shown temperatures)
    if (z.a.derogation === true) return "override";
    if (this._absenceDev().active || z.a.heating_profile === "absence") return "holiday";
    if (this._devManual(z)) return "manual";
    const t = num(z.a.current_target_temperature);
    const f = TEMP_FIELDS[view === "cooling" ? "cooling" : "heating"];
    const c = this._zoneDev(z, f.comfort);
    const e = this._zoneDev(z, f.eco);
    if (t !== null && c !== e) {
      if (t === c) return "comfort";
      if (t === e) return "eco";
    }
    const p = view === "cooling" ? z.a.cooling_profile : z.a.heating_profile;
    return p === "comfort" || p === "eco" ? p : "";
  }

  // when the zone's override began: seen switching on while the card is open, else from HA's history
  // (local, no cloud call; retried a few times because the recorder writes with a delay)
  _overrideStart(z) {
    this._ovrStart = this._ovrStart || {};
    this._ovrSeen = this._ovrSeen || {};
    const on = z.a.derogation === true;
    const wasOff = this._ovrSeen[z.entity] === false;
    this._ovrSeen[z.entity] = on;
    if (!on) { delete this._ovrStart[z.entity]; return null; }
    if (wasOff) this._ovrStart = { ...this._ovrStart, [z.entity]: { t: Date.now() } }; // watched it start
    const known = this._ovrStart[z.entity];
    if (known && known.t) return new Date(known.t);
    if (known && (known.busy || known.tries >= 3)) return null;
    const tries = (known && known.tries) || 0;
    this._ovrStart = { ...this._ovrStart, [z.entity]: { busy: true, tries } };
    const since = new Date(Date.now() - 24 * 3600e3).toISOString();
    this._hass.callWS({ type: "history/history_during_period", start_time: since, entity_ids: [z.entity],
      minimal_response: false, no_attributes: false, significant_changes_only: false })
      .then((res) => {
        let start = null;
        for (const r of (res && res[z.entity]) || []) {
          const d = r.a && r.a.derogation;
          if (d === true && start === null) start = (r.lu || r.lc) * 1000;
          if (d === false) start = null;
        }
        const cur = this._ovrStart[z.entity];
        if (cur && cur.t) return; // seen live meanwhile
        this._ovrStart = { ...this._ovrStart, [z.entity]: start ? { t: start } : { tries: tries + 1 } };
        if (!start && tries + 1 < 3) setTimeout(() => this._render(true), 20000);
        this._render(false);
      })
      .catch(() => { this._ovrStart = { ...this._ovrStart, [z.entity]: { tries: tries + 1 } }; });
    return null;
  }

  _kindBadge(kind) {
    return kind ? `<span class="kind${kind === "drying" ? " dry" : ""}" title="${esc(tr(KIND_WORDS[kind] || kind))}">${TARGET_KINDS[kind] || ""}</span>` : "";
  }

  _overrideBase(z) {
    const mode = this._mode();
    if (z.a.derogation === true) return num(mode === "cooling" ? z.a.cooling_target_temperature : z.a.heating_target_temperature);
    return num(z.a.current_target_temperature) ?? num(mode === "cooling" ? z.a.target_temp_high : z.a.target_temp_low) ?? 20;
  }

  // the zone's own mode on the heating: manual ("manu": one temperature, no schedule) or its schedule
  _devManual(z) { return z.a.heating_mode === "manu" || z.a.cooling_mode === "manu"; }

  // what a zone does, pending changes included: off | override | manual | schedule
  // (override = the controller's temporary derogation over the schedule; manual = its manual mode, held until changed)
  _zoneMode(z, e) {
    const val = (f) => (e[f] !== undefined ? e[f] : this._zoneDev(z, f));
    const h = val("heating_on");
    const c = val("cooling_on");
    if ((h !== null || c !== null) && h !== true && c !== true) return "off";
    if (e.derogation_temperature !== undefined) return "override";
    if (e.zmode) return e.zmode;
    if (e.derogation === false) return this._devManual(z) ? "manual" : "schedule";
    if (z.a.derogation === true) return "override";
    return this._devManual(z) ? "manual" : "schedule";
  }

  _hasOnOff(z) { return this._zoneDev(z, "heating_on") !== null || this._zoneDev(z, "cooling_on") !== null; }

  // the temperature manual mode or an override starts with: the running or pending one, else the target, else (zone off:
  // no target) the last manual / override temperature, else comfort
  _manualTemp(z, e) {
    const mode = this._mode() === "cooling" ? "cooling" : "heating";
    const [lo, hi] = this._limits(z, mode);
    const ok = (v) => (v !== null && v !== undefined && v >= lo && v <= hi ? v : null);
    const last = num(mode === "cooling" ? z.a.cooling_target_temperature : z.a.heating_target_temperature);
    const v = e.manual_temperature ?? e.derogation_temperature ?? (z.a.derogation === true || this._devManual(z) ? ok(last) : null)
      ?? (this._zoneMode(z, {}) === "off" ? null : ok(num(z.a.current_target_temperature)))
      ?? ok(last) ?? ok(this._zoneDev(z, TEMP_FIELDS[mode].comfort)) ?? lo;
    return Math.min(hi, Math.max(lo, half(v)));
  }

  // set a zone's mode as pending changes (sent with Apply); choosing what the heating already does leaves nothing pending
  _setZoneMode(z, m, temp) {
    for (const f of ["heating_on", "cooling_on"]) if (this._zoneDev(z, f) !== null) this._setZoneEdit(z, f, m !== "off");
    const set = (f, v) => this._setZoneEdit(z, f, v);
    if (m === "off") { for (const f of ["derogation", "derogation_temperature", "zmode", "manual_temperature"]) set(f, undefined); return; }
    const ovr = z.a.derogation === true;
    const man = this._devManual(z);
    const dev = num(this._mode() === "cooling" ? z.a.cooling_target_temperature : z.a.heating_target_temperature);
    // an override runs over the schedule: from manual mode it goes back to the schedule first (one request)
    set("derogation", m !== "override" && ovr ? false : undefined);
    set("derogation_temperature", m === "override" && !(ovr && !man && temp === dev) ? temp : undefined);
    set("zmode", m === "override" ? (man ? "schedule" : undefined) : (m === "manual") !== man ? m : undefined);
    set("manual_temperature", m === "manual" && !(man && !ovr && temp === dev) ? temp : undefined);
  }

  _modePending(e) { return ["heating_on", "cooling_on", "derogation", "derogation_temperature", "zmode", "manual_temperature"].some((f) => e[f] !== undefined); }

  _modeHtml(z, e, mode) {
    if (mode !== "heating" && mode !== "cooling") return `<span class="muted">–</span>`;
    return `<div class="ovr-cell"><span class="ovr-wide">${this._modeButton(z, e)}</span>
      <span class="ovr-narrow">${this._modeInline(z, e)}</span></div>`;
  }

  // wide cards: one button showing the mode; its popup changes it
  _modeButton(z, e) {
    const m = this._zoneMode(z, e);
    const id = esc(z.entity);
    const pend = this._modePending(e);
    const sent = this._modeSent(z);
    const label = { schedule: `${bi("schedule")}${tr("Schedule")}`, manual: `${bi("manual")}${t1(this._manualTemp(z, e))}°`, override: `${bi("override")}${t1(this._manualTemp(z, e))}°`, off: `${bi("zoff")}${tr("Off")}` }[m];
    const tip = { schedule: tr("Follows its schedule"), manual: tr("Manual: holds this temperature, without the schedule, until the mode is changed"), override: tr("Override: this temperature over the schedule until it is ended"), off: tr("This zone is off") }[m]
      + (pend ? tr(" (changed, not applied yet)") : "") + tr(". Click to change.");
    const open = this._ovrOpen === z.entity;
    return `<button class="ovr-btn mode ${pend ? "pend" : sent ? "sent" : m === "manual" || m === "override" ? "on" : ""}" data-act="ovr-open" data-z="${id}" aria-haspopup="dialog" aria-expanded="${open}" title="${esc(tip)}">${label}</button>
      ${open ? this._modePopup(z) : ""}`;
  }

  // applied, the heating has not reported it yet
  _modeSent(z) {
    const dev = num(this._mode() === "cooling" ? z.a.cooling_target_temperature : z.a.heating_target_temperature);
    return [["derogation", z.a.derogation === true], ["heating_on", this._zoneDev(z, "heating_on")], ["cooling_on", this._zoneDev(z, "cooling_on")],
      ["zmode", this._devManual(z) ? "manual" : "schedule"], ["manual_temperature", dev]]
      .map(([f, dev]) => this._sentState(`${z.entity}|${f}`, dev)).includes("sent");
  }

  _modeSeg(z, cur, act, pend, sent) {
    const id = esc(z.entity);
    const btn = (v, label, tip) => `<button data-act="${act}" data-z="${id}" data-v="${v}" class="${cur === v ? (pend ? "sel pend" : sent ? "sel sent" : "sel") : ""}" aria-pressed="${cur === v}" title="${tip}">${bi(v === "off" ? "zoff" : v)}${label}</button>`;
    return `<span class="seg zmodes" role="radiogroup" aria-label="${tra("{0} mode", [esc(z.name)])}">
      ${btn("schedule", tr("Schedule"), tr("Follow the schedule (comfort and eco periods)"))}
      ${btn("manual", tr("Manual"), tr("Hold one temperature, without the schedule, until you change the mode"))}
      ${btn("override", tr("Override"), tr("A temporary temperature over the schedule, until it is ended"))}
      ${this._hasOnOff(z) ? btn("off", tr("Off"), tr("Switch this zone off")) : ""}</span>`;
  }

  // the popup works on a draft: OK makes it a pending change, Cancel (Escape, a click outside) drops it
  _modePopup(z) {
    const d = this._md || {};
    const man = d.mode === "manual" || d.mode === "override";
    const st = d.mode === "override" && z.a.derogation === true ? this._overrideStart(z) : null;
    return `<div class="pop mdp" role="dialog" aria-label="${tra("Mode {0}", [esc(z.name)])}">
      <div class="pop-t">${tr("Mode ·")} ${esc(z.name)}</div>
      ${this._modeSeg(z, d.mode, "md-mode", false)}
      <div class="md-t ${man ? "" : "dis"}"><span class="muted">${tr("Temperature °C")}</span>${this._stepper("md-temp", z, "derogation_temperature", d.temp, "", d.mode === "override" ? tr("Override") : tr("Manual"), man ? "" : "disabled", false)}</div>
      ${st ? `<div class="muted" title="${tra("The heating reports no end time: an override lasts until it is ended")}">${tr("Override since")} ${fmt(st.getHours() * 60 + st.getMinutes())}</div>` : ""}
      <div class="pop-a"><button data-act="ovr-close">${tr("Cancel")}</button><button data-act="md-ok" data-z="${esc(z.entity)}" class="ok">${tr("OK")}</button></div>
    </div>`;
  }

  // narrow cards (phones): the switch in the row, the temperature next to it while Manual is chosen; a tap is a pending change
  _modeInline(z, e) {
    const m = this._zoneMode(z, e);
    const pend = this._modePending(e);
    const sent = !pend && this._modeSent(z);
    return `${this._modeSeg(z, m, "zmode", pend, sent)}
      ${m === "manual" || m === "override" ? this._stepper("ovr", z, m === "manual" ? "manual_temperature" : "derogation_temperature", this._manualTemp(z, e), e.derogation_temperature !== undefined || e.manual_temperature !== undefined ? "pend" : sent ? "sent" : "on-v", m === "manual" ? tr("Manual") : tr("Override"), "", false) : ""}`;
  }

  _holidayHtml(ab) {
    const e = this._edits.absence;
    const cancelPending = e && e.cancel;
    const start = e && !e.cancel ? e.start : ab.start;
    const end = e && !e.cancel ? e.end : ab.end;
    const temp = e && !e.cancel && e.temp !== undefined ? e.temp : ab.temp ?? 8;
    // switched on without a start: the holiday starts when Apply is pressed; the fields show the current date and time
    const fromNow = !!e && !e.cancel && !e.start;
    const pendStart = e && !e.cancel && (fromNow || e.start !== ab.start) ? "pend" : "";
    const pendEnd = e && !e.cancel && e.end !== ab.end ? "pend" : "";
    const pendTemp = e && !e.cancel && e.temp !== undefined && e.temp !== ab.temp ? "pend" : "";
    const err = this._absenceError();
    let status;
    if (cancelPending) status = `<span class="pend" style="padding:2px 6px;border-radius: var(--ha-border-radius-md, 8px)">${tr("The holiday will be cancelled on Apply.")}</span>`;
    else if (ab.active) status = tr("On holiday since {0}, until {1}, at {2}°.", [esc(this._fmtDate(ab.start)), esc(this._fmtDate(ab.end)), t1(ab.temp)]);
    else if (ab.planned) status = tr("Holiday planned from {0} to {1}, at {2}°.", [esc(this._fmtDate(ab.start)), esc(this._fmtDate(ab.end)), t1(ab.temp)]);
    else status = tr("No holiday planned.");
    let sent = null;
    const sa = this._sent.absence;
    if (sa) {
      if (sa.value !== JSON.stringify([ab.start, ab.end, ab.temp])) delete this._sent.absence;
      else sent = Date.now() - sa.at > SENT_TIMEOUT_MS ? "err" : "sent";
    }
    return `<section>
      <h3>${tr("Holiday")} <span class="muted">${tr("all zones at the holiday temperature")}</span><span class="grow"></span>
        ${this._holidaySwitch(ab, e).replace('class="seg"', 'class="seg rt"')}</h3>
      <div class="msg ${sent || ""}" style="margin:0 0 8px;padding:2px 4px;border-radius: var(--ha-border-radius-md, 8px)">${status}${sent === "sent" ? ` <span class="muted">${tr("(applied, waiting for the heating)")}</span>` : sent === "err" ? ` <span class="muted">${tr("(saved, but the heating has not confirmed it)")}</span>` : ""}</div>
      <div class="hol">
        <span class="hf"><span class="muted lbl">${tr("From")}</span>${this._dateTime("abs-start", fromNow ? new Date().toISOString() : start, pendStart, cancelPending, tr("Holiday start"), fromNow ? tr("From now: the holiday starts when you press Apply. Pick a date and time to start later.") : tr("Leave the date empty to start when you press Apply"))}</span>
        <span class="hf"><span class="muted lbl">${tr("To")}</span>${this._dateTime("abs-end", end, `${pendEnd} ${err ? "bad" : ""}`, cancelPending, tr("Holiday end"), "")}</span>
        <span class="hf"><span class="muted">${tr("Temperature °C")}</span><span class="stepper">
          <button class="icon" data-act="abs-temp" data-d="-0.5" aria-label="${tra("Holiday temperature down")}" ${cancelPending ? "disabled" : ""}>−</button>
          <span class="v ${pendTemp}">${t1(temp)}°</span>
          <button class="icon" data-act="abs-temp" data-d="0.5" aria-label="${tra("Holiday temperature up")}" ${cancelPending ? "disabled" : ""}>+</button></span></span>
        <span class="hf"><span class="muted">${tr("Length")}</span><input type="number" min="1" max="365" step="1" data-in="abs-days" value="${this._holLength(start, end)}" style="width:70px" aria-label="${tra("Days")}" ${cancelPending ? "disabled" : ""}
          title="${tra("Days from the start (or from now) to the end. Changing it sets the end; with no holiday it starts one from now")}"> ${tr("days")}</span>
      </div>
      ${err ? `<div class="msg err">${esc(err)}</div>` : ""}
    </section>`;
  }

  // date field + the same 24 h / 15 min time drop-down as the programme editor
  _dateTime(key, iso, cls, disabled, label, tip) {
    const v = localInput(iso); // "YYYY-MM-DDTHH:MM" or ""
    const [date, time] = v ? v.split("T") : ["", ""];
    const dis = disabled ? "disabled" : "";
    // the date is shown in Home Assistant's date format; the browser's own date field (its format cannot be set) only opens the calendar
    const id = `date|${key}`;
    const open = this._tpOpen === id;
    return `<span class="dt ${cls}"><span class="tpw"><button type="button" class="tchip dchip" data-act="tp-open" data-tp="${id}" ${dis} aria-haspopup="dialog" aria-expanded="${open}" aria-label="${tra("{0} date", [esc(label)])}" title="${esc(tip)}">${date ? esc(oazcDate(date)) : "– – –"}</button>${open ? this._datePopup(date) : ""}</span><input type="date" class="dhid" data-in="${key}" data-part="d" value="${esc(date)}" ${dis} tabindex="-1" aria-hidden="true">
      ${this._timeChip(key, time, `data-in="${key}"`, "", `${label} time`, disabled, this._absDevTime(key))}</span>`;
  }

  // calendar popup (own, same look as the time picker): month grid, Monday first; a day shows at once, OK closes, Cancel restores
  _datePopup(date) {
    const lang = oazcLang || undefined;
    const [y, mo] = (this._calMonth || (date || localInput(new Date()).split("T")[0]).slice(0, 7)).split("-").map(Number);
    const first = new Date(y, mo - 1, 1);
    const start = new Date(y, mo - 1, 1 - ((first.getDay() + 6) % 7));
    const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const today = ymd(new Date());
    const wd = Array.from({ length: 7 }, (_, k) => `<span class="wd" aria-hidden="true">${esc(new Date(2024, 0, 1 + k).toLocaleDateString(lang, { weekday: "narrow" }))}</span>`).join("");
    const days = Array.from({ length: 42 }, (_, k) => {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + k);
      const v = ymd(d);
      const cls = [d.getMonth() !== mo - 1 ? "o" : "", v === today ? "td" : "", v === date ? "cur" : ""].join(" ");
      return `<button data-act="cal-day" data-d="${v}" class="${cls}" aria-pressed="${v === date}" aria-label="${esc(oazcDate(v))}">${d.getDate()}</button>`;
    }).join("");
    return `<div class="pop tp cal" role="dialog" aria-label="${tra("Pick a date")}">
      <div class="cal-h"><button class="icon" data-act="cal-nav" data-d="-1" aria-label="${tra("Previous month")}">‹</button>
        <span class="pop-t">${esc(first.toLocaleDateString(lang, { month: "long", year: "numeric" }))}</span>
        <button class="icon" data-act="cal-nav" data-d="1" aria-label="${tra("Next month")}">›</button></div>
      <div class="cal-g">${wd}${days}</div>
      <div class="tp-a"><span class="grow"></span><button data-act="tp-cancel">${tr("Cancel")}</button><button data-act="tp-save" class="tp-ok">${tr("OK")}</button></div></div>`;
  }

  // time "chip": shows HH:MM, opens a small picker (hour grid + 00/15/30/45) like the date field's calendar
  _absDevTime(key) {
    const ab = this._absenceDev();
    const v = localInput(key === "abs-start" ? ab.start : ab.end);
    return v ? v.split("T")[1] : "";
  }

  _timeChip(id, value, attrs, cls, label, disabled, dev) {
    const open = this._tpOpen === id;
    return `<span class="tpw"><button class="tchip ${cls}" data-act="tp-open" data-tp="${esc(id)}" data-part="t" data-v="${esc(value || "")}" ${attrs}
      aria-haspopup="dialog" aria-expanded="${open}" aria-label="${esc(label)}" ${disabled ? "disabled" : ""}>${esc(value || "--:--")}</button>${open ? this._timePopup(value, dev, /^win\|.*\|e$/.test(id)) : ""}</span>`;
  }

  // the heating's value = current colour, a different pick = pending colour (as everywhere in the card)
  _timePopup(value, dev, isEnd) {
    const part = (v) => (v ? { h: +v.slice(0, 2), m: +v.slice(3, 5) } : { h: null, m: null });
    const cur = part(value);
    const d = part(dev);
    const cls = (k, x) => (cur[k] === x && d[k] !== x ? "pend" : d[k] === x ? "cur" : "");
    const hours = Array.from({ length: 24 }, (_, h) =>
      `<button data-act="tp-h" data-h="${h}" class="${cls("h", h)}" aria-pressed="${cur.h === h}">${String(h).padStart(2, "0")}</button>`).join("");
    const mins = [0, 15, 30, 45, ...(isEnd && cur.h === 23 ? [59] : [])].map((m) =>
      `<button data-act="tp-m" data-m="${m}" class="${cls("m", m)}" aria-pressed="${cur.m === m}">:${String(m).padStart(2, "0")}</button>`).join("");
    return `<div class="pop tp" role="dialog" aria-label="${tra("Pick a time")}">
      <div class="pop-t">${tr("Hour")}</div><div class="tp-h">${hours}</div>
      <div class="pop-t">${tr("Minutes")}</div><div class="tp-m">${mins}</div>
      <div class="tp-a">${this._tpWarn ? `<span class="tp-w" role="alert"><span aria-hidden="true">⚠\uFE0E</span> ${esc(this._tpWarn)}</span>` : ""}
        <span class="grow"></span><button data-act="tp-cancel">${tr("Cancel")}</button><button data-act="tp-save" class="tp-ok">${tr("OK")}</button></div></div>`;
  }

  // apply a picked time to a comfort period or to the holiday start/end
  _applyTime(id, value) {
    if (id.startsWith("win|")) {
      const [, d, k, f] = id.split("|");
      const list = this._windows(this._program, d);
      const w = list[+k];
      if (!w) return;
      const len = w.e - w.s;
      w[f] = toMin(value);
      if (f === "s" && w.s >= w.e) w.e = Math.min(w.s + len, DAY_END);
      if (f === "e" && w.e <= w.s) w.s = Math.max(w.e - len, 0);
      const sorted = [...list].sort((a, b) => a.s - b.s);
      const ok = sorted.every((x, i) => x.e > x.s && x.e <= DAY_END && (i === 0 || x.s >= sorted[i - 1].e));
      if (!ok) {
        const late = sorted.some((x) => x.e > DAY_END);
        this._tpWarn = late ? tr("Latest end 23:59") : tr("No overlap");
        this._status = { error: true, text: tr("{0} does not fit: comfort periods must not overlap and the last end is 23:59.", [value]) };
        return false;
      }
      this._tpWarn = null;
      this._status = null;
      this._setWindows(this._program, d, sorted);
      return;
    }
    const ab = this._absenceDev();
    const e = this._absenceEditBase(ab);
    const dateEl = this.shadowRoot.querySelector(`[data-in="${id}"][data-part="d"]`);
    const date = (dateEl && dateEl.value) || localInput(new Date()).split("T")[0];
    const v = new Date(`${date}T${value}`).toISOString();
    if (id === "abs-start") e.start = v; else e.end = v;
    this._edits.absence = e;
    this._dropAbsenceIfSame(ab);
  }

  _holidaySwitch(ab, e) {
    const devOn = ab.active || ab.planned;
    const pendOn = !!(e && !e.cancel);
    const pendOff = !!(e && e.cancel);
    const on = pendOn || (devOn && !pendOff);
    const cls = (sel) => (sel ? (pendOn || pendOff ? "sel pend" : "sel") : "");
    return `<span class="seg" role="radiogroup" aria-label="${tra("Holiday")}">
      <button data-act="abs-on" class="${cls(on)}" aria-pressed="${on}" title="${tra("Holiday on: from now for the chosen number of days, or between the dates above")}">${bi("power")}${tr("On")}</button>
      <button data-act="abs-off" class="${cls(!on)}" aria-pressed="${!on}" title="${tra("No holiday (cancels a running or planned one on Apply)")}">${bi("zoff")}${tr("Off")}</button></span>`;
  }

  _editorHtml(zones) {
    const p = this._program;
    const users = (q) => zones.filter((z) => (this._zoneEdit(z).program ?? this._zoneDev(z, "program")) === q).map((z) => z.name);
    const tabs = PROGRAMS.map((q) => {
      const edited = !!this._edits.programs[q];
      return `<button data-act="ptab" data-v="${q}" class="${q === p ? "sel" : ""} ${edited ? "pend" : ""}" aria-pressed="${q === p}" title="${esc(users(q).join(", ") || tr("no zone"))}">P${q}</button>`;
    }).join("");
    const u = users(p);
    let body;
    if (this._isList()) {
      body = `<div class="tg">${DAYS.map((d, i) => {
        const list = this._windows(p, d);
        const pend = this._edits.programs[p] && this._edits.programs[p][d] ? "pend" : "";
        const cells = [0, 1, 2].map((k) => {
          const w = list[k];
          if (w) {
            // own 24 h time picker (the browser's time input follows the locale: 12 h AM/PM)
            const dw = this._devWindows(p, d)[k];
            const t = (f, v, lbl) => this._timeChip(`win|${d}|${k}|${f}`, fmt(v), "", "", tr("{0} comfort period {1} {2}", [tr(DAY_LABELS[i]), k + 1, lbl]), false, dw ? fmt(dw[f]) : "");
            return `<span class="win ${pend}">${t("s", w.s, "start")}<span class="muted">–</span>${t("e", w.e, "end")}
              <button class="icon" data-act="win-del" data-day="${d}" data-k="${k}" aria-label="${tra("Delete {0} comfort period {1}", [tr(DAY_LABELS[i]), k + 1])}" title="${tra("Delete this comfort period")}">×</button></span>`;
          }
          return k === list.length ? `<button class="add" data-act="win-add" data-day="${d}" title="${tra("Add a comfort period")}">+</button>` : "<span></span>";
        }).join("");
        return `<span class="dl">${tr(DAY_LABELS[i])}</span>${cells}`;
      }).join("")}</div>
      <div class="tfoot"><span class="muted">${tr("Up to {0} comfort periods a day, 15-minute steps; eco outside them.", [MAX_WINDOWS])}</span>
        <span class="grow"></span>
        <span class="copy"><span class="muted">${tr("Copy:")}</span>
          <button data-act="copy" data-from="monday" data-to="tuesday,wednesday,thursday,friday" title="${tra("Copy Monday to Tuesday–Friday")}">${tr("Mon › Tue–Fri")}</button>
          <button data-act="copy" data-from="saturday" data-to="sunday" title="${tra("Copy Saturday to Sunday")}">${tr("Sat › Sun")}</button></span></div>`;
    } else {
      body = `<div class="wk" data-week></div>
      <div class="muted dashtop">${tr("Each bar is a comfort period, up to {0} a day (eco outside them):", [MAX_WINDOWS])} ${matchMedia("(pointer: coarse)").matches
        ? tr("touch and hold a bar to select it (or an empty spot to add one), then drag it or its round handles; tap elsewhere to finish, × to delete.")
        : tr("drag it to move, drag its edges to resize, click an empty spot to add one, × to delete.")}</div>`;
    }
    return `<section>
      <h3>${tr("Schedules")} <span class="seg" role="radiogroup" aria-label="${tra("Schedule")}">${tabs}</span>
        <span class="muted">${tr("used by")} ${esc(u.join(", ") || tr("no zone"))}</span><span class="grow"></span>
        <span class="seg rt" role="radiogroup" aria-label="${tra("Schedule view")}">
          <button data-act="pview" data-v="week" class="${this._isList() ? "" : "sel"}" aria-pressed="${!this._isList()}" title="${tra("Week chart: drag the comfort periods")}">${bi("week")}${tr("Week")}</button>
          <button data-act="pview" data-v="list" class="${this._isList() ? "sel" : ""}" aria-pressed="${this._isList()}" title="${tra("List: pick the times")}">${bi("list")}${tr("List")}</button></span></h3>
      ${body}
    </section>`;
  }

  _footHtml() {
    const n = this._pendingCount();
    const err = this._absenceError();
    const busy = !!this._saving;
    let msg = "";
    if (this._status) msg = `<span class="${this._status.error ? "msg err" : ""}">${esc(this._status.text)}</span>`;
    else if (n) msg = tr("{0} pending change{1} (kept in this browser tab, also through a reload)", [n, n > 1 ? "s" : ""]);
    else msg = `<span class="muted">${tr("No pending changes")}</span>`;
    // the status colours apply to all panels: legend here, above the save message
    return `<div class="foot"><div class="grow">
      <div class="legend"><span>${tr("Status:")}</span>
        <span title="${tra("What the heating has now")}"><i style="background:var(--zc-cur-fill)"></i>${tr("current")}</span>
        <span title="${tra("Changed here, not applied yet")}"><i class="pend"></i>${tr("pending")}</span>
        <span title="${tra("Sent, waiting for the heating to confirm")}"><i class="sent"></i>${tr("applied")}</span></div>
      <div>${msg}</div></div>
      <span class="seg rt"><button data-act="cancel" ${!n || busy ? "disabled" : ""}>${bi("cancel")}${tr("Cancel")}</button>
      <button data-act="save" class="save ${!n || busy || err ? "" : "sel"}" ${!n || busy || err ? "disabled" : ""}>${bi("apply")}${busy ? tr("Applying…") : tr("Apply")}</button></span></div>`;
  }

  // ------------------------------------------------------------------ week editor

  _renderWeek() {
    const wk = this.shadowRoot.querySelector("[data-week]");
    if (!wk) return;
    const H = this._cfg.week_height || 420;
    const p = this._program;
    if (!wk.firstChild) {
      wk.innerHTML = `<div class="axis" style="height:${H}px;margin-top:18px">${[0, 6, 12, 18, 24].map((h) => `<span style="top:${(h / 24) * 100}%">${h}</span>`).join("")}</div>` +
        DAYS.map((d, i) => `<div class="day"><div>${tr(DAY_LABELS[i])}</div><div class="col" data-col="${d}" style="height:${H}px">${[6, 12, 18].map((h) => `<div class="grid" style="top:${(h / 24) * 100}%"></div>`).join("")}</div></div>`).join("");
    }
    for (const d of DAYS) {
      const col = wk.querySelector(`[data-col="${d}"]`);
      col.querySelectorAll(".bar").forEach((b) => b.remove());
      const dev = new Set(this._devWindows(p, d).map((w) => `${w.s}-${w.e}`));
      const sent = this._sent[`prog|${p}`];
      const sentCls = sent && Date.now() - sent.at > SENT_TIMEOUT_MS ? " err" : " sent";
      const edited = !!(this._edits.programs[p] && this._edits.programs[p][d]);
      this._windows(p, d).forEach((w, i) => {
        const bar = document.createElement("div");
        const changed = !dev.has(`${w.s}-${w.e}`);
        const sel = this._sel && this._sel.p === p && this._sel.day === d && this._sel.i === i;
        bar.className = "bar" + (changed ? (edited || !sent ? " pend" : sentCls) : "") +
          (this._drag && this._drag.day === d && this._drag.i === i ? " drag" : "") + (sel ? " sel" : "");
        bar.dataset.day = d;
        bar.dataset.i = i;
        bar.style.top = (w.s / 1440) * 100 + "%";
        bar.style.height = ((w.e - w.s) / 1440) * 100 + "%";
        bar.innerHTML = `<div class="hd top" data-h="top"></div><div class="hd bot" data-h="bot"></div><div class="x" data-x="1" title="${tra("Delete this comfort period")}">×</div><div class="t">${fmt(w.s)}<br>${fmt(w.e)}</div>` +
          (sel ? `<div class="grip top" data-h="top" aria-label="${tra("Start")}"></div><div class="grip bot" data-h="bot" aria-label="${tra("End")}"></div>` : "");
        col.appendChild(bar);
      });
    }
    // current time on today's column
    wk.querySelectorAll(".now").forEach((n) => n.remove());
    const now = new Date();
    const today = DAYS[(now.getDay() + 6) % 7];
    const line = document.createElement("div");
    line.className = "now";
    line.title = `${tr("Now")} ${fmt(now.getHours() * 60 + now.getMinutes())}`;
    line.style.top = ((now.getHours() * 60 + now.getMinutes()) / 1440) * 100 + "%";
    wk.querySelector(`[data-col="${today}"]`).appendChild(line);
    wk.querySelectorAll(".day").forEach((el, i) => el.classList.toggle("today", DAYS[i] === today));
  }

  _snap(m) { return Math.round(m / STEP_MIN) * STEP_MIN; }

  _onPointerDown(ev) {
    this._lastPointer = ev.pointerType;
    const col = ev.composedPath().find((n) => n.dataset && n.dataset.col);
    if (!col || (ev.button !== undefined && ev.button !== 0)) return;
    // touch, step 1: a long press selects a bar (or adds a period and selects it); swipes scroll the page.
    // Step 2: the selected bar and its grips have touch-action none, so a new touch on them drags at once.
    const onSelected = this._sel && ev.target.closest && ev.target.closest(".bar.sel");
    if (ev.pointerType === "touch" && !(ev.target.dataset && ev.target.dataset.x) && !ev._long && !onSelected) {
      const x0 = ev.clientX, y0 = ev.clientY, target = ev.target;
      let held = false;
      const stop = () => {
        clearTimeout(timer);
        col.classList.remove("arming");
        window.removeEventListener("pointermove", mv);
        window.removeEventListener("pointerup", stop);
        window.removeEventListener("pointercancel", stop);
      };
      const mv = (e) => { if (Math.hypot(e.clientX - x0, e.clientY - y0) > 8) stop(); };
      const timer = setTimeout(() => {
        held = true;
        stop();
        if (navigator.vibrate) navigator.vibrate(15);
        this._touchSelect(col, target, y0);
      }, LONG_PRESS_MS);
      // a quick tap elsewhere ends the selection
      const tap = (e) => {
        window.removeEventListener("pointerup", tap);
        if (!held && this._sel && Math.hypot(e.clientX - x0, e.clientY - y0) <= 8) { this._sel = null; this._render(true); }
      };
      col.classList.add("arming");
      window.addEventListener("pointermove", mv);
      window.addEventListener("pointerup", stop);
      window.addEventListener("pointerup", tap);
      window.addEventListener("pointercancel", stop);
      return;
    }
    const day = col.dataset.col;
    const p = this._program;
    const barEl = ev.target.closest && ev.target.closest(".bar");
    if (barEl && ev.target.dataset.x) {
      ev.preventDefault();
      this._sel = null;
      const list = this._windows(p, day);
      list.splice(+barEl.dataset.i, 1);
      this._setWindows(p, day, list);
      this._render(true);
      return;
    }
    const rect = col.getBoundingClientRect();
    if (!barEl) {
      const t = { y: ev.clientY, x: ev.clientX, m: ((ev.clientY - rect.top) / rect.height) * 1440 };
      if (ev._long) { this._addWindow(day, t.m); return; } // long press on an empty spot adds a period
      const up = (e) => {
        window.removeEventListener("pointerup", up);
        if (Math.abs(e.clientY - t.y) > 6 || Math.abs(e.clientX - t.x) > 6) return;
        this._addWindow(day, t.m);
      };
      window.addEventListener("pointerup", up);
      return;
    }
    ev.preventDefault();
    const i = +barEl.dataset.i;
    const list = this._windows(p, day);
    const h = ev.target.dataset.h;
    this._drag = { day, i, list, mode: h === "top" ? "rt" : h === "bot" ? "rb" : "mv", y0: ev.clientY, orig: { ...list[i] }, rect, moved: false };
    const move = (e) => this._dragMove(e);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      const d = this._drag;
      this._drag = null;
      if (d && d.moved) {
        const w = d.list[d.i];
        this._setWindows(p, day, d.list);
        if (this._sel) {
          const k = this._windows(p, day).findIndex((x) => x.s === w.s && x.e === w.e);
          this._sel = k >= 0 ? { p, day, i: k } : null;
        }
      }
      this._render(true);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }

  _dragMove(e) {
    const d = this._drag;
    if (!d) return;
    const dy = e.clientY - d.y0;
    if (Math.abs(dy) > 2) d.moved = true;
    const dm = (dy / d.rect.height) * 1440;
    const list = d.list;
    const lower = d.i > 0 ? list[d.i - 1].e : 0;
    const last = d.i === list.length - 1;
    const upper = last ? 1440 : list[d.i + 1].s; // the grid runs to 24:00, stored as 23:59
    const w = list[d.i];
    const len = d.orig.e - d.orig.s;
    if (d.mode === "mv") {
      w.s = Math.min(Math.max(this._snap(d.orig.s + dm), lower), upper - Math.max(len, STEP_MIN));
      w.e = Math.min(w.s + len, DAY_END);
    } else if (d.mode === "rt") {
      w.s = Math.min(Math.max(this._snap(d.orig.s + dm), lower), d.orig.e - STEP_MIN);
    } else {
      w.e = Math.min(Math.max(Math.min(this._snap(d.orig.e + dm), upper), d.orig.s + STEP_MIN), DAY_END);
    }
    // draw the dragged list without storing it yet
    const p = this._program;
    const saved = this._edits.programs[p] && this._edits.programs[p][d.day];
    this._edits.programs[p] = this._edits.programs[p] || {};
    this._edits.programs[p][d.day] = list;
    this._renderWeek();
    if (saved) this._edits.programs[p][d.day] = saved; else { delete this._edits.programs[p][d.day]; if (!Object.keys(this._edits.programs[p]).length) delete this._edits.programs[p]; }
  }

  _touchSelect(col, target, y) {
    const day = col.dataset.col;
    const p = this._program;
    const bar = target.closest && target.closest(".bar");
    if (bar) {
      this._sel = { p, day, i: +bar.dataset.i };
    } else {
      const r = col.getBoundingClientRect();
      const s = this._addWindow(day, ((y - r.top) / r.height) * 1440);
      const k = s === undefined ? -1 : this._windows(p, day).findIndex((w) => w.s === s);
      this._sel = k >= 0 ? { p, day, i: k } : null;
    }
    this._render(true);
  }

  _addWindow(day, m) {
    const p = this._program;
    const list = this._windows(p, day);
    if (list.length >= MAX_WINDOWS) return;
    let s = this._snap(m);
    const prev = [...list].reverse().find((w) => w.e <= s);
    const next = list.find((w) => w.s >= s);
    if (list.some((w) => w.s < s && w.e > s)) return;
    s = Math.max(s, prev ? prev.e : 0);
    const e = Math.min(s + 60, next ? next.s : DAY_END);
    if (e - s < STEP_MIN) return;
    list.push({ s, e });
    this._setWindows(p, day, list);
    this._render(true);
    return s;
  }

  _onDblClick(ev) {
    if (this._lastPointer === "touch") return; // a double tap must not delete by accident
    const barEl = ev.target.closest && ev.target.closest(".bar");
    if (!barEl) return;
    const p = this._program;
    const list = this._windows(p, barEl.dataset.day);
    list.splice(+barEl.dataset.i, 1);
    this._setWindows(p, barEl.dataset.day, list);
    this._render(true);
  }

  // ------------------------------------------------------------------ events

  _zoneByEntity(id) { return this._zones().find((z) => z.entity === id); }

  _onClick(ev) {
    const b = ev.target.closest && ev.target.closest("button[data-act]");
    // a tap outside an open popup (override, time picker) closes it
    if ((this._ovrOpen || this._tpOpen) && !(ev.target.closest && (ev.target.closest(".pop") || ev.target.closest(".ovr-btn") || ev.target.closest(".tchip")))) {
      this._ovrOpen = null;
      this._tpOpen = null;
      this._render(true);
      if (!b) return;
    }
    if (!b || b.disabled) return;
    const act = b.dataset.act;
    const z = b.dataset.z ? this._zoneByEntity(b.dataset.z) : null;
    if (this._status && !this._saving && act !== "view" && act !== "ptab" && act !== "pview") this._status = null;
    switch (act) {
      case "view": this._view = b.dataset.v; break;
      case "ptab": this._program = b.dataset.v; this._sel = null; break;
      case "pview": this._textMode = b.dataset.v === "list"; this._sel = null; break;
      case "prog": {
        const cur = this._zoneEdit(z).program;
        this._setZoneEdit(z, "program", cur === b.dataset.v ? undefined : b.dataset.v);
        break;
      }
      case "temp": {
        const f = b.dataset.f;
        const mode = f.endsWith("cooling") ? "cooling" : "heating";
        const [lo, hi] = this._limits(z, mode);
        const cur = this._zoneEdit(z)[f] ?? this._zoneDev(z, f) ?? lo;
        this._setZoneEdit(z, f, Math.min(hi, Math.max(lo, half(cur + +b.dataset.d))));
        break;
      }
      case "ovr": {
        const mode = this._mode();
        const [lo, hi] = this._limits(z, mode);
        const dev = num(mode === "cooling" ? z.a.cooling_target_temperature : z.a.heating_target_temperature);
        const e = this._zoneEdit(z);
        const cur = this._manualTemp(z, e);
        const v = Math.min(hi, Math.max(lo, half(cur + +b.dataset.d)));
        // back at the running value = no change (the controller rejects a no-op)
        if (this._zoneMode(z, e) === "manual") {
          this._setZoneEdit(z, "manual_temperature", this._devManual(z) && z.a.derogation !== true && !e.zmode && v === dev ? undefined : v);
          break;
        }
        this._setZoneEdit(z, "derogation", undefined);
        this._setZoneEdit(z, "derogation_temperature", z.a.derogation === true && !e.zmode && v === dev ? undefined : v);
        break;
      }
      case "tp-open": {
        const id = b.dataset.tp;
        this._ovrOpen = null;
        if (this._tpOpen === id) { this._tpOpen = null; break; }
        this._tpOpen = id;
        this._tpWarn = null;
        if (id.startsWith("date|")) {
          const inp = this.shadowRoot.querySelector(`input[data-in="${id.slice(5)}"][data-part="d"]`);
          this._calMonth = ((inp && inp.value) || localInput(new Date()).split("T")[0]).slice(0, 7);
        }
        // what Cancel puts back
        this._tpUndo = { programs: JSON.parse(JSON.stringify(this._edits.programs)), absence: JSON.parse(JSON.stringify(this._edits.absence)) };
        break;
      }
      case "tp-h":
      case "tp-m": {
        const id = this._tpOpen;
        const chip = id && this.shadowRoot.querySelector(`.tchip[data-tp="${CSS.escape(id)}"]`);
        if (!chip) break;
        const v = chip.dataset.v;
        const h = act === "tp-h" ? +b.dataset.h : v ? +v.slice(0, 2) : 0;
        const m = act === "tp-m" ? +b.dataset.m : v ? +v.slice(3, 5) : 0;
        this._applyTime(id, fmt(h * 60 + m)); // shown at once; Save closes, Cancel restores
        break;
      }
      case "cal-nav": {
        const [y, m] = this._calMonth.split("-").map(Number);
        const d = new Date(y, m - 1 + +b.dataset.d, 1);
        this._calMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        break;
      }
      case "cal-day": {
        const inp = this._tpOpen && this.shadowRoot.querySelector(`input[data-in="${this._tpOpen.slice(5)}"][data-part="d"]`);
        if (!inp) break;
        inp.value = b.dataset.d;
        inp.dispatchEvent(new Event("change", { bubbles: true, composed: true })); // the same path as the browser's own date field
        return;
      }
      case "tp-save":
        this._tpOpen = null;
        this._tpWarn = null;
        this._tpUndo = null;
        break;
      case "tp-cancel":
        this._tpWarn = null;
        if (this._tpUndo) {
          this._edits.programs = this._tpUndo.programs;
          this._edits.absence = this._tpUndo.absence;
        }
        this._tpOpen = null;
        this._status = null;
        break;
      case "sys": {
        const v = b.dataset.v;
        if (v === this._systemDev()) delete this._edits.system; else this._edits.system = v;
        break;
      }
      case "zmode": {
        const e = this._zoneEdit(z);
        this._setZoneMode(z, b.dataset.v, b.dataset.v === "manual" || b.dataset.v === "override" ? this._manualTemp(z, e) : undefined);
        break;
      }
      case "md-mode":
        if (this._md) this._md.mode = b.dataset.v;
        break;
      case "md-temp": {
        if (!this._md) break;
        const [lo, hi] = this._limits(z, this._mode());
        this._md.temp = Math.min(hi, Math.max(lo, half(this._md.temp + +b.dataset.d)));
        break;
      }
      case "md-ok":
        if (this._md) this._setZoneMode(z, this._md.mode, this._md.mode === "manual" || this._md.mode === "override" ? this._md.temp : undefined);
        this._ovrOpen = null;
        break;
      case "ovr-open":
        this._tpOpen = null;
        this._ovrOpen = this._ovrOpen === z.entity ? null : z.entity;
        if (this._ovrOpen) { const e = this._zoneEdit(z); this._md = { mode: this._zoneMode(z, e), temp: this._manualTemp(z, e) }; }
        this._render(true);
        this.shadowRoot.querySelector(`.ovr-wide .ovr-btn[data-z="${CSS.escape(z.entity)}"]`)?.focus();
        return;
      case "ovr-close":
        this._ovrOpen = null;
        break;
      case "abs-temp": {
        const ab = this._absenceDev();
        const e = this._absenceEditBase(ab);
        e.temp = Math.min(16, Math.max(5, half((e.temp ?? ab.temp ?? 8) + +b.dataset.d)));
        this._edits.absence = e;
        this._dropAbsenceIfSame(ab);
        break;
      }
      case "abs-on": {
        const ab = this._absenceDev();
        const e = this._edits.absence;
        if (e && e.cancel) { this._edits.absence = null; break; } // undo a pending "off"
        if (e || ab.active || ab.planned) break; // already on
        this._edits.absence = { start: null, end: this._daysEnd(), temp: ab.temp ?? 8 }; // start = when the save runs
        break;
      }
      case "abs-off": {
        const ab = this._absenceDev();
        this._edits.absence = ab.active || ab.planned ? { cancel: true } : null;
        break;
      }
      case "win-del": {
        const list = this._windows(this._program, b.dataset.day);
        list.splice(+b.dataset.k, 1);
        this._setWindows(this._program, b.dataset.day, list);
        break;
      }
      case "win-add": {
        const list = this._windows(this._program, b.dataset.day);
        this._addWindow(b.dataset.day, list.length ? list[list.length - 1].e + 60 : 360);
        return;
      }
      case "copy": {
        const p = this._program;
        const src = this._windows(p, b.dataset.from);
        for (const d of b.dataset.to.split(",")) this._setWindows(p, d, src.map((w) => ({ ...w })));
        break;
      }
      case "act-show":
        this._act.open = b.dataset.v === "1";
        break;
      case "act-days":
        this._act.days = +b.dataset.v;
        this._act.open = true;
        this._loadActivity(true);
        break;
      case "cancel":
        STORE[this._cfg.entity] = { programs: {}, zones: {}, absence: null };
        this._status = null;
        break;
      case "save":
        this._save();
        return;
      default:
        return;
    }
    this._render(true);
  }

  // Length field: days from the start (or from now) to the end; without an end, the length "On" uses
  _holLength(start, end) {
    if (!end) return this._days || 7;
    const d = (Date.parse(end) - (start ? Date.parse(start) : Date.now())) / 86400000;
    return d > 0 ? Math.max(1, Math.round(d)) : 0; // whole days
  }

  // end = start + length; without a start (holiday from now): now + length, rounded up to the next quarter hour
  _daysEnd(startIso) {
    if (startIso) return new Date(Date.parse(startIso) + (this._days || 7) * 86400000).toISOString();
    const end = new Date(Date.now() + (this._days || 7) * 86400000);
    end.setMinutes(Math.ceil(end.getMinutes() / 15) * 15, 0, 0);
    return end.toISOString();
  }

  _absenceEditBase(ab) {
    const e = this._edits.absence;
    if (e && !e.cancel) return { ...e };
    return { start: ab.start, end: ab.end, temp: ab.temp ?? 8 };
  }

  _dropAbsenceIfSame(ab) {
    const e = this._edits.absence;
    if (e && !e.cancel && e.start === ab.start && e.end === ab.end && e.temp === ab.temp) this._edits.absence = null;
  }

  _onChange(ev) {
    const t = ev.target;
    if (!t.dataset || !t.dataset.in) return;
    this._status = this._saving ? this._status : null;
    const ab = this._absenceDev();
    switch (t.dataset.in) {
      case "win": {
        const d = t.dataset.day;
        const list = this._windows(this._program, d);
        const w = list[+t.dataset.k];
        const m = toMin(t.value);
        if (!w || isNaN(m)) { t.classList.add("bad"); return; }
        w[t.dataset.f] = this._snap(m);
        const sorted = [...list].sort((a, b) => a.s - b.s);
        const ok = sorted.every((x, i) => x.e > x.s && x.e <= DAY_END && (i === 0 || x.s >= sorted[i - 1].e));
        if (!ok) { t.classList.add("bad"); t.title = tr("Start before end, no overlap, last end 23:59"); return; }
        t.classList.remove("bad");
        this._setWindows(this._program, d, sorted);
        this._render(false); // waits until the focus leaves the time fields
        return;
      }
      case "day": {
        const r = parseText(t.value);
        if (!r.ok) { t.classList.add("bad"); return; }
        t.classList.remove("bad");
        this._setWindows(this._program, t.dataset.day, r.list);
        break;
      }
      case "abs-start":
      case "abs-end": {
        const e = this._absenceEditBase(ab);
        const q = (part) => this.shadowRoot.querySelector(`[data-in="${t.dataset.in}"][data-part="${part}"]`);
        const date = q("d").value;
        let time = q("t").dataset.v;
        if (date && !time) { time = t.dataset.in === "abs-start" ? fmt(Math.ceil((new Date().getHours() * 60 + new Date().getMinutes()) / 15) * 15 % 1440) : "12:00"; }
        const v = date ? new Date(`${date}T${time}`).toISOString() : null;
        if (t.dataset.in === "abs-start") e.start = v; else e.end = v;
        this._edits.absence = e;
        this._dropAbsenceIfSame(ab);
        break;
      }
      case "abs-days": {
        // the length always sets the end: from the start, or from now when there is none (no holiday yet: starts one from now)
        const v = Math.round(+t.value); // whole days
        if (!(v >= 1)) { t.classList.add("bad"); return; }
        if (this._edits.absence && this._edits.absence.cancel) return;
        this._days = Math.min(365, v);
        const e = this._absenceEditBase(ab);
        e.end = this._daysEnd(e.start);
        this._edits.absence = e;
        this._dropAbsenceIfSame(ab);
        break;
      }
      default:
        return;
    }
    t.blur();
    this._render(true);
  }

  // ------------------------------------------------------------------ save

  _plan() {
    const calls = [];
    const main = this._cfg.entity;
    const e = this._edits;
    if (e.system) {
      const mode = e.system;
      const desc = `System: ${{ auto: "auto (heating/cooling switch)", heating: "heating", cooling: "cooling", drying: "drying", off: "off" }[mode]}`;
      const expect = (c) => c.includes("setHeatingCoolingAutoSwitch") || c.includes("setPassAPCOperatingMode");
      const hvac = { auto: "auto", heating: "heat", cooling: "cool", drying: "dry", off: "off" };
      if (this._cfg.system_mode_action === "overkiz") {
        calls.push({ label: "system", service: "set_system_mode", data: { entity_id: main, mode }, ent: main, desc, expect, done: () => { delete this._edits.system; } });
      } else {
        // the standard climate action; auto only turns the heating/cooling switch on, so from "off" or drying start heating first
        if (mode === "auto" && (this._main.state === "off" || this._main.state === "dry"))
          calls.push({ label: "system", domain: "climate", service: "set_hvac_mode", data: { entity_id: main, hvac_mode: "heat" }, ent: main, desc: "System: heating (before auto)", expect, done: () => {} });
        calls.push({ label: "system", domain: "climate", service: "set_hvac_mode", data: { entity_id: main, hvac_mode: hvac[mode] }, ent: main, desc, expect, done: () => { delete this._edits.system; } });
      }
    }
    for (const p of PROGRAMS) {
      if (!e.programs[p]) continue;
      const schedule = {};
      for (const d of DAYS) schedule[d] = this._windows(p, d).map((w) => ({ start: fmt(w.s), end: fmt(w.e) }));
      const days = DAYS.filter((d) => e.programs[p][d]).map((d) => DAY_LABELS[DAYS.indexOf(d)]);
      calls.push({
        label: tr("schedule P{0}", [p]), service: "set_time_program", data: { entity_id: main, program: +p, schedule },
        ent: main, desc: `Schedule P${p}: ${days.join(", ")} changed`, expect: (c) => c.includes("setTimeProgramById"),
        done: () => { delete this._edits.programs[p]; this._sent[`prog|${p}`] = { value: null, at: Date.now() }; },
      });
    }
    for (const z of this._zones()) {
      const ze = e.zones[z.entity];
      if (!ze) continue;
      const data = { entity_id: z.entity };
      // settings with an own entity go through number.set_value / select.select_option, one request each
      const viaEntity = [];
      const sentField = (f, v) => () => {
        this._sent[`${z.entity}|${f}`] = { value: v, at: Date.now() };
        const cur = this._edits.zones[z.entity];
        if (cur) { delete cur[f]; if (!Object.keys(cur).length) delete this._edits.zones[z.entity]; }
      };
      if (ze.program !== undefined) {
        const sel = this._zoneEnt(z, "program");
        if (sel) {
          viaEntity.push("program");
          calls.push({ label: `${z.name} schedule`, domain: "select", service: "select_option", data: { entity_id: sel, option: String(ze.program) },
            ent: z.entity, desc: `${z.name}: schedule P${ze.program}`, expect: (c) => c.includes("setActiveHeatingTimeProgram"), done: sentField("program", ze.program) });
          const selCool = this._zoneEnt(z, "program_cooling");
          // only when it differs: the controller rejects a request that changes nothing
          if (selCool && this._hass.states[selCool].state !== String(ze.program))
            calls.push({ label: tr("{0} cooling schedule", [z.name]), domain: "select", service: "select_option", data: { entity_id: selCool, option: String(ze.program) },
              ent: z.entity, desc: `${z.name}: cooling schedule P${ze.program}`, expect: (c) => c.includes("setActiveCoolingTimeProgram"), done: () => {} });
        } else data.program = +ze.program;
      }
      for (const [f, l] of [["comfort_heating", "comfort"], ["eco_heating", "eco"], ["comfort_cooling", "cooling comfort"], ["eco_cooling", "cooling eco"]]) {
        if (ze[f] === undefined) continue;
        const numEnt = this._zoneEnt(z, f);
        if (!numEnt) { data[f] = ze[f]; continue; }
        viaEntity.push(f);
        calls.push({ label: `${z.name} ${l}`, domain: "number", service: "set_value", data: { entity_id: numEnt, value: ze[f] },
          ent: z.entity, desc: `${z.name}: ${l} ${t1(ze[f])}°`, expect: (c) => c.some((x) => /^set(Comfort|Eco)(Heating|Cooling)TargetTemperature/.test(x)), done: sentField(f, ze[f]) });
      }
      if (ze.zmode !== undefined) data.mode = ze.zmode;
      if (ze.manual_temperature !== undefined) data.manual_temperature = ze.manual_temperature;
      if (ze.derogation_temperature !== undefined) data.derogation_temperature = ze.derogation_temperature;
      if (ze.derogation === false) {
        const ovrEnt = this._zoneEnt(z, "derogation");
        if (ovrEnt) {
          viaEntity.push("derogation");
          calls.push({ label: `${z.name} override`, domain: "switch", service: "turn_off", data: { entity_id: ovrEnt },
            ent: z.entity, desc: `${z.name}: override ended`, expect: (c) => c.includes("setDerogationOnOffState"), done: sentField("derogation", false) });
        } else data.derogation = false;
      }
      for (const [f, l, cmd] of [["heating_on", "heating", "setHeatingOnOffState"], ["cooling_on", "cooling", "setCoolingOnOffState"]]) {
        if (ze[f] === undefined) continue;
        const swEnt = this._zoneEnt(z, f);
        if (!swEnt) { data[f] = ze[f]; continue; }
        viaEntity.push(f);
        calls.push({ label: `${z.name} ${l}`, domain: "switch", service: ze[f] ? "turn_on" : "turn_off", data: { entity_id: swEnt },
          ent: z.entity, desc: `${z.name}: ${l} ${ze[f] ? "on" : "off"}`, expect: (c) => c.includes(cmd), done: sentField(f, ze[f]),
          until: ((want) => () => (this._hass.states[swEnt] || {}).state === want)(ze[f] ? "on" : "off") });
      }
      const parts = [];
      if (ze.program !== undefined && !viaEntity.includes("program")) parts.push(tr("schedule P{0}", [ze.program]));
      for (const [f, l] of [["comfort_heating", "comfort"], ["eco_heating", "eco"], ["comfort_cooling", "cooling comfort"], ["eco_cooling", "cooling eco"]])
        if (ze[f] !== undefined && !viaEntity.includes(f)) parts.push(`${l} ${t1(ze[f])}°`);
      if (ze.zmode !== undefined) parts.push(ze.zmode === "manual" ? "manual mode" : "back to the schedule");
      if (ze.manual_temperature !== undefined) parts.push(tr("manual {0}°", [t1(ze.manual_temperature)]));
      if (ze.derogation_temperature !== undefined) parts.push(tr("override {0}°", [t1(ze.derogation_temperature)]));
      if (ze.derogation === false && !viaEntity.includes("derogation")) parts.push("override ended");
      if (ze.heating_on !== undefined && !viaEntity.includes("heating_on")) parts.push(`heating ${ze.heating_on ? "on" : "off"}`);
      if (ze.cooling_on !== undefined && !viaEntity.includes("cooling_on")) parts.push(`cooling ${ze.cooling_on ? "on" : "off"}`);
      if (Object.keys(data).length > 1) calls.push({
        label: z.name, service: "set_zone_settings", data,
        ent: z.entity, desc: `${z.name}: ${parts.join(", ")}`,
        expect: (c) => c.some((x) => /^set(Active|Comfort|Eco|Heating|Cooling|Derogation|PassAPC)/.test(x)),
        done: () => {
          const now = Date.now();
          const cur = this._edits.zones[z.entity] || {};
          for (const [f, v] of Object.entries(ze)) {
            if (viaEntity.includes(f)) continue;
            if (f === "derogation_temperature") this._sent[`${z.entity}|derogation`] = { value: true, at: now };
            else if (f === "derogation") this._sent[`${z.entity}|derogation`] = { value: false, at: now };
            else this._sent[`${z.entity}|${f}`] = { value: v, at: now };
            delete cur[f];
          }
          if (!Object.keys(cur).length) delete this._edits.zones[z.entity];
        },
      });
    }
    if (e.absence) {
      const a = e.absence;
      const ab = this._absenceDev();
      if (a.cancel) {
        calls.push({ label: "holiday", service: "cancel_absence", data: { entity_id: main },
          ent: main, desc: "Holiday cancelled", expect: (c) => c.includes("cancelAbsence"),
          done: () => { this._edits.absence = null; this._sent.absence = { value: JSON.stringify([ab.start, ab.end, ab.temp]), at: Date.now() }; } });
      } else {
        const local = (iso) => {
          const d = new Date(iso);
          const p2 = (n) => String(n).padStart(2, "0");
          return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}:00`;
        };
        const data = { entity_id: main, end: local(a.end) };
        if (a.start) data.start = local(a.start);
        if (a.temp !== undefined) data.heating_temperature = a.temp;
        calls.push({ label: "holiday", service: "set_absence", data,
          ent: main, desc: `Holiday ${a.start ? "from " + this._fmtDate(a.start) : "from now"} to ${this._fmtDate(a.end)}${a.temp !== undefined ? ` at ${t1(a.temp)}°` : ""}`,
          expect: (c) => c.some((x) => x.startsWith("setAbsence")),
          done: () => { this._edits.absence = null; this._sent.absence = { value: JSON.stringify([ab.start, ab.end, ab.temp]), at: Date.now() }; } });
      }
    }
    return calls;
  }

  async _save() {
    if (this._saving) return;
    const calls = this._plan();
    if (!calls.length) return;
    this._saving = true;
    const delay = Math.max(0, +this._cfg.save_delay || 0) * 1000;
    const t0 = Date.now();
    const sent = [];
    try {
      for (let i = 0; i < calls.length; i++) {
        const c = calls[i];
        this._status = { text: tr("Applying {0} ({1}/{2})…", [c.label, i + 1, calls.length]) };
        this._render(true);
        try {
          await this._hass.callService(c.domain || "overkiz", c.service, c.data);
        } catch (err) {
          const msg = (err && (err.message || err.code)) || err;
          this._status = { error: true, text: tr("Applying {0} failed: {1}. Nothing after it was sent; the pending changes are kept.", [c.label, msg]) };
          this._log(c.ent, `${c.desc} · failed in Home Assistant: ${msg}`);
          return;
        }
        c.done();
        sent.push(c);
        if (i < calls.length - 1) {
          // zone on / off: the next request only after the heating reports this one (a request sent while the previous
          // one was still running failed with a transport error, Child1 2026-12-19 10:24)
          if (c.until) {
            const w0 = Date.now();
            while (!c.until() && Date.now() - w0 < 20000) await sleep(500);
            if (!c.until()) {
              this._status = { error: true, text: tr("The heating did not confirm {0} within 20 s. Nothing after it was sent; the other pending changes are kept.", [c.label]) };
              this._log(c.ent, `${c.desc} · not confirmed, the following requests were not sent`);
              return;
            }
          }
          if (delay) await sleep(delay);
        }
      }
      this._status = { text: tr("Applied ({0} call{1}). Checking with the heating…", [calls.length, calls.length > 1 ? "s" : ""]) };
    } finally {
      this._saving = false;
      this._render(true);
      if (sent.length) this._verify(sent, t0);
    }
  }

  // ---------------------------------------------------------------- activity log

  // write an entry to HA's logbook (shared by all devices, also on HA's Activity page)
  _log(entity, message) {
    return this._hass.callService("logbook", "log", { name: "Zone Control", message, entity_id: entity }).catch(() => {});
  }

  // after a Save: one read of the controller's execution history (Overkiz diagnostics, admin only)
  // tells whether the heating accepted or rejected each request; the result goes to the logbook
  async _verify(sent, t0) {
    let execs = null;
    if (this._hass.user && this._hass.user.is_admin) {
      await sleep(10000);
      try {
        const entries = await this._hass.callWS({ type: "config_entries/get", domain: "overkiz" });
        for (const en of entries) {
          const r = await fetch(`/api/diagnostics/config_entry/${en.entry_id}`, { headers: { Authorization: `Bearer ${this._hass.auth.data.access_token}` } });
          if (!r.ok) continue;
          const d = await r.json();
          const hist = (d.data && d.data.execution_history) || [];
          if (!hist.length) continue;
          const pick = (x, re) => (x.match(re) || [])[1] || "";
          execs = hist.map(String).map((x) => ({
            t: +pick(x, /event_time=(\d+)/), state: pick(x, /state=<ExecutionState\.(\w+)/), fail: pick(x, /failure_type='(\w+)'/),
            label: pick(x, /label='([^']*)'/), cmds: [...x.matchAll(/command='(\w+)'/g)].map((m) => m[1]),
          })).filter((x) => x.label === "Home Assistant" && x.t >= t0 - 3000).sort((a, b) => a.t - b.t);
          break;
        }
      } catch (e) { execs = null; }
    }
    const used = new Set();
    const rejected = [];
    for (const c of sent) {
      let outcome = "sent";
      if (execs) {
        const k = execs.findIndex((x, i) => !used.has(i) && c.expect(x.cmds));
        if (k >= 0) {
          used.add(k);
          const x = execs[k];
          if (x.state === "COMPLETED") outcome = "accepted";
          else if (x.state === "FAILED") { outcome = `rejected by the heating (${x.fail.toLowerCase().replace(/_/g, " ")})`; rejected.push(c.desc); }
          else outcome = "sent, still running";
        } else outcome = "sent (nothing to change, or not confirmed)";
      }
      await this._log(c.ent, `${c.desc} · ${outcome}`);
    }
    if (rejected.length) this._status = { error: true, text: tr("Rejected by the heating: {0}.", [rejected.join("; ")]) };
    else if (execs) this._status = { text: sent.length > 1 ? tr("Applied: confirmed by the heating ({0} requests).", [sent.length]) : tr("Applied: confirmed by the heating.") };
    else this._status = { text: tr("Applied. The heating confirms within a minute or two.") };
    await sleep(1500); // the logbook needs a moment
    this._tpForce = Date.now(); // read the programmes again
    this._loadActivity(true);
    setTimeout(() => { this._tpForce = Date.now(); this._loadActivity(true); this._render(false); }, 6000); // and once more, in case it was slower
  }

  // entries: the card's logbook entries + changes seen in HA's history that the card did not make
  async _loadActivity(force) {
    const a = (this._act = this._act || { items: null, at: 0, open: false, busy: false });
    if (a.busy) { if (force) a.again = true; return; } // a forced refresh during a load runs after it
    if (!force && Date.now() - a.at < 5 * 60 * 1000) return;
    a.busy = true;
    try {
      const zones = this._zones();
      const main = this._cfg.entity;
      const ids = [main, ...zones.map((z) => z.entity)];
      const name = (id) => (id === main ? "" : ((zones.find((z) => z.entity === id) || {}).name || id) + ": ");
      const days = a.days || 1;
      const start = new Date(Date.now() - days * 24 * 3600e3).toISOString();
      const [lb, hist] = await Promise.all([
        this._hass.callWS({ type: "logbook/get_events", start_time: start, entity_ids: ids }),
        this._hass.callWS({ type: "history/history_during_period", start_time: start, entity_ids: ids,
          minimal_response: false, no_attributes: false, significant_changes_only: false }),
      ]);
      const items = (lb || []).filter((x) => x.name === "Zone Control" && x.message)
        .map((x) => ({ t: x.when * 1000, ent: x.entity_id, text: x.message, card: true }));
      // only the card's own entries hide a history change (the card already logged it)
      const cardNear = (ent, t) => items.some((x) => x.card && x.ent === ent && Math.abs(x.t - t) < 4 * 60 * 1000);
      const lastOut = {};
      for (const [ent, rows] of Object.entries(hist || {})) {
        let prev = null;
        for (const r of rows) {
          const at = r.a;
          if (!at) continue;
          const t = (r.lu || r.lc) * 1000;
          if (prev) {
            const out = [];
            if (ent === main) {
              if ("absence_start" in prev && (!!prev.absence_start !== !!at.absence_start || prev.absence_end !== at.absence_end))
                out.push(at.absence_start ? `Holiday planned ${this._fmtDate(at.absence_start)} to ${this._fmtDate(at.absence_end)}` : "Holiday cancelled");
              for (const q of PROGRAMS)
                if (prev.time_programs && at.time_programs && JSON.stringify(prev.time_programs[q]) !== JSON.stringify(at.time_programs[q]))
                  out.push(`Schedule P${q} changed`);
              if ("auto_switch" in prev && (prev.auto_switch !== at.auto_switch || prev.operating_mode !== at.operating_mode))
                out.push(`System: ${at.auto_switch === "on" ? "auto" : at.operating_mode === "stop" ? "off" : at.operating_mode}`);
            } else {
              if (prev.derogation === false && at.derogation === true) out.push(`override ${t1(at.heating_target_temperature)}° started`);
              if (prev.derogation === true && at.derogation === false) out.push("override ended");
              if (prev.heating_mode && at.heating_mode && prev.heating_mode !== at.heating_mode)
                out.push(at.heating_mode === "manu" ? `manual mode ${t1(at.heating_target_temperature)}°` : "back to the schedule");
              else if (at.heating_mode === "manu" && prev.heating_target_temperature !== undefined && prev.heating_target_temperature !== at.heating_target_temperature && !at.derogation)
                out.push(`manual ${t1(prev.heating_target_temperature)}° → ${t1(at.heating_target_temperature)}°`);
              if ("heating_on" in prev && prev.heating_on !== at.heating_on) out.push(`heating ${at.heating_on ? "on" : "off"}`);
              if ("cooling_on" in prev && prev.cooling_on !== at.cooling_on) out.push(`cooling ${at.cooling_on ? "on" : "off"}`);
              if (prev.active_heating_time_program !== undefined && prev.active_heating_time_program !== at.active_heating_time_program)
                out.push(`schedule P${prev.active_heating_time_program} → P${at.active_heating_time_program}`);
              for (const [f, l] of [["comfort_heating_temperature", "comfort"], ["eco_heating_temperature", "eco"]])
                if (prev[f] !== undefined && prev[f] !== at[f]) out.push(`${l} ${t1(prev[f])}° → ${t1(at[f])}°`);
            }
            if (out.length && !cardNear(ent, t)) {
              // the controller reports one change in several updates seconds apart: merge them
              const l = lastOut[ent];
              if (l && t - l.t0 < 10 * 1000) { // split updates of one change arrive within seconds
                const holiday = out.find((o) => o.startsWith("Holiday"));
                const rest = out.filter((o) => !o.startsWith("Holiday") && !l.parts.includes(o));
                l.parts = l.parts.filter((o) => !(holiday && o.startsWith("Holiday"))).concat(holiday ? [holiday] : [], rest);
                l.text = name(ent) + l.parts.join(", ");
              } else {
                const it = { t, t0: t, ent, parts: out, text: name(ent) + out.join(", "), card: false };
                items.push(it);
                lastOut[ent] = it;
              }
            }
          }
          prev = at;
        }
      }
      items.sort((x, y) => y.t - x.t);
      a.items = items.slice(0, days > 1 ? 50 : 15);
      a.loadedDays = days;
      a.at = Date.now();
    } catch (e) {
      a.items = a.items || [];
      a.at = Date.now(); // no retry storm: next try in 5 minutes (or after a Save)
    } finally {
      a.busy = false;
      this._render(true);
      if (a.again) { a.again = false; this._loadActivity(true); }
    }
  }

  _activityHtml() {
    const a = this._act || {};
    if (!a.items) { this._loadActivity(false); return `<section class="act"><h3>${tr("Activity")} <span class="muted">${tr("loading…")}</span></h3></section>`; }
    this._loadActivity(false); // refreshes at most every 5 minutes
    const when = (t) => {
      const d = new Date(t);
      const hm = fmt(d.getHours() * 60 + d.getMinutes());
      return d.toDateString() === new Date().toDateString() ? hm : `${d.toLocaleDateString(this._hass.language || undefined, { weekday: "short" })} ${hm}`;
    };
    const row = (x) => `<div class="ar ${/rejected|failed/.test(x.text) ? "bad" : ""}"><span class="at">${when(x.t)}</span>
      <span class="tx">${esc(x.text)}${x.card ? "" : `<span class="muted" title="${tra("Not changed with this card (room control, app or automation)")}"> ${tr("· outside the card")}</span>`}</span></div>`;
    const last = a.items.slice(0, 3); // collapsed: the last three
    return `<section class="act">
      <h3>${tr("Activity")} <span class="seg" role="radiogroup" aria-label="${tra("Period")}">
          <button data-act="act-days" data-v="1" class="${(a.days || 1) === 1 ? "sel" : ""}" aria-pressed="${(a.days || 1) === 1}">${bi("schedule")}24 h</button>
          <button data-act="act-days" data-v="7" class="${a.days === 7 ? "sel" : ""}" aria-pressed="${a.days === 7}">${bi("week")}${tr("7 days")}</button></span>
        ${a.busy && a.loadedDays !== (a.days || 1) ? `<span class="muted">${tr("loading…")}</span>` : ""}<span class="grow"></span>
        <span class="seg rt" role="radiogroup" aria-label="${tra("Activity list")}">
          <button data-act="act-show" data-v="1" class="${a.open ? "sel" : ""}" aria-pressed="${!!a.open}">${bi("show")}${tr("Show")}</button>
          <button data-act="act-show" data-v="0" class="${a.open ? "" : "sel"}" aria-pressed="${!a.open}">${bi("hide")}${tr("Hide")}</button></span></h3>
      ${a.open ? (a.items.length ? `<div class="alist">${a.items.map(row).join("")}</div>` : `<div class="muted">${tr("Nothing in this period.")}</div>`)
        : last.length ? `<div class="alist last">${last.map(row).join("")}</div>` : `<div class="muted">${tr("Nothing in this period.")}</div>`}
    </section>`;
  }
}

if (!customElements.get("overkiz-atlantic-zone-control-settings-card")) customElements.define("overkiz-atlantic-zone-control-settings-card", ZoneControlCard);

/*
 * Visual editor (dashboard "Edit card"): plain HTML inputs; talks to HA only through the documented
 * custom-card editor API (setConfig, hass, "config-changed" event). Entity fields suggest matching
 * entities while typing (any part of the id or the name).
 */
const EDITOR_COLOR_DEFAULTS = { heating: "#ff8100", cooling: "#2b9af9", drying: "#009688", pending: "#ffa600", sent: "#039be5", now: "#03a9f4" };

class ZoneControlCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._fill();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) this._build();
    this._fill();
  }

  _build() {
    this._built = true;
    const root = this.attachShadow({ mode: "open" });
    const colorRow = (k, label) => `
      <label>${label}</label>
      <div class="c"><input type="color" data-color="${k}" aria-label="${tra("{0} picker", [label])}">
        <input type="text" data-key="colors.${k}" placeholder="${tra("theme default")}" aria-label="${label}"></div>`;
    root.innerHTML = `
      <style>
        :host { display: block; }
        .f { display: grid; grid-template-columns: 130px minmax(0, 1fr); gap: 10px 12px; align-items: center; padding: 4px 0; }
        label { color: var(--secondary-text-color); font-size: var(--ha-font-size-m, 14px); }
        input, select, button { font: inherit; color: var(--primary-text-color); background: var(--card-background-color, transparent);
          border: 1px solid var(--divider-color); border-radius: var(--ha-border-radius-md, 8px); padding: 6px 8px; box-sizing: border-box; }
        input, select { width: 100%; }
        button { cursor: pointer; padding: 2px 8px; min-height: 28px; background: var(--secondary-background-color, rgba(127,127,127,.12)); }
        input[type=checkbox] { width: auto; } input[type=color] { width: 44px; height: 34px; padding: 2px; flex: none; }
        input[type=range] { padding: 0; }
        .c, .r { display: flex; gap: 8px; align-items: center; }
        .hint { grid-column: 2; color: var(--secondary-text-color); font-size: var(--ha-font-size-s, 12px); margin-top: -6px; }
        h4 { grid-column: 1 / -1; margin: 10px 0 0; font-weight: 500; }
        .ac { position: relative; }
        .sug { position: absolute; z-index: 10; left: 0; right: 0; top: calc(100% + 2px); max-height: 240px; overflow: auto; padding: 4px 0;
          background: var(--card-background-color, #fff); border: 1px solid var(--divider-color); border-radius: var(--ha-border-radius-md, 8px); box-shadow: 0 4px 14px rgba(0,0,0,.3); }
        .sug[hidden] { display: none; }
        .sug div { padding: 6px 10px; cursor: pointer; display: flex; gap: 8px; align-items: baseline; }
        .sug div.act, .sug div:hover { background: color-mix(in srgb, var(--primary-color) 18%, transparent); }
        .sug .id { color: var(--secondary-text-color); font-size: var(--ha-font-size-s, 12px); }
        .sug .none { color: var(--secondary-text-color); cursor: default; }
        mark { background: none; color: var(--primary-color); font-weight: 600; }
        .zl { display: flex; flex-direction: column; gap: 4px; }
        .zl .z { display: flex; gap: 6px; align-items: center; }
        .zl .z .n { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .zl .z .id { color: var(--secondary-text-color); font-size: var(--ha-font-size-s, 12px); }
        .zl.auto .z { opacity: .65; }
        .zl .head { display: flex; gap: 8px; align-items: center; color: var(--secondary-text-color); font-size: var(--ha-font-size-s, 12px); }
      </style>
      <div class="f">
        <label>${tr("Zone control")}</label>
        <div class="ac"><input type="text" data-key="entity" data-ac="main" autocomplete="off" placeholder="${tra("climate.zone_control")}"><div class="sug" hidden></div></div>
        <label>${tr("Title")}</label><input type="text" data-key="title" placeholder="${tra("Atlantic Zone Control Settings")}">
        <label>${tr("Thermostat icon")}</label><div class="r"><input type="checkbox" data-key="show_icon"></div>
        <label>${tr("Schedule view")}</label><select data-key="default_view">
          <option value="">${tr("Week (default)")}</option><option value="list">${tr("List")}</option></select>
        <label>${tr("Look")}</label><select data-key="look">
          <option value="">${tr("Standard")}</option><option value="material">${tr("Material (filled, no outlines)")}</option></select>
        <label style="align-self:start;margin-top:6px">${tr("Zones")}</label>
        <div><div class="zl"></div>
          <div class="ac" style="margin-top:6px"><input type="text" data-ac="zone" autocomplete="off" placeholder="${tra("Add a zone…")}"><div class="sug" hidden></div></div></div>
        <div class="hint">${tr("Shown in this order. Without a list the card shows every zone of the controller.")}</div>
        <h4>${tr("Colours")}</h4>
        ${colorRow("heating", tr("Heating"))}
        ${colorRow("cooling", tr("Cooling"))}
        ${colorRow("drying", tr("Drying"))}
        ${colorRow("pending", tr("Pending"))}
        ${colorRow("sent", tr("Applied"))}
        ${colorRow("now", tr("Now line"))}
        <div class="hint">${tr("Picker, a colour name (red, deep-orange, primary…) or any CSS colour; empty = theme.")}</div>
        <label>${tr("Fill strength")}</label><div class="r"><input type="range" min="0" max="100" step="5" data-key="fill_strength"><span class="fsv"></span></div>
        <div class="hint">${tr("How much colour in the fills; the rest is white (pastel). 100 = full colour.")}</div>
        <h4>${tr("Advanced")}</h4>
        <label>${tr("Apply delay (s)")}</label><input type="number" min="0" max="30" step="1" data-key="save_delay" placeholder="2">
        <div class="hint">${tr("Pause between the requests of one Apply (one per changed schedule, zone and the holiday). The Atlantic cloud is rate limited and refuses bursts; 2 s is proven to work. Lower values are untested.")}</div>
      </div>`;
    root.addEventListener("input", (ev) => { if (ev.target.dataset.ac) this._suggest(ev.target); else this._changed(ev, false); });
    root.addEventListener("change", (ev) => { if (!ev.target.dataset.ac || ev.target.dataset.key) this._changed(ev, true); });
    root.addEventListener("focusin", (ev) => { if (ev.target.dataset.ac) this._suggest(ev.target); });
    root.addEventListener("focusout", (ev) => { if (ev.target.dataset.ac) setTimeout(() => this._hideSug(ev.target), 150); });
    root.addEventListener("keydown", (ev) => this._key(ev));
    // mousedown (not click) so the pick happens before the field loses focus
    root.addEventListener("mousedown", (ev) => {
      const item = ev.target.closest && ev.target.closest(".sug div[data-id]");
      if (!item) return;
      ev.preventDefault();
      this._pick(item.closest(".ac").querySelector("input"), item.dataset.id);
    });
    root.addEventListener("click", (ev) => this._zoneClick(ev));
  }

  // ---- entity suggestions

  _candidates(kind) {
    const st = this._hass ? this._hass.states : {};
    const climates = Object.keys(st).filter((e) => e.startsWith("climate."));
    const preferred = kind === "main"
      ? (e) => !!st[e].attributes.time_programs
      : (e) => st[e].attributes.active_heating_time_program !== undefined;
    const taken = new Set([this._config.entity, ...this._zoneIds(false)]); // already listed (also the automatic list)
    return climates
      .filter((e) => kind === "main" || !taken.has(e))
      .map((e) => ({ id: e, name: st[e].attributes.friendly_name || "", pref: preferred(e) }))
      .sort((a, b) => (b.pref - a.pref) || a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
  }

  _suggest(input) {
    const box = input.parentElement.querySelector(".sug");
    const q = input.value.trim().toLowerCase();
    const all = this._candidates(input.dataset.ac);
    // a field that holds exactly an entity id shows everything (so it can be changed)
    const exact = all.some((c) => c.id === input.value.trim());
    const list = (q && !exact ? all.filter((c) => c.id.includes(q) || c.name.toLowerCase().includes(q)) : all).slice(0, 30);
    const hl = (t) => {
      if (!q || exact) return esc(t);
      const i = t.toLowerCase().indexOf(q);
      return i < 0 ? esc(t) : esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + q.length)) + "</mark>" + esc(t.slice(i + q.length));
    };
    input._sug = list;
    input._act = list.length ? 0 : -1;
    box.innerHTML = list.length
      ? list.map((c, i) => `<div data-id="${esc(c.id)}" class="${i === 0 ? "act" : ""}"><span>${hl(c.name || c.id)}</span><span class="id">${hl(c.id)}</span></div>`).join("")
      : `<div class="none">${tr("No matching climate entity")}</div>`;
    box.hidden = false;
  }

  _hideSug(input) {
    const box = input.parentElement.querySelector(".sug");
    if (box) box.hidden = true;
  }

  _key(ev) {
    const input = ev.target;
    if (!input.dataset || !input.dataset.ac) return;
    const box = input.parentElement.querySelector(".sug");
    const list = input._sug || [];
    if (ev.key === "Escape") { box.hidden = true; return; }
    if (box.hidden || !list.length) return;
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      ev.preventDefault();
      input._act = (input._act + (ev.key === "ArrowDown" ? 1 : -1) + list.length) % list.length;
      box.querySelectorAll("div[data-id]").forEach((d, i) => d.classList.toggle("act", i === input._act));
      box.querySelector("div.act")?.scrollIntoView({ block: "nearest" });
    } else if (ev.key === "Enter") {
      ev.preventDefault();
      if (input._act >= 0) this._pick(input, list[input._act].id);
    }
  }

  _pick(input, id) {
    this._hideSug(input);
    if (input.dataset.ac === "main") {
      input.value = id;
      this._commit({ ...this._config, entity: id });
    } else {
      input.value = "";
      this._setZones([...this._zoneIds(false), id]);
    }
  }

  // ---- zones list

  _autoZones() {
    const st = this._hass ? this._hass.states : {};
    return Object.keys(st)
      .filter((e) => e.startsWith("climate.") && e !== this._config.entity && st[e].attributes.active_heating_time_program !== undefined)
      .sort((a, b) => String(st[a].attributes.friendly_name).localeCompare(String(st[b].attributes.friendly_name)));
  }

  // explicit list, or the automatic one (when there is none) if withAuto
  _zoneIds(onlyExplicit) {
    const z = (this._config.zones || []).map((x) => (typeof x === "string" ? x : x.entity));
    return z.length || onlyExplicit === true ? z : this._autoZones();
  }

  _setZones(ids) {
    const old = Object.fromEntries((this._config.zones || []).filter((z) => typeof z === "object").map((z) => [z.entity, z]));
    const cfg = { ...this._config };
    if (ids === null) delete cfg.zones; else cfg.zones = ids.map((e) => old[e] || e); // keep names given in YAML
    this._commit(cfg);
  }

  _zoneClick(ev) {
    const b = ev.target.closest && ev.target.closest("button[data-z]");
    if (!b) return;
    if (b.dataset.z === "auto") { this._setZones(null); return; }
    const ids = this._zoneIds(false);
    const i = +b.dataset.i;
    if (b.dataset.z === "del") ids.splice(i, 1);
    if (b.dataset.z === "up" && i > 0) [ids[i - 1], ids[i]] = [ids[i], ids[i - 1]];
    if (b.dataset.z === "down" && i < ids.length - 1) [ids[i + 1], ids[i]] = [ids[i], ids[i + 1]];
    this._setZones(ids);
  }

  _renderZones() {
    const box = this.shadowRoot.querySelector(".zl");
    const st = this._hass ? this._hass.states : {};
    const explicit = (this._config.zones || []).length > 0;
    const ids = this._zoneIds(false);
    box.classList.toggle("auto", !explicit);
    box.innerHTML = (explicit
      ? `<div class="head">${tr("Fixed list")} <button data-z="auto" title="${tra("Show every zone of the controller again")}">${tr("Use automatic")}</button></div>`
      : `<div class="head">${tr("Automatic (every zone of the controller); change it to fix the list")}</div>`) +
      ids.map((e, i) => `<div class="z"><span class="n">${esc((st[e] && st[e].attributes.friendly_name) || e)} <span class="id">${esc(e)}</span></span>
        <button data-z="up" data-i="${i}" ${i === 0 ? "disabled" : ""} aria-label="${tra("Move up")}">↑</button>
        <button data-z="down" data-i="${i}" ${i === ids.length - 1 ? "disabled" : ""} aria-label="${tra("Move down")}">↓</button>
        <button data-z="del" data-i="${i}" aria-label="${tra("Remove")}">×</button></div>`).join("");
  }

  // ---- other fields

  _fill() {
    if (!this._built || !this._config) return;
    const root = this.shadowRoot;
    const c = this._config;
    for (const el of root.querySelectorAll("[data-key]")) {
      if (el === root.activeElement) continue;
      const key = el.dataset.key;
      const v = key.startsWith("colors.") ? (c.colors || {})[key.slice(7)] : c[key];
      if (el.type === "checkbox") el.checked = v !== false;
      else if (key === "fill_strength") el.value = v ?? 100;
      else el.value = v ?? "";
    }
    root.querySelector(".fsv").textContent = `${c.fill_strength ?? 100} %`;
    for (const el of root.querySelectorAll("[data-color]")) {
      const v = (c.colors || {})[el.dataset.color];
      el.value = /^#[0-9a-f]{6}$/i.test(v || "") ? v : EDITOR_COLOR_DEFAULTS[el.dataset.color];
    }
    this._renderZones();
  }

  _commit(cfg) {
    this._config = cfg;
    this._fill();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
  }

  _changed(ev, commit) {
    const el = ev.target;
    const cfg = { ...this._config, colors: { ...(this._config.colors || {}) } };
    if (el.dataset.color) {
      cfg.colors[el.dataset.color] = el.value;
    } else if (el.dataset.key) {
      const key = el.dataset.key;
      let v = el.type === "checkbox" ? el.checked : el.value;
      if (key === "entity" && !commit) return; // typed entity: taken when picked or when the field is left
      if (["fill_strength", "save_delay"].includes(key)) {
        v = v === "" ? undefined : Number(v);
      } else if (key === "show_icon") {
        v = v ? undefined : false;
      } else if (v === "") {
        v = undefined;
      }
      if (key.startsWith("colors.")) {
        if (v === undefined) delete cfg.colors[key.slice(7)]; else cfg.colors[key.slice(7)] = v;
      } else if (v === undefined) delete cfg[key];
      else cfg[key] = v;
    } else return;
    if (!Object.keys(cfg.colors).length) delete cfg.colors;
    this._config = cfg;
    this.shadowRoot.querySelector(".fsv").textContent = `${cfg.fill_strength ?? 100} %`;
    if (el.dataset.color) { const t = this.shadowRoot.querySelector(`[data-key="colors.${el.dataset.color}"]`); if (t) t.value = el.value; }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
  }
}
if (!customElements.get("overkiz-atlantic-zone-control-settings-card-editor")) customElements.define("overkiz-atlantic-zone-control-settings-card-editor", ZoneControlCardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "overkiz-atlantic-zone-control-settings-card"))
  window.customCards.push({
    type: "overkiz-atlantic-zone-control-settings-card",
    name: "Atlantic Zone Control Settings",
    description: "Atlantic Pass APC Zone Control (Overkiz integration): all zones with their schedule, comfort / eco temperatures and mode, the weekly schedules, holiday and system mode.",
    preview: true,
    // offered in the card picker for the zone control itself (the climate entity that holds the schedules)
    getEntitySuggestion: (hass, entityId) => {
      const st = entityId && entityId.startsWith("climate.") && hass && hass.states[entityId];
      if (!st || !st.attributes || st.attributes.zones_number === undefined || st.attributes.active_heating_time_program !== undefined) return null;
      return { config: { type: "custom:overkiz-atlantic-zone-control-settings-card", entity: entityId } };
    },
  });
}
{
/*
 * Zone Thermostat card: a thermostat dial for ONE zone of an Atlantic Zone Control (Pass APC, Overkiz).
 *
 * It looks like Home Assistant's thermostat card, but follows what the zone really does:
 *  - the dial shows the temperature the zone is driven to now (comfort / eco by its schedule, manual, holiday), not the
 *    last temperature that the climate entity reports as its target ("override" = the controller's temporary derogation
 *    over the schedule; "manual" = its manual mode: one temperature, no schedule, until the mode is changed);
 *  - a change (mode, dial) is only marked; the Apply button sends it and shows a spinner until the heating reports it;
 *  - below the dial: the programme the zone follows and its next change, comfort / eco temperatures, heating / cooling
 *    on-off
 *    (one switch for heating and cooling together, as in the Cozytouch app). These are pending until Save, then sent one request each, `save_delay` seconds apart.
 *
 * Plain HTML/SVG and theme CSS variables only (no HA-internal elements), same conventions as settings-card.js.
 *
 * Config:
 *   type: custom:overkiz-atlantic-zone-control-thermostat-card
 *   entity: climate.zone_control_guest        # the zone (required); with the zone control itself (climate.zone_control)
 *                                             # the card shows the system: mode Auto | Heat | Cool | Off and its zones
 *   zone_control: climate.zone_control        # optional, found automatically
 *   name: Guest                               # optional
 *   zone_control_path: /lovelace/heating-programs   # optional: the cog opens this view instead of the overlay
 *   show_icons: true                          # top right: History (the card's own 24 h chart)
 *   show_settings: true                       # top right: the icon that opens the Atlantic Zone Control Settings card: over the page,
 *                                             # or the view in zone_control_path when that is set
 *   window_pause: input_text.my_window_pause  # optional, a zone's card: an entity that is not empty / off while your own automation keeps
 *                                             # the zone off because a window is open: the history shows these pauses and lists their times
 *   look: material                            # filled controls without outlines or separator lines, 40 px high (Material themes)
 *   show_name: true                           # false inside a popup that has its own title
 *   save_delay: 2                             # seconds between requests
 *   colors: { heating, cooling, drying, error, away }   # as in the Zone Control card: HA colour names or CSS
 *                                             # colours; defaults are the theme's (away = off / unavailable)
 *   fill_strength: 100                        # 0-100: the dial's colour mixed with white (pastel), as in the Zone Control card
 *
 * As a popup from a button (needs browser_mod):
 *   tap_action:
 *     action: fire-dom-event
 *     browser_mod:
 *       service: browser_mod.popup
 *       data: { title: Guest, content: { type: custom:overkiz-atlantic-zone-control-thermostat-card, entity: climate.zone_control_guest, show_name: false } }
 */

const ZT_VERSION = "60+local1";
const ZT_DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const ZT_DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const ZT_PROGRAMS = ["1", "2", "3", "4"];
// zone settings the integration exposes as entities: [domain, Overkiz state name (end of the unique id)]
const ZT_ENTITIES = {
  program: ["select", "core:ActiveHeatingTimeProgramState"],
  program_cooling: ["select", "core:ActiveCoolingTimeProgramState"],
  comfort_heating: ["number", "core:ComfortHeatingTargetTemperatureState"],
  eco_heating: ["number", "core:EcoHeatingTargetTemperatureState"],
  comfort_cooling: ["number", "core:ComfortCoolingTargetTemperatureState"],
  eco_cooling: ["number", "core:EcoCoolingTargetTemperatureState"],
  heating_on: ["switch", "core:HeatingOnOffState"],
  cooling_on: ["switch", "core:CoolingOnOffState"],
  derogation: ["switch", "core:DerogationOnOffState"],
};
const ZT_KIND_WORDS = { comfort: "Comfort", eco: "Eco", manual: "Manual", override: "Override", holiday: "Holiday" };
// a theme can set these for the cards only: --overkiz-atlantic-zone-control-<name>-color
const ZT_COLORS = {
  heating: "var(--overkiz-atlantic-zone-control-heating-color, var(--state-climate-heat-color, #ff8100))",
  cooling: "var(--overkiz-atlantic-zone-control-cooling-color, var(--state-climate-cool-color, #2b9af9))",
  // not the theme's --state-climate-dry-color: that one is an orange close to heating
  drying: "var(--overkiz-atlantic-zone-control-drying-color, #009688)",
  pending: "var(--overkiz-atlantic-zone-control-pending-color, var(--warning-color, #ffa600))",
  sent: "var(--overkiz-atlantic-zone-control-sent-color, var(--info-color, #039be5))",
  error: "var(--overkiz-atlantic-zone-control-error-color, var(--error-color, #db4437))",
  away: "var(--overkiz-atlantic-zone-control-away-color, var(--state-unavailable-color, var(--disabled-text-color, #9e9e9e)))", // --disabled-color is black in some themes
};
// mdi icons, inlined: clock-outline, hand-back-right-outline, chart-box-outline, thermostat, check, stop-circle-outline
const ZT_ICONS = {
  programme: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z",
  override: "M6,2H18V8H18V8L14,12L18,16V16H18V22H6V16H6V16L10,12L6,8V8H6V2M16,16.5L12,12.5L8,16.5V20H16V16.5M12,11.5L16,7.5V4H8V7.5L12,11.5M10,6H14V6.75L12,8.75L10,6.75V6Z", // timer-sand
  manual: "M21 7C21 5.62 19.88 4.5 18.5 4.5C18.33 4.5 18.16 4.5 18 4.55V4C18 2.62 16.88 1.5 15.5 1.5C15.27 1.5 15.04 1.53 14.83 1.59C14.46 .66 13.56 0 12.5 0C11.27 0 10.25 .89 10.04 2.06C9.87 2 9.69 2 9.5 2C8.12 2 7 3.12 7 4.5V10.39C6.66 10.08 6.24 9.85 5.78 9.73L5 9.5C4.18 9.29 3.31 9.61 2.82 10.35C2.44 10.92 2.42 11.66 2.67 12.3L5.23 18.73C6.5 21.91 9.57 24 13 24C17.42 24 21 20.42 21 16V7M19 16C19 19.31 16.31 22 13 22C10.39 22 8.05 20.41 7.09 18L4.5 11.45L5 11.59C5.5 11.71 5.85 12.05 6 12.5L7 15H9V4.5C9 4.22 9.22 4 9.5 4S10 4.22 10 4.5V12H12V2.5C12 2.22 12.22 2 12.5 2S13 2.22 13 2.5V12H15V4C15 3.72 15.22 3.5 15.5 3.5S16 3.72 16 4V12H18V7C18 6.72 18.22 6.5 18.5 6.5S19 6.72 19 7V16Z",
  history: "M9 17H7V10H9V17M13 17H11V7H13V17M17 17H15V13H17V17M19 19H5V5H19V19.1M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z",
  zc: "M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z", // thermostat, as in the Zone Control card's title
  // thermostat-auto, fire, snowflake, power: the icons Home Assistant uses for these modes
  drying: "M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z", // water-percent
  auto: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22C12.4 22 12.7 22 13.1 21.9L15.4 15.3L14.8 14.7C15.5 14 16 13 16 11.9C16 11.2 15.8 10.5 15.4 9.9L17.6 7.7C18.5 9 19 10.4 19 12H20C20.3 12 20.6 12.1 20.8 12.2C20.8 12.2 20.9 12.2 20.9 12.3C21.3 12.5 21.7 12.9 21.9 13.4C22 12.9 22 12.5 22 12C22 6.5 17.5 2 12 2M14 8.6C13.4 8.2 12.7 8 12 8C9.8 8 8 9.8 8 12C8 13.1 8.4 14.1 9.2 14.8L7.1 16.9C5.8 15.7 5 13.9 5 12C5 8.1 8.1 5 12 5C13.6 5 15 5.5 16.2 6.4L14 8.6M20 14H18L14.8 23H16.7L17.4 21H20.6L21.3 23H23.2L20 14M17.8 19.7L19 16L20.2 19.7H17.8Z",
  heating: "M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z",
  cooling: "M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z",
  power: "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13",
  // sofa, leaf (the icons Home Assistant uses for the comfort and eco presets), beach
  comfort: "M12.5 7C12.5 5.89 13.39 5 14.5 5H18C19.1 5 20 5.9 20 7V9.16C18.84 9.57 18 10.67 18 11.97V14H12.5V7M6 11.96V14H11.5V7C11.5 5.89 10.61 5 9.5 5H6C4.9 5 4 5.9 4 7V9.15C5.16 9.56 6 10.67 6 11.96M20.66 10.03C19.68 10.19 19 11.12 19 12.12V15H5V12C5 10.9 4.11 10 3 10S1 10.9 1 12V17C1 18.1 1.9 19 3 19V21H5V19H19V21H21V19C22.1 19 23 18.1 23 17V12C23 10.79 21.91 9.82 20.66 10.03Z",
  eco: "M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z",
  holiday: "M15,18.54C17.13,18.21 19.5,18 22,18V22H5C5,21.35 8.2,19.86 13,18.9V12.4C12.16,12.65 11.45,13.21 11,13.95C10.39,12.93 9.27,12.25 8,12.25C6.73,12.25 5.61,12.93 5,13.95C5.03,10.37 8.5,7.43 13,7.04V7A1,1 0 0,1 14,6A1,1 0 0,1 15,7V7.04C19.5,7.43 22.96,10.37 23,13.95C22.39,12.93 21.27,12.25 20,12.25C18.73,12.25 17.61,12.93 17,13.95C16.55,13.21 15.84,12.65 15,12.39V18.54M7,2A5,5 0 0,1 2,7V2H7Z",
  cancel: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
  zcog: "M22 12.66C21.07 12.24 20.07 12 19 12C19 10.43 18.5 9 17.6 7.81L15.43 10C15.79 10.57 16 11.26 16 12C16 12.24 16 12.5 15.94 12.7C13.61 13.84 12 16.23 12 19C12 20.07 12.24 21.07 12.66 22C12.44 22 12.22 22 12 22C10.69 22 9.39 21.74 8.17 21.24C6.96 20.74 5.86 20 4.93 19.07C3.05 17.2 2 14.65 2 12C2 9.35 3.05 6.8 4.93 4.93C5.86 4 6.96 3.26 8.17 2.76C9.39 2.26 10.69 2 12 2C17.5 2 22 6.47 22 12C22 12.22 22 12.44 22 12.66M12 5C10.14 5 8.36 5.74 7.05 7.05C5.74 8.36 5 10.14 5 12C5 13.93 5.78 15.68 7.05 16.95L9.17 14.83C8.45 14.1 8 13.1 8 12C8 10.94 8.42 9.92 9.17 9.17C9.92 8.42 10.94 8 12 8C12.74 8 13.43 8.21 14 8.56L16.19 6.4C15 5.5 13.57 5 12 5M23.83 20.64C23.89 20.53 23.87 20.39 23.77 20.32L22.72 19.5C22.74 19.33 22.75 19.16 22.75 19C22.75 18.84 22.74 18.67 22.72 18.5L23.77 17.68C23.87 17.61 23.89 17.5 23.83 17.36L22.83 15.64C22.77 15.53 22.64 15.5 22.53 15.53L21.28 16L21.14 15.91C20.91 15.77 20.7 15.64 20.44 15.54L20.25 14.21C20.23 14.09 20.13 14 20 14H18C17.88 14 17.77 14.09 17.75 14.21L17.57 15.54C17.3 15.64 17.09 15.78 16.86 15.92L16.72 16L15.5 15.53C15.37 15.5 15.23 15.53 15.17 15.64L14.17 17.36C14.11 17.5 14.14 17.61 14.23 17.68L15.29 18.5L15.29 18.53C15.27 18.69 15.25 18.84 15.25 19C15.25 19.16 15.27 19.31 15.29 19.47C15.29 19.5 15.29 19.5 15.29 19.5L14.23 20.32C14.14 20.39 14.11 20.53 14.17 20.64L15.17 22.37C15.23 22.5 15.37 22.5 15.5 22.5L16.72 21.97C17 22.17 17.25 22.34 17.57 22.47L17.75 23.79C17.77 23.91 17.88 24 18 24H20C20.13 24 20.23 23.91 20.25 23.79L20.44 22.47C20.75 22.34 21 22.17 21.28 21.97L22.53 22.5C22.64 22.5 22.77 22.5 22.83 22.37L23.83 20.64M19 17.25C19.97 17.25 20.75 18.03 20.75 19C20.75 19.97 19.96 20.75 19 20.75C18.04 20.75 17.25 19.97 17.25 19C17.25 18.03 18.03 17.25 19 17.25Z", // thermostat-cog: open the Zone Control card
  apply: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z",
  off: "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4M9,9V15H15V9",
};
const ZT_SETTLE_S = 80; // after zone on / off: the integration refreshes the target 60 s later
const ZT_STEP_TIMEOUT_S = 20; // between the requests of one Apply
const ZT_CONFIRM_TIMEOUT_S = 90; // how long Apply waits for the heating to report the change
const ZT_SENT_TIMEOUT_MS = 5 * 60 * 1000;
// dial geometry: a 270° arc that starts bottom-left, as on HA's thermostat card
const ZT_SIZE = 320;
const ZT_C = ZT_SIZE / 2;
const ZT_H = 272; // the arc ends above the bottom of the circle
const ZT_R = 132;
const ZT_START = 135;
const ZT_SWEEP = 270;

const ztFmt = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
const ztToMin = (t) => {
  const p = String(t || "").split(":");
  return p.length < 2 ? NaN : +p[0] * 60 + +p[1];
};
const ztEsc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ztNum = (v) => (v === null || v === undefined || v === "" || isNaN(+v) ? null : +v);
const ztT1 = (v) => oazcTemp(v); // one decimal, the profile's decimal separator
const ztHalf = (v) => Math.round(v * 2) / 2;
const ztSleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ztColor = (value) =>
  !value ? null : /^[a-z][a-z-]*$/.test(value) && !["transparent", "currentcolor", "inherit"].includes(value) ? `var(--${value}-color, ${value})` : value;
const ztPoint = (deg, r = ZT_R) => {
  const rad = (deg * Math.PI) / 180;
  return [ZT_C + r * Math.cos(rad), ZT_C + r * Math.sin(rad)];
};
const ztArc = (from, to) => {
  if (to - from < 0.01) return "";
  const [x1, y1] = ztPoint(from);
  const [x2, y2] = ztPoint(to);
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${ZT_R} ${ZT_R} 0 ${to - from > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};

class ZoneThermostatCard extends HTMLElement {
  static getConfigElement() { return document.createElement("overkiz-atlantic-zone-control-thermostat-card-editor"); }

  static getStubConfig(hass) {
    const zone = Object.keys(hass.states).find((e) => e.startsWith("climate.") && hass.states[e].attributes.active_heating_time_program !== undefined);
    return { entity: zone || "climate.zone" };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("overkiz-atlantic-zone-control-thermostat-card: 'entity' (the zone's climate entity) is required");
    this._cfg = config;
    if (config.look === "material") this.setAttribute("look", "material"); else this.removeAttribute("look");
    this._colors = { ...ZT_COLORS };
    for (const [k, v] of Object.entries(config.colors || {})) if (ZT_COLORS[k] && ztColor(v)) this._colors[k] = ztColor(v);
    const fs = Number(config.fill_strength);
    this._fill = Number.isFinite(fs) ? Math.min(100, Math.max(0, fs)) : 100;
    this._e = this._e || {};
    this._sent = this._sent || {};
    this._sig = null;
    if (this._root) { this._root.querySelector("style").textContent = this._css(); this._render(); }
  }

  getCardSize() { return 9; }
  getGridOptions() { return { columns: 6, min_columns: 6, rows: "auto" }; }

  set hass(hass) {
    this._hass = hass;
    oazcSetLanguage(hass);
    if (this._ovCard) this._ovCard.hass = hass;
    this._render();
  }

  connectedCallback() {
    if (!this._root) this._build();
    this._tick = setInterval(() => this._render(), 30000); // sent time-outs
    this._render();
  }

  disconnectedCallback() {
    clearInterval(this._tick);
    clearInterval(this._histTick);
    clearInterval(this._settleTick);
    if (!this._ovDetached) this._closeSettings(); // an overlay that replaced a popup outlives the card in it
  }

  // true when the card sits in a dialog or popup (browser_mod popup, dialog): anything added to the page body would appear under it
  _inDialog() {
    for (let n = this; n; n = n.parentNode || n.host) if (n.nodeType === 1 && /dialog|popup/i.test(n.localName)) return true;
    return false;
  }

  // ------------------------------------------------------------------ data

  get _st() { return this._hass && this._hass.states[this._cfg.entity]; }
  get _a() { return (this._st && this._st.attributes) || {}; }

  get _mainId() {
    if (this._cfg.zone_control) return this._cfg.zone_control;
    if (this._st && this._st.attributes.active_heating_time_program === undefined && this._st.attributes.operating_mode !== undefined) return this._cfg.entity;
    if (this._mainFound && this._hass.states[this._mainFound]) return this._mainFound;
    this._mainFound = Object.keys(this._hass.states).find(
      (e) => e.startsWith("climate.") && this._hass.states[e].attributes.zones_number !== undefined
    ) || Object.keys(this._hass.states).find(
      (e) => e.startsWith("climate.") && e !== this._cfg.entity && (this._hass.states[e].attributes.hvac_modes || []).includes("auto") && this._cfg.entity.startsWith(e)
    );
    return this._mainFound;
  }
  get _main() { return this._hass && this._mainId && this._hass.states[this._mainId]; }

  // the card's entity is the zone control itself: show the system instead of a zone
  get _isSystem() {
    const a = this._a;
    return a.active_heating_time_program === undefined && (a.zones_number !== undefined || a.operating_mode !== undefined || (a.hvac_modes || []).includes("auto"));
  }

  // the system's mode as its switch shows it: auto (heating/cooling switch on), heating, cooling, off
  _systemDev() {
    const st = this._st;
    if (!st) return null;
    if (st.attributes.auto_switch === "on" || st.state === "auto") return "auto";
    return { heating: "heating", cooling: "cooling", drying: "drying", stop: "off" }[st.attributes.operating_mode] || { heat: "heating", cool: "cooling", dry: "drying", off: "off" }[st.state] || null;
  }

  _zoneList() {
    const h = this._hass;
    return Object.keys(h.states)
      .filter((e) => e.startsWith("climate.") && e !== this._cfg.entity && h.states[e].attributes.active_heating_time_program !== undefined)
      .sort((x, y) => String(h.states[x].attributes.friendly_name).localeCompare(String(h.states[y].attributes.friendly_name)));
  }

  // heating | cooling | drying | stop | null (unknown)
  _mode() {
    const m = this._main;
    if (!m) return null;
    const op = m.attributes.operating_mode;
    if (op === "heating" || op === "cooling" || op === "drying" || op === "stop") return op;
    return { heat: "heating", cool: "cooling", dry: "drying", off: "stop" }[m.state] || null;
  }

  _view() { return this._viewSel || (this._mode() === "cooling" ? "cooling" : "heating"); }

  _loadEnts() {
    if (this._ents || this._entsLoading) return;
    this._entsLoading = true;
    this._hass.callWS({ type: "config/entity_registry/list" }).then((list) => {
      const zone = list.find((e) => e.entity_id === this._cfg.entity);
      const map = {};
      if (zone) {
        for (const e of list) {
          if (e.platform !== zone.platform || !String(e.unique_id).startsWith(zone.unique_id + "-")) continue;
          for (const [field, def] of Object.entries(ZT_ENTITIES))
            if (e.entity_id.startsWith(def[0] + ".") && e.unique_id === `${zone.unique_id}-${def[1]}`) map[field] = e.entity_id;
        }
      }
      // the zone's room thermometer: the device right after the zone (zone …#8 -> sensor …#9-core:TemperatureState)
      const zm = zone && String(zone.unique_id).match(/^(.*#)(\d+)$/);
      if (zm) {
        const uid = `${zm[1]}${+zm[2] + 1}-core:TemperatureState`;
        const t = list.find((e) => e.platform === zone.platform && e.unique_id === uid && e.entity_id.startsWith("sensor.") && !e.disabled_by);
        if (t) map.room = t.entity_id;
      }
      this._ents = map;
      this._render(true);
    }).catch(() => { this._ents = {}; }).finally(() => { this._entsLoading = false; });
  }

  _ent(field) {
    if (!this._ents) { this._loadEnts(); return null; }
    const id = this._ents[field];
    const st = id && this._hass.states[id];
    return st && st.state !== "unavailable" && st.state !== "unknown" ? id : null;
  }

  // the value on the heating
  _dev(field) {
    const a = this._a;
    const ent = this._ent(field);
    if (ent) {
      const v = this._hass.states[ent].state;
      if (field === "heating_on" || field === "cooling_on" || field === "derogation") return v === "on";
      return field === "program" || field === "program_cooling" ? String(v) : ztNum(v);
    }
    switch (field) {
      case "program": return a.active_heating_time_program !== undefined ? String(a.active_heating_time_program) : null;
      case "heating_on": return a.heating_on === undefined ? null : a.heating_on;
      case "cooling_on": return a.cooling_on === undefined ? null : a.cooling_on;
      case "derogation": return a.derogation === undefined ? null : a.derogation === true;
      case "comfort_heating": return ztNum(a.comfort_heating_temperature);
      case "eco_heating": return ztNum(a.eco_heating_temperature);
      case "comfort_cooling": return ztNum(a.comfort_cooling_temperature);
      case "eco_cooling": return ztNum(a.eco_cooling_temperature);
      default: return null;
    }
  }

  // what the card shows: the pending edit, else the value on the heating
  _val(field) { return this._e[field] !== undefined ? this._e[field] : this._dev(field); }

  _setEdit(field, value) {
    if (value === undefined || (field !== "ovr" && value === this._dev(field))) delete this._e[field];
    else this._e[field] = value;
  }

  _limits(mode) {
    const a = this._a;
    return mode === "cooling"
      ? [ztNum(a.minimum_cooling_temperature) ?? 18, ztNum(a.maximum_cooling_temperature) ?? 27]
      : [ztNum(a.minimum_heating_temperature) ?? 16, ztNum(a.maximum_heating_temperature) ?? 24];
  }

  _holiday() {
    const m = (this._main && this._main.attributes) || {};
    return { active: !!m.absence_active || this._a.heating_profile === "absence", end: m.absence_end || null, temp: ztNum(m.absence_heating_temperature) };
  }

  // the time programmes, from the integration's action when it exists, else from the attribute of the local patch
  _progs() {
    const main = this._main;
    const attr = main && main.attributes.time_programs;
    const svc = this._hass.services && this._hass.services.overkiz;
    if (!main || !svc || !svc.get_time_programs) return attr || null;
    const stamp = `${main.last_updated}|${Math.floor(Date.now() / 60000)}`;
    if (stamp !== this._tpStamp && !this._tpLoading) {
      this._tpStamp = stamp;
      this._tpLoading = true;
      this._hass.callWS({ type: "call_service", domain: "overkiz", service: "get_time_programs", target: { entity_id: this._mainId }, return_response: true })
        .then((r) => {
          const res = r && r.response && r.response[this._mainId];
          if (res && res.time_programs) { this._tp = res.time_programs; this._tpFailed = false; } else this._tpFailed = true;
        })
        .catch(() => { this._tpFailed = true; })
        .finally(() => { this._tpLoading = false; this._render(true); });
    }
    return this._tp || (this._tpFailed ? attr : null) || null;
  }

  _windows(p, day) {
    const progs = this._progs() || {};
    return ((progs[p] || {})[day] || [])
      .map((w) => ({ s: ztToMin(w.start), e: ztToMin(w.end) }))
      .filter((w) => !isNaN(w.s) && !isNaN(w.e) && w.e > w.s)
      .sort((x, y) => x.s - y.s);
  }

  // the next change of the programme on the heating: "13:30 eco", "Mon 07:00 comfort"
  _nextChange(prog = this._dev("program")) {
    if (!prog || !this._progs()) return "";
    const now = new Date();
    const today = (now.getDay() + 6) % 7;
    const m = now.getHours() * 60 + now.getMinutes();
    for (let k = 0; k < 8; k++) {
      const d = (today + k) % 7;
      for (const w of this._windows(prog, ZT_DAYS[d])) {
        const day = k === 0 ? "" : `${tr(ZT_DAY_LABELS[d])} `;
        if (k === 0 && w.s <= m && m < w.e) return `${day}${ztFmt(w.e)} eco`;
        if (k > 0 || w.s > m) return `${day}${ztFmt(w.s)} comfort`;
      }
    }
    return tr("no comfort period in this programme");
  }

  // what the zone does now: { state, kind, target }
  _now() {
    const a = this._a;
    const mode = this._mode();
    if (!this._st || this._st.state === "unavailable") return { state: "unavailable" };
    if (mode === "stop") return { state: "sysoff" };
    if (mode === "drying") return { state: "sysdry" };
    if (mode !== "heating" && mode !== "cooling") return { state: "unknown" };
    if (this._dev(mode === "cooling" ? "cooling_on" : "heating_on") === false) return { state: "zoneoff" };
    const hol = this._holiday();
    if (hol.active) return { state: "on", kind: "holiday", target: ztNum(a.current_target_temperature) ?? hol.temp };
    const own = ztNum(mode === "cooling" ? a.cooling_target_temperature ?? a.target_temp_high : a.heating_target_temperature ?? a.target_temp_low);
    if (this._dev("derogation") === true) return { state: "on", kind: "override", target: own };
    if (this._devManual()) return { state: "on", kind: "manual", target: own };
    const t = ztNum(a.current_target_temperature);
    const c = this._dev(mode === "cooling" ? "comfort_cooling" : "comfort_heating");
    const e = this._dev(mode === "cooling" ? "eco_cooling" : "eco_heating");
    let kind = "";
    if (t !== null && c !== e) kind = t === c ? "comfort" : t === e ? "eco" : "";
    if (!kind) {
      const p = mode === "cooling" ? a.cooling_profile : a.heating_profile;
      kind = p === "comfort" || p === "eco" ? p : "";
    }
    // without the attribute of the local patch, fall back to the temperature of the programme's period
    return { state: "on", kind, target: t ?? (kind === "comfort" ? c : kind === "eco" ? e : null) };
  }

  // the zone's own mode on the heating: manual ("manu") instead of its schedule
  _devManual() { return this._a.heating_mode === "manu" || this._a.cooling_mode === "manu"; }

  // the mode shown, pending changes included: off | override | manual | programme
  _curMode(now) {
    const h = this._val("heating_on");
    const c = this._val("cooling_on");
    if ((h !== null || c !== null) && h !== true && c !== true) return "off";
    const e = this._e;
    if (e.ovr !== undefined) return "override";
    if (e.zmode) return e.zmode === "manual" ? "manual" : "programme";
    if (e.ovr_end) return this._devManual() ? "manual" : "programme";
    if (now.kind === "override") return "override";
    return now.kind === "manual" || this._devManual() ? "manual" : "programme";
  }

  _sentState(field) {
    const s = this._sent[field];
    if (!s) return false;
    if (Date.now() - s.at > ZT_SENT_TIMEOUT_MS || (s.value !== null && this._dev(field) === s.value)) { delete this._sent[field]; return false; }
    return true;
  }

  _pending() { return Object.keys(this._e); }

  // ------------------------------------------------------------------ rendering

  _build() {
    this._root = this.attachShadow({ mode: "open" });
    this._root.innerHTML = `<style>${this._css()}</style><ha-card><div class="zt"></div></ha-card>`;
    this._box = this._root.querySelector(".zt");
    this._box.addEventListener("click", (ev) => this._onClick(ev));
    this._box.addEventListener("pointerdown", (ev) => { this._onPointerDown(ev); this._onHistMove(ev); });
    this._box.addEventListener("pointermove", (ev) => { this._onPointerMove(ev); this._onHistMove(ev); });
    this._box.addEventListener("pointerleave", () => this._histHide());
    this._box.addEventListener("pointerup", (ev) => { this._onTapUp(ev); this._onPointerUp(ev); });
    this._box.addEventListener("pointercancel", (ev) => { this._tap = null; this._onPointerUp(ev); });
    this._box.addEventListener("keydown", (ev) => this._onKey(ev));
  }

  _css() {
    return `
      :host { display: block; }
      ha-card { padding: var(--ha-space-4, 16px); box-sizing: border-box; height: 100%; }
      .zt { font-family: var(--mdc-typography-font-family, var(--ha-font-family-body, inherit)); container-type: inline-size; color: var(--primary-text-color, var(--ha-color-text-primary)); font-size: var(--ha-font-size-m, 14px);
            --zt-pend: ${this._colors.pending}; --zt-sent: ${this._colors.sent}; --zt-err: ${this._colors.error}; --zt-away: ${this._colors.away}; }
      .zt.heating { --zt-cur: ${this._colors.heating}; }
      .zt.cooling { --zt-cur: ${this._colors.cooling}; }
      .zt { --zt-acc: ${this._colors.heating}; } .zt.fc { --zt-acc: ${this._colors.cooling}; }
      .zt.idle { --zt-cur: ${this._colors.away}; }
      .zt.drying { --zt-cur: ${this._colors.drying}; --zt-acc: ${this._colors.drying}; }
      .hi { margin-left: auto; display: inline-flex; gap: 2px; align-self: center; }
      button.ib { width: 36px; height: 36px; min-height: 36px; padding: 0; border: 0; background: transparent; display: inline-flex; align-items: center; justify-content: center;
                  color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
      button.ib:hover { color: var(--primary-text-color, var(--ha-color-text-primary)); background: var(--oazc-tonal, var(--secondary-background-color, rgba(127,127,127,.12))); }
      button.ib .ic { width: 22px; height: 22px; }
      .head { display: flex; align-items: baseline; gap: var(--ha-space-2, 8px); margin-bottom: var(--ha-space-1, 4px); }
      .title { font-size: var(--ha-font-size-xl, 20px); font-weight: 500; display: inline-flex; align-items: center; gap: 8px; }
      .title .ic { width: 24px; height: 24px; }
      .head { align-items: center; }
      .muted { color: var(--secondary-text-color, var(--ha-color-text-secondary)); font-size: var(--ha-font-size-s, 12px); }
      .dial { position: relative; max-width: 320px; margin: 0 auto; }
      .zt.heating .dial::before, .zt.cooling .dial::before, .zt.drying .dial::before { content: ""; position: absolute; left: 12%; width: 76%; top: 14.1%; aspect-ratio: 1; border-radius: 50%;
        background: radial-gradient(closest-side, var(--zt-acc) 0%, transparent 100%); opacity: .15; pointer-events: none; }
      .dial svg { display: block; position: relative; width: 100%; height: auto; touch-action: pan-y; overflow: visible; }
      /* only the knob (with a wider invisible grip) keeps a touch for itself; everywhere else on the dial a swipe scrolls the page */
      .grab { fill: transparent; stroke: none; }
      .dial:not(.ro):not(.off) .knob, .dial:not(.ro):not(.off) .grab { touch-action: none; cursor: grab; }
      .track { fill: none; stroke: var(--divider-color, rgba(127,127,127,.3)); stroke-width: 22; stroke-linecap: round; opacity: .55; }
      .fill { fill: none; stroke: color-mix(in srgb, var(--zt-cur) ${this._fill}%, white); stroke-width: 22; stroke-linecap: round; }
      .dial.off .fill.sys { display: block; opacity: .85; }
      .zl { display: grid; grid-template-columns: minmax(0, 1fr) auto auto auto 1.2em minmax(84px, auto); gap: var(--ha-space-2, 8px) var(--ha-space-2, 8px); align-items: baseline;
            border-top: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary))); margin-top: var(--ha-space-3, 12px); padding-top: var(--ha-space-3, 12px); font-variant-numeric: tabular-nums; }
      .zl .zv { text-align: right; white-space: nowrap; }
      .zl .zk { font-weight: 500; min-width: 1em; text-align: center; }
      .zl .zx { text-align: right; white-space: nowrap; }
      .lgd b { font-weight: 600; color: var(--primary-text-color, var(--ha-color-text-primary)); }
      .lgd { border-top: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary))); margin-top: var(--ha-space-3, 12px); padding-top: var(--ha-space-2, 8px); text-align: center; }
      .knob { fill: var(--card-background-color, #fff); stroke: var(--zt-cur); stroke-width: 5; cursor: grab; }
      .knob.drag { cursor: grabbing; }
      .room { fill: var(--primary-text-color, #000); opacity: .55; }
      .dial.off .knob, .dial.off .fill { display: none; }
      .hit { fill: none; stroke: transparent; stroke-width: 46; cursor: pointer; }
      .dial.off .hit, .dial.ro .hit, .dial.ro .knob { cursor: default; }
      .dial.ro .fill, .dial.ro .knob { stroke: var(--zt-away); }
      .dial.ro button.round { border-color: var(--zt-away); }
      .center { position: absolute; inset: 0; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; text-align: center; padding: 15% 22% 0; }
      .center > * { pointer-events: auto; }
      .kind { font-size: var(--ha-font-size-l, 16px); font-weight: 500; color: var(--zt-acc); min-height: 20px; white-space: nowrap;
        display: flex; align-items: center; justify-content: center; gap: 4px; }
      .kind .ic { width: 20px; height: 20px; }
      .kind.quiet { color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
      .kind.sysfn { min-height: 44px; }
      .kind.sysfn .ic { width: 44px; height: 44px; }
      .kind .sep { opacity: 0.7; }
      .big.acc { color: var(--zt-acc); }
      .big { font-size: 56px; line-height: 1.05; font-variant-numeric: tabular-nums; font-weight: 400; white-space: nowrap; }
      .big small { font-size: var(--ha-font-size-2xl, 24px); }
      .big sup { font-size: var(--ha-font-size-l, 16px); vertical-align: top; position: relative; top: 8px; margin-left: 2px; }
      .big.word { font-size: 30px; line-height: 1.6; }
      .big.word.wi { display: flex; align-items: center; justify-content: center; gap: 8px; }
      .big.word.wi .ic { width: 30px; height: 30px; }
      .cur { font-size: var(--ha-font-size-m, 14px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); margin-top: 2px; }
      .pm { display: flex; gap: var(--ha-space-4, 16px); margin-top: var(--ha-space-2, 8px); }
      button { font: inherit; color: var(--primary-text-color, var(--ha-color-text-primary)); background: var(--oazc-tonal, var(--secondary-background-color, rgba(127,127,127,.12)));
               border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); border-radius: var(--ha-border-radius-pill, 9999px); padding: var(--ha-space-1, 4px) 10px; cursor: pointer; min-height: 32px; }
      button:hover:not(:disabled) { border-color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); }
      button:focus-visible, .knob:focus-visible { outline: 2px solid var(--ha-color-focus, var(--primary-color)); outline-offset: 2px; }
      button:disabled { opacity: .45; cursor: default; }
      button.round { width: 40px; height: 40px; padding: 0; font-size: var(--ha-font-size-xl, 20px); line-height: 1; background: transparent; border-color: var(--zt-cur); }
      button.prim { background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); color: var(--text-primary-color, #fff); border-color: transparent; }
      .gap { height: var(--ha-space-3, 12px); }
      .ovr { display: flex; align-items: center; justify-content: center; gap: var(--ha-space-2, 8px); flex-wrap: wrap; min-height: 40px; margin: var(--ha-space-1, 4px) 0 var(--ha-space-3, 12px); text-align: center; }
      .rows { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: var(--ha-space-2, 8px) var(--ha-space-3, 12px); align-items: center;
              padding-top: var(--ha-space-1, 4px); } /* no line between the dial and the buttons (user) */
      .rows + .rows { margin-top: var(--ha-space-3, 12px); }
      .rows .l { color: var(--secondary-text-color, var(--ha-color-text-secondary)); }
      .rows .l button { color: var(--primary-text-color, var(--ha-color-text-primary)); }
      .rows .c { justify-self: end; display: flex; align-items: center; gap: var(--ha-space-2, 8px); flex-wrap: wrap; justify-content: flex-end; }
      .rows .mid { grid-column: 1 / -1; justify-self: center; justify-content: center; }
      .rows .full { grid-column: 1 / -1; justify-self: end; margin-top: -4px; }
      .seg { display: inline-flex; border: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); border-radius: var(--ha-border-radius-pill, 9999px); overflow: hidden; }
      .seg button { border: 0; border-radius: 0; background: transparent; min-width: 36px; padding: var(--ha-space-1, 4px) 10px; font-weight: normal; }
      .seg button + button { border-left: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); }
      .seg button.sel { background: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); color: var(--text-primary-color, #fff); }
      .seg button { display: inline-flex; align-items: center; justify-content: center; gap: 4px; }
      .ic { width: 18px; height: 18px; fill: currentColor; flex: none; }
      button.prim { display: inline-flex; align-items: center; gap: 6px; opacity: 1; }
      button.zcb { display: inline-flex; align-items: center; gap: 6px; }
      /* narrow card (phone): Auto | Heat over Cool | Off */
      @container (max-width: 340px) {
        .seg.sys { display: grid; grid-template-columns: 1fr 1fr; border-radius: var(--ha-border-radius-lg, 12px); }
        .seg.sys button:nth-child(3) { border-left: 0; }
        .seg.sys button:nth-child(n+3) { border-top: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); }
      }
      /* phones: Schedule | Manual over Override | Off */
      @container (max-width: 420px) {
        .seg.zmodes { display: grid; grid-template-columns: 1fr 1fr; border-radius: var(--ha-border-radius-lg, 12px); }
        .seg.zmodes button:nth-child(3) { border-left: 0; }
        .seg.zmodes button:nth-child(n+3) { border-top: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); }
      }
      .seg.act button.sel:disabled { opacity: 1; }
      .spin { animation: zt-spin 0.9s linear infinite; }
      .spin circle { fill: none; stroke: currentColor; stroke-width: 3; stroke-dasharray: 38 19; stroke-linecap: round; }
      @keyframes zt-spin { to { transform: rotate(360deg); } }
      .hist { border-top: 1px solid var(--oazc-sep, var(--primary-text-color, var(--ha-color-text-primary))); margin-top: var(--ha-space-3, 12px); padding-top: var(--ha-space-2, 8px); }
      .hist { position: relative; }
      .hist svg { display: block; width: 100%; height: auto; touch-action: pan-y; }
      .hist .xh { stroke: var(--primary-text-color, #000); stroke-width: 1; pointer-events: none; }
      .hist .tip { position: absolute; top: 12px; z-index: 2; pointer-events: none; padding: 6px 8px; border-radius: var(--ha-border-radius-sm, 4px); white-space: nowrap;
                   background: var(--card-background-color, #fff); border: 1px solid var(--divider-color, #888); box-shadow: 0 2px 6px rgba(0,0,0,.3);
                   font-size: var(--ha-font-size-s, 12px); line-height: 1.4; font-variant-numeric: tabular-nums; }
      .hist .ax { stroke: var(--secondary-text-color, #888); stroke-width: .5; opacity: .5; }
      .hist text { fill: var(--secondary-text-color, #888); font-size: var(--ha-font-size-xs, 10px); }
      .hist .room { fill: none; stroke: var(--primary-text-color, #000); stroke-width: 1.5; stroke-linejoin: round; }
      .hist .comf { fill: none; stroke: var(--zt-hist); stroke-width: 1.5; }
      .hist .eco { fill: none; stroke: var(--zt-hist); stroke-width: 1.5; stroke-dasharray: 5 4; }
      button.lnk { border: 0; background: none; min-height: 0; padding: 0; color: var(--primary-color, var(--ha-color-fill-primary-loud-resting)); text-decoration: underline; font-size: inherit; }
      .hist .lg + .lg { margin-top: 2px; }
      .hist .lg { display: flex; gap: var(--ha-space-3, 12px); flex-wrap: wrap; justify-content: center; font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, #888); }
      .hist .lg svg { display: inline-block; width: 22px; height: 6px; vertical-align: middle; }
      .hist .lg i { display: inline-block; width: 18px; border-top: 2px solid; vertical-align: middle; margin-right: 4px; }
      .stepper { display: inline-flex; align-items: center; gap: 2px; }
      .stepper .v { min-width: 44px; text-align: center; padding: var(--ha-space-1, 4px) 2px; border-radius: var(--ha-border-radius-md, 8px); font-variant-numeric: tabular-nums; }
      .stepper button { min-width: 32px; padding: 0; font-weight: 600; }
      .foot { display: flex; align-items: center; gap: var(--ha-space-2, 8px); flex-wrap: wrap; margin-top: var(--ha-space-3, 12px);
              border-top: 1px solid var(--oazc-line, var(--divider-color, var(--ha-color-border-neutral-quiet))); padding-top: var(--ha-space-3, 12px); }
      .foot .rt { margin-left: auto; display: flex; gap: var(--ha-space-2, 8px); }
      .msg { margin-top: var(--ha-space-2, 8px); font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color, var(--ha-color-text-secondary)); min-height: 16px; text-align: center; }
      .msg .ic { width: 14px; height: 14px; vertical-align: -2px; margin-right: 6px; }
      .msg.bad { color: var(--zt-err); }
      .banner { padding: var(--ha-space-2, 8px); border-radius: var(--ha-border-radius-sm, 4px); margin: 0 0 var(--ha-space-2, 8px);
                background: color-mix(in srgb, var(--b) 12%, transparent); border-left: 4px solid var(--b); }
      .banner.warn { --b: var(--warning-color, #ffa600); } .banner.info { --b: var(--info-color, #039be5); } .banner.err { --b: var(--error-color, #db4437); }
      @media (pointer: coarse) { button, .seg button { min-height: 40px; } .stepper button { min-width: 40px; } }
    
      /* look: material = filled shapes without outlines or separator lines, 40 px controls (for Material themes) */
      :host([look="material"]) { --oazc-line: transparent;
        --oazc-tonal: color-mix(in srgb, var(--primary-text-color, #888) 9%, transparent); }
      :host([look="material"]) .seg { background: var(--oazc-tonal); border-color: transparent; }
      :host([look="material"]) .seg button { border-radius: var(--ha-border-radius-pill, 9999px) !important; }
      :host([look="material"]) .seg button:not(.on):not(.sel):not(.pend):not(.sent) { background: transparent; }
      :host([look="material"]) button:hover:not(:disabled) { border-color: transparent; filter: brightness(1.12); }
      :host([look="material"]) button { transition: transform 80ms ease-out, filter 120ms ease-out; }
      :host([look="material"]) button:active:not(:disabled) { transform: scale(.96); filter: brightness(1.3); }
      @media (prefers-reduced-motion: reduce) { :host([look="material"]) button { transition: none; } :host([look="material"]) button:active:not(:disabled) { transform: none; } }
      :host([look="material"]) input, :host([look="material"]) select { background: var(--oazc-tonal); border-color: transparent; border-radius: var(--ha-border-radius-lg, 12px); }
      :host([look="material"]) button:not(.ib):not(.lnk), :host([look="material"]) .seg button { min-height: 40px; }
      :host([look="material"]) button.round { border-color: transparent; background: var(--oazc-tonal); }
    `;
  }

  _signature() {
    const h = this._hass;
    const ids = [this._cfg.entity, this._mainId, ...Object.values(this._ents || {})];
    return JSON.stringify([
      ids.map((id) => (id && h.states[id] ? h.states[id].last_updated : null)),
      this._e, Object.keys(this._sent), this._viewSel, this._status, this._saving, !!this._wait, this._hist && [this._hist.open, this._hist.at, this._hist.loading], !!this._tp, Math.floor(Date.now() / 30000),
    ]);
  }

  _render(force) {
    if (!this._root || !this._hass || !this._cfg) return;
    if (this._drag) return; // the dial is updated directly while dragging
    this._checkWait();
    const sig = this._signature();
    if (!force && sig === this._sig) return;
    this._sig = sig;
    const st = this._st;
    if (!st) {
      this._box.innerHTML = `<div class="banner err">${tr("Zone {0} was not found. Check the entity of this card.", [ztEsc(this._cfg.entity)])}</div>`;
      return;
    }
    if (this._isSystem) { this._renderSystem(); return; }
    const mode = this._mode();
    const now = this._now();
    this._box.className = `zt ${now.state === "sysdry" ? "drying" : now.state === "on" || this._e.ovr !== undefined ? (mode === "cooling" ? "cooling" : "heating") : "idle"} ${mode === "cooling" ? "fc" : ""}`;
    const name = this._cfg.name || this._a.friendly_name || this._cfg.entity;
    this._box.innerHTML = `
      ${this._headHtml(this._cfg.name || tr("Zone: {0}", [name]))}
      ${this._bannerHtml(now)}
      ${this._dialHtml(now, mode)}
      ${this._overrideHtml(now, mode)}
      ${this._rowsHtml(mode)}
      ${this._msgHtml()}
      ${this._histHtml()}`;
    this._glide();
  }

  // ------------------------------------------------------------------ the system (zone control entity)

  _renderSystem() {
    const a = this._a;
    const op = this._mode();
    const dev = this._systemDev();
    const sel = this._e.system !== undefined ? this._e.system : dev;
    const pend = this._e.system !== undefined;
    const sent = !pend && !!this._sent.system && Date.now() - this._sent.system.at < ZT_SENT_TIMEOUT_MS && dev !== this._sent.system.value;
    if (this._sent.system && !sent) delete this._sent.system;
    this._box.className = `zt ${op === "cooling" ? "cooling" : op === "heating" ? "heating" : op === "drying" ? "drying" : "idle"} ${op === "cooling" ? "fc" : ""}`;
    const name = this._cfg.name || a.friendly_name || this._cfg.entity;
    const banners = [];
    if (this._st.state === "unavailable") banners.push(`<div class="banner warn">${tr("The zone control is not available. Home Assistant shows the last known values; changes can't be sent.")}</div>`);
    if (ztNum(a.error_code)) banners.push(`<div class="banner err">${tr("The heating reports error {0}. Check the controller or the Cozytouch app.", [ztEsc(a.error_code)])}</div>`);
    if (a.absence_active) {
      const until = a.absence_end ? ` until ${new Date(a.absence_end).toLocaleString(this._hass.language || undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}` : "";
      banners.push(`<div class="banner info">${tr("Holiday{0}: all zones are kept at the holiday temperature.", [until])}</div>`);
    } else if (a.absence_planned && a.absence_start) {
      banners.push(`<div class="banner info">${tr("Holiday planned from {0}.", [new Date(a.absence_start).toLocaleString(this._hass.language || undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })])}</div>`);
    }
    const words = { auto: tr("Auto"), heating: tr("Heating"), cooling: tr("Cooling"), drying: tr("Drying"), off: tr("Off") };
    const sub = dev === "auto" ? (op === "cooling" ? "cooling" : op === "heating" ? "heating" : "") : "";
    const arc = ztArc(ZT_START, ZT_START + ZT_SWEEP);
    // per zone: name, room >>> target with the letter of what it does now, and the next change of its schedule
    const letters = { comfort: "C", eco: "E", manual: "M", override: "T", holiday: "H", drying: "D" };
    const zones = this._zoneList().map((id) => {
      const za = this._hass.states[id].attributes;
      const m = op === "cooling" ? "cooling" : "heating";
      const off = op === "stop" || za[`${m}_on`] === false;
      let kind = "";
      let target = ztNum(za.current_target_temperature);
      // while drying the zones run at their cooling targets, outside the schedule: D, no next change
      if (!off && op === "drying") kind = "drying";
      else if (!off) {
        const c = ztNum(za[`comfort_${m}_temperature`]);
        const e = ztNum(za[`eco_${m}_temperature`]);
        if (a.absence_active || za.heating_profile === "absence") kind = "holiday";
        else if (za.derogation === true) { kind = "override"; target = ztNum(za[`${m}_target_temperature`]) ?? target; }
        else if (za.heating_mode === "manu" || za.cooling_mode === "manu") { kind = "manual"; target = ztNum(za[`${m}_target_temperature`]) ?? target; }
        else if (target !== null && c !== e && (target === c || target === e)) kind = target === c ? "comfort" : "eco";
        else { const p = za[`${m}_profile`]; kind = p === "comfort" || p === "eco" ? p : ""; }
      }
      const prog = za.active_heating_time_program;
      let next = !off && (kind === "comfort" || kind === "eco") && prog !== undefined ? this._nextChange(String(prog)) : "";
      next = next.startsWith("no ") ? "" : next.replace(/ comfort$/, " C").replace(/ eco$/, " E");
      const label = String(za.friendly_name || id).replace(new RegExp(`^${String(name).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*`, "i"), "") || za.friendly_name || id;
      return `<span class="zn">${ztEsc(label)}</span>
        <span class="zv">${ztT1(ztNum(za.current_temperature))}°</span><span class="muted">&gt;&gt;</span><span class="zv">${off ? "–" : `${ztT1(target)}°`}</span>
        <span class="zk" ${kind === "drying" ? `style="color: ${this._colors.drying}"` : ""} title="${ztEsc(tr(off ? "off" : kind === "drying" ? "dry" : kind || ""))}">${off ? "O" : letters[kind] || ""}</span>
        <span class="zx muted">${ztEsc(next)}</span>`;
    }).join("");
    const act = this._actHtml();
    this._box.innerHTML = `
      ${this._headHtml(this._cfg.name || tr("All Zones"))}
      ${banners.join("")}
      <div class="dial off">
        <svg viewBox="0 0 ${ZT_SIZE} ${ZT_H}" role="img" aria-label="${tra("System mode")}">
          <path class="track" d="${arc}"/>
          ${dev && dev !== "off" ? `<path class="fill sys" d="${arc}"/>` : ""}
        </svg>
        <div class="center">
          <div class="kind sysfn">${sub ? this._fnIcon(sub) : dev === "drying" ? this._icon("drying", tr("Drying")) : ""}</div>
          <div class="big word ${dev && dev !== "off" ? "acc" : ""}">${ztEsc(words[dev] || "–")}</div>
          <div class="cur">${this._zoneList().length} ${tr("zones")}</div>
        </div>
      </div>
      <div class="gap"></div>
      <div class="rows"><span class="c mid"><span class="seg sys">${["auto", "heating", "cooling", "drying", "off"].map((m) =>
        `<button data-act="system" data-v="${m}" class="${sel === m ? "sel" : ""}" aria-pressed="${sel === m}" ${this._busy ? "disabled" : ""}
          title="${{ auto: tr("The heating chooses heating or cooling itself"), heating: tr("Heating only"), cooling: tr("Cooling only"), drying: tr("Drying only"), off: tr("Switch the whole system off") }[m]}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ZT_ICONS[m === "off" ? "power" : m]}"/></svg>${{ auto: tr("Auto"), heating: tr("Heat"), cooling: tr("Cool"), drying: tr("Dry"), off: tr("Off") }[m]}</button>`).join("")}</span></span>${act}</div>
      ${this._msgHtml()}
      ${zones ? `<div class="zl">${zones}</div>
      <div class="lgd muted"><b>C</b> ${tr("comfort ·")} <b>E</b> ${tr("eco ·")} <b>M</b> ${tr("manual ·")} <b>T</b> ${tr("override ·")} <b>H</b> ${tr("holiday ·")} <b>D</b> ${tr("dry ·")} <b>O</b> ${tr("off · time = next change · temperatures in °C")}</div>` : ""}
      ${this._histHtml()}`;
  }

  // what Apply is doing, directly under the button
  // the thermometer entity, only when it reads what the zone reports as room temperature
  _roomSensor() {
    const id = (this._ents || {}).room;
    const st = id && this._hass.states[id];
    const a = ztNum(st && st.state);
    const b = ztNum(this._a.current_temperature);
    return a !== null && b !== null && Math.abs(a - b) <= 0.5 ? id : null;
  }

  _icon(k, title) {
    return `<svg class="ic" viewBox="0 0 24 24" ${title ? `role="img" aria-label="${title}"` : `aria-hidden="true"`}>${title ? `<title>${title}</title>` : ""}<path d="${ZT_ICONS[k]}"/></svg>`;
  }

  // heating = flame, cooling = snowflake (in the ring's colour)
  _fnIcon(mode) { return mode === "cooling" ? this._icon("cooling", tr("Cooling")) : this._icon("heating", tr("Heating")); }

  _msgHtml() {
    const st = this._status;
    return st ? `<div class="msg ${st.error ? "bad" : ""}" role="status">${st.spin ? `<svg class="ic spin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg>` : ""}${ztEsc(st.text)}</div>` : `<div role="status"></div>`;
  }

  _systemCalls(mode) {
    const id = this._cfg.entity;
    const hvac = { auto: "auto", heating: "heat", cooling: "cool", drying: "dry", off: "off" };
    const desc = `System: ${{ auto: "auto (heating/cooling switch)", heating: "heating", cooling: "cooling", drying: "drying", off: "off" }[mode]}`;
    const calls = [];
    // auto only turns the heating/cooling switch on, so from "off" or drying start heating first
    if (mode === "auto" && (this._systemDev() === "off" || this._systemDev() === "drying"))
      calls.push({ label: tr("the system mode (heating first)"), domain: "climate", service: "set_hvac_mode", data: { entity_id: id, hvac_mode: "heat" }, desc: "System: heating (before auto)" });
    calls.push({ label: tr("the system mode"), domain: "climate", service: "set_hvac_mode", data: { entity_id: id, hvac_mode: hvac[mode] }, desc });
    return calls;
  }

  // title + top right: history (the card's own 24 h chart) and Zone Control
  _headHtml(name) {
    const title = this._cfg.show_name === false ? "" : `<span class="title">${this._icon("zc")}${ztEsc(name)}</span>`;
    const ib = (v, label) => `<button class="ib" data-act="info" data-v="${v}" aria-label="${label}" title="${label}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ZT_ICONS[v]}"/></svg></button>`;
    const zc = this._cfg.show_settings !== false ? `<button class="ib" data-act="open-zc" aria-label="${tra("Zone Control settings")}" title="${tra("Zone Control settings: schedules, comfort and eco temperatures, holiday, all zones")}">${this._icon("zcog")}</button>` : "";
    const hist = this._cfg.show_icons === false ? "" : ib("history", tr("History of the last 24 hours"));
    const icons = zc || hist ? `<span class="hi">${hist}${zc}</span>` : "";
    return title || icons ? `<div class="head">${title}${icons}</div>` : "";
  }

  _bannerHtml(now) {
    if (now.state === "unavailable") return `<div class="banner warn">${tr("The zone is not available. Home Assistant shows the last known values; changes can't be sent.")}</div>`;
    if (now.state === "sysdry") return `<div class="banner info">${tr("The heating system is drying. Choose another mode in Zone Control to heat or cool this zone.")}</div>`;
    if (now.state === "sysoff") return `<div class="banner info">${tr("The heating system is off. Switch it on in Zone Control to heat or cool this zone.")}</div>`;
    if (now.state === "on" && now.kind === "holiday") {
      const end = this._holiday().end;
      const until = end ? ` until ${new Date(end).toLocaleString(this._hass.language || undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}` : "";
      return `<div class="banner info">${tr("Holiday{0}: the zone is kept at the holiday temperature. End the holiday in Zone Control to change it.", [until])}</div>`;
    }
    return "";
  }

  // the temperature on the dial: the pending override or manual temperature, else what the zone is driven to
  _dialValue(now) { return this._e.ovr ?? this._e.man ?? (now.state === "on" ? now.target : null); }

  // a zone that is off counts once switching it on is chosen (Off -> Manual in one Apply)
  _canOverride(now) {
    if (now.state === "zoneoff") return !this._holiday().active && (this._e.heating_on === true || this._e.cooling_on === true);
    return now.state === "on" && now.kind !== "holiday";
  }

  // the dial and - / + set a temperature only in Manual or Override mode (running or being started)
  _dialOn(now) {
    const goingOff = this._e.heating_on === false || this._e.cooling_on === false;
    const m = this._curMode(now);
    return this._canOverride(now) && !goingOff && (m === "override" || m === "manual");
  }

  // the arc and the knob glide to a new value: − / +, a click on the ring, a value from the heating.
  // Not while the knob is dragged (it follows the pointer), not with "reduce motion".
  _glide() {
    const to = this._angNow;
    const from = this._angShown;
    this._angShown = to;
    const same = to && from && from.mode === to.mode && Math.abs(from.ang - to.ang) < 0.5;
    if (same && !this._noGlide) { if (this._glideOn) this._glideOn(); return; } // a redraw during a glide: keep gliding
    cancelAnimationFrame(this._glideRaf);
    this._glideOn = null;
    if (!to || !from || same || from.mode !== to.mode || this._noGlide) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t0 = performance.now();
    const D = 260;
    const draw = (ang) => {
      const fill = this._root.querySelector(".dial .fill");
      const knob = this._root.querySelector(".dial .knob");
      const d = to.mode === "cooling" ? ztArc(ang, ZT_START + ZT_SWEEP) : ztArc(ZT_START, ang);
      if (fill && d) fill.setAttribute("d", d);
      if (knob) { const [x, y] = ztPoint(ang); knob.setAttribute("cx", x.toFixed(2)); knob.setAttribute("cy", y.toFixed(2)); }
    };
    const at = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / D)); return from.ang + (to.ang - from.ang) * (1 - Math.pow(1 - k, 3)); }; // ease-out
    const step = (t) => {
      draw(at(t));
      if (t - t0 < D) this._glideRaf = requestAnimationFrame(step); else this._glideOn = null;
    };
    this._glideOn = () => draw(at(performance.now()));
    draw(from.ang);
    this._glideRaf = requestAnimationFrame(step);
  }

  _angle(v, lim) {
    const f = Math.min(1, Math.max(0, (v - lim[0]) / (lim[1] - lim[0])));
    return ZT_START + ZT_SWEEP * f;
  }

  _dialHtml(now, mode) {
    const lim = this._limits(mode);
    const goingOff = this._e.heating_on === false || this._e.cooling_on === false; // Off chosen, not applied yet
    const value = goingOff ? null : this._dialValue(now);
    const pend = !goingOff && (this._e.ovr !== undefined || this._e.man !== undefined);
    const sent = !pend && (this._sentState("derogation_temperature") || this._sentState("manual_temperature"));
    const can = this._dialOn(now);
    const dialCls = goingOff ? "off" : this._canOverride(now) ? (can ? "" : "ro") : "off";
    const room = ztNum(this._a.current_temperature);
    let fill = "";
    let knob = "";
    if (value !== null) {
      const ang = this._angle(value, lim);
      this._angNow = { ang, mode };
      const d = mode === "cooling" ? ztArc(ang, ZT_START + ZT_SWEEP) : ztArc(ZT_START, ang);
      fill = d ? `<path class="fill ${pend ? "pend" : sent ? "sent" : ""}" d="${d}"/>` : "";
      const [x, y] = ztPoint(ang);
      knob = `<circle class="grab" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="44" data-knob="1" aria-hidden="true"/><circle class="knob ${pend ? "pend" : ""}" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="13" tabindex="${can ? 0 : -1}" role="slider"
        aria-label="${tra("Temperature")}" aria-valuemin="${lim[0]}" aria-valuemax="${lim[1]}" aria-valuenow="${value}" data-knob="1"/>`;
    }
    if (value === null) this._angNow = null;
    let roomDot = "";
    if (room !== null) {
      const [x, y] = ztPoint(this._angle(room, lim));
      roomDot = `<circle class="room" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="4"><title>${tr("Room: {0} °C", [ztT1(room)])}</title></circle>`;
    }
    const words = { sysoff: tr("System off"), zoneoff: mode === "cooling" ? tr("Cooling off") : tr("Heating off"), unavailable: tr("Unavailable"), unknown: "" };
    let kind;
    let big;
    const fn = this._fnIcon(mode); // what the system does (flame / snowflake), next to the zone's mode
    const kd = (k) => `<div class="kind">${this._icon(k)}${tr(ZT_KIND_WORDS[k])}<span class="sep">·</span>${fn}</div>`;
    // a mode chosen but not applied yet shows here at once
    const e = this._e;
    const cm = this._curMode(now);
    if (e.heating_on === false || e.cooling_on === false) {
      kind = `<div class="kind"></div>`; // the big "Off" below says it
    } else if (pend || ((e.ovr_end || e.zmode) && (cm === "manual" || cm === "override"))) {
      kind = kd(cm === "manual" ? "manual" : "override");
    } else if (e.ovr_end || e.zmode || e.heating_on === true || e.cooling_on === true) {
      kind = `<div class="kind">${this._icon("programme")}${tr("Schedule")}<span class="sep">·</span>${fn}</div>`;
    } else if (now.state === "on") {
      kind = ZT_KIND_WORDS[now.kind] ? kd(now.kind) : `<div class="kind">${fn}</div>`;
    } else {
      kind = `<div class="kind"></div>`;
    }
    if (value !== null) {
      const [i, f] = (+value).toFixed(1).split(".");
      big = `<div class="big" title="${pend ? tr("New temperature, not sent yet") : tr("The temperature this zone is driven to now")}">${i}<small>${oazcDecimal}${f}</small><sup>°C</sup></div>`;
    } else {
      big = now.state === "zoneoff" || goingOff ? `<div class="big word wi">${this._icon("off")}${tr("Off")}</div>`
        : now.state === "sysdry" ? `<div class="big word wi acc">${this._icon("drying")}${tr("Drying")}</div>` : `<div class="big word">${ztEsc(words[now.state] ?? "–")}</div>`;
    }
    return `
      <div class="dial ${dialCls}" data-dial="1">
        <svg viewBox="0 0 ${ZT_SIZE} ${ZT_H}" role="img" aria-label="${tra("Thermostat dial")}">
          <path class="track" d="${ztArc(ZT_START, ZT_START + ZT_SWEEP)}"/>
          ${fill}
          <path class="hit" d="${ztArc(ZT_START, ZT_START + ZT_SWEEP)}" data-hit="1"/>
          ${roomDot}
          ${knob}
        </svg>
        <div class="center">
          ${kind}
          ${big}
          <div class="cur">${room === null ? "" : tr("Currently {0} °C", [ztT1(room)])}</div>
          <div class="pm">
            <button class="round" data-act="ovr-step" data-d="-0.5" ${can ? "" : "disabled"} aria-label="${tra("Lower the temperature by 0.5°")}" title="${tra("0.5° lower")}">−</button>
            <button class="round" data-act="ovr-step" data-d="0.5" ${can ? "" : "disabled"} aria-label="${tra("Raise the temperature by 0.5°")}" title="${tra("0.5° higher")}">+</button>
          </div>
        </div>
      </div>`;
  }

  _overrideHtml() {
    return `<div class="gap"></div>`;
  }

  // Schedule | Manual | Override | Off. Manual = the controller's manual mode (one temperature, no schedule, until the mode
  // is changed); Override = a temporary temperature over the schedule (until ended); Off = the zone off (heating and cooling together, as
  // in the Cozytouch app: with only one of them off the heating reports a target of 8, seen 2026-12-19). Which programme
  // the zone follows is chosen in Zone Control.
  _modeHtml(next) {
    const now = this._now();
    const h = this._val("heating_on");
    const c = this._val("cooling_on");
    const hasSw = h !== null || c !== null;
    const off = hasSw && h !== true && c !== true;
    const mixed = hasSw && !off && (h === false || c === false);
    const swPend = this._e.heating_on !== undefined || this._e.cooling_on !== undefined;
    const swSent = !swPend && (this._sentState("heating_on") || this._sentState("cooling_on"));
    const cur = this._curMode(now);
    const ed = this._e;
    const pend = swPend || ed.ovr !== undefined || !!ed.ovr_end || ed.zmode !== undefined || ed.man !== undefined;
    const st = this._st.state !== "unavailable" && !this._busy;
    const canManual = st && (this._canOverride(now) || (swPend && off && now.kind !== "holiday" && now.state === "on")
      || (now.state === "zoneoff" && hasSw && !this._holiday().active));
    const prog = this._dev("program");
    const info = mixed ? tr("Now: heating {0}, cooling {1}. Choose a mode to set both.", [h ? tr("on") : tr("off"), c ? tr("on") : tr("off")])
      : off ? "" : [prog ? tr("Programme P{0}", [prog]) : "", next && !next.startsWith("no ") ? tr("next change {0}", [next]) : next].filter(Boolean).join(" · ");
    const btn = (v, label, tip, enabled) => `<button data-act="mode" data-v="${v}" class="${cur === v ? `sel ${pend ? "pend" : swSent ? "sent" : ""}` : ""}"
      aria-pressed="${cur === v}" ${enabled ? "" : "disabled"} title="${tip}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ZT_ICONS[v]}"/></svg>${label}</button>`;
    return `<span class="c mid"><span class="seg zmodes">
        ${btn("programme", tr("Schedule"), tr("Follow the schedule (comfort and eco periods)"), st)}
        ${btn("manual", tr("Manual"), tr("Hold one temperature, without the schedule, until you change the mode"), canManual)}
        ${btn("override", tr("Override"), tr("A temporary temperature over the schedule, until it is ended"), canManual)}
        ${hasSw ? btn("off", tr("Off"), tr("Switch this zone off"), st) : ""}</span></span>
      ${mixed ? `<span class="muted full">${ztEsc(info)}</span>` : ""}
      ${this._actHtml()}`;
  }

  // Cancel | Apply: own line under the mode row while there are changes (a spinner until the heating confirms)
  _actHtml() {
    if (!Object.keys(this._e).length) return "";
    const busy = this._busy;
    return `<span class="c mid"><span class="seg act">
        <button data-act="cancel" ${busy ? "disabled" : ""} title="${tra("Drop the change")}">${this._icon("cancel")}${tr("Cancel")}</button>
        <button class="sel" ${busy ? `disabled aria-busy="true"` : `data-act="apply" title="Send the change to the heating"`}>${busy
          ? `<svg class="ic spin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg>${tr("Applying…")}`
          : `${this._icon("apply")}Apply`}</button></span></span>`;
  }

  _rowsHtml() {
    return `
      <div class="rows">
        ${this._modeHtml(this._devManual() ? "" : this._nextChange())}
      </div>`;
  }

  // ------------------------------------------------------------------ the dial

  _dialTemp(ev) {
    const svg = this._box.querySelector(".dial svg");
    if (!svg) return null;
    const r = svg.getBoundingClientRect();
    const x = ((ev.clientX - r.left) / r.width) * ZT_SIZE - ZT_C;
    const y = ((ev.clientY - r.top) / r.width) * ZT_SIZE - ZT_C;
    let rel = ((Math.atan2(y, x) * 180) / Math.PI - ZT_START + 720) % 360;
    if (rel > ZT_SWEEP) rel = rel > ZT_SWEEP + (360 - ZT_SWEEP) / 2 ? 0 : ZT_SWEEP; // the gap at the bottom
    const lim = this._limits(this._mode());
    return Math.min(lim[1], Math.max(lim[0], ztHalf(lim[0] + (rel / ZT_SWEEP) * (lim[1] - lim[0]))));
  }

  // a temperature from the dial or - / +: the manual temperature in Manual mode, else the override
  _setOverride(v) {
    const now = this._now();
    // back on the value that is on the heating = nothing pending
    if (this._curMode(now) === "manual") {
      if (now.state === "on" && now.kind === "manual" && !this._e.zmode && v === now.target) delete this._e.man;
      else this._e.man = v;
      return;
    }
    delete this._e.ovr_end;
    if (now.state === "on" && now.kind === "override" && v === now.target) delete this._e.ovr;
    else this._e.ovr = v;
  }

  _onPointerDown(ev) {
    const t = ev.target;
    if (!(t instanceof Element) || !(t.dataset.knob || t.dataset.hit)) return;
    if (this._busy || !this._dialOn(this._now())) return;
    // a finger on the ring (not on the knob): nothing yet, it may be the start of a scroll; a tap is taken on release
    if (ev.pointerType === "touch" && !t.dataset.knob) { this._tap = { id: ev.pointerId, x: ev.clientX, y: ev.clientY }; return; }
    ev.preventDefault();
    this._drag = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, moved: false };
    try { this._box.setPointerCapture(ev.pointerId); } catch (_) { /* older browsers */ }
    this._dragTo(ev, true); // a click on the ring: the knob glides there
  }

  _onPointerMove(ev) {
    const d = this._drag;
    if (!d || ev.pointerId !== d.id) return;
    // the small movement of a click is not a drag yet
    if (!d.moved && Math.hypot(ev.clientX - d.x, ev.clientY - d.y) < 4) return;
    d.moved = true;
    this._dragTo(ev);
  }

  // touch: a tap on the ring moves the knob there (a swipe that became a scroll was cancelled by the browser)
  _onTapUp(ev) {
    const tap = this._tap;
    if (!tap || ev.pointerId !== tap.id) return;
    this._tap = null;
    if (Math.hypot(ev.clientX - tap.x, ev.clientY - tap.y) > 10) return;
    if (this._busy || !this._dialOn(this._now())) return;
    this._dragTo(ev, true);
    this._schedule();
  }

  _onPointerUp(ev) {
    if (!this._drag || ev.pointerId !== this._drag.id) return;
    try { this._box.releasePointerCapture(ev.pointerId); } catch (_) { /* not captured */ }
    this._drag = null;
    this._schedule();
  }

  _dragTo(ev, first) {
    const v = this._dialTemp(ev);
    if (v === null) return;
    this._setOverride(v);
    // redraw now; _render() is held back while dragging so the captured pointer keeps its element
    const drag = this._drag;
    this._drag = null;
    this._noGlide = !first; // dragging: the knob follows the pointer directly
    this._render(true);
    this._noGlide = false;
    this._drag = drag;
  }

  _onKey(ev) {
    const t = ev.target;
    if (!(t instanceof Element) || !t.dataset.knob) return;
    const d = { ArrowUp: 0.5, ArrowRight: 0.5, ArrowDown: -0.5, ArrowLeft: -0.5 }[ev.key];
    if (!d) return;
    ev.preventDefault();
    this._stepOverride(d);
    const knob = this._box.querySelector("[data-knob]");
    if (knob) knob.focus();
  }

  _stepOverride(d) {
    const now = this._now();
    if (this._busy || !this._dialOn(now)) return;
    const lim = this._limits(this._mode());
    const base = this._dialValue(now) ?? (d > 0 ? lim[0] : lim[1]);
    this._setOverride(Math.min(lim[1], Math.max(lim[0], ztHalf(base + d))));
    this._schedule();
  }

  // ------------------------------------------------------------------ actions

  _onClick(ev) {
    const b = ev.target instanceof Element && ev.target.closest("[data-act]");
    if (!b || b.disabled) return;
    const act = b.dataset.act;
    const f = b.dataset.f;
    switch (act) {
      case "ovr-step": this._stepOverride(+b.dataset.d); return;
      case "mode": {
        const v = b.dataset.v;
        const zoneOn = (on) => { for (const fld of ["heating_on", "cooling_on"]) if (this._dev(fld) !== null) this._setEdit(fld, on); };
        delete this._e.ovr; delete this._e.ovr_end; delete this._e.zmode; delete this._e.man;
        zoneOn(v !== "off");
        if (v === "off") break;
        const now = this._now();
        const active = now.kind === "override";
        const man = this._devManual();
        const start = () => {
          const lim = this._limits(this._mode());
          // from Off there is no target: start at the last manual / override temperature, else comfort
          const m = this._mode() === "cooling" ? "cooling" : "heating";
          const last = ztNum(m === "cooling" ? this._a.cooling_target_temperature : this._a.heating_target_temperature);
          const base = now.target ?? (last !== null && last >= lim[0] && last <= lim[1] ? last : this._dev(`comfort_${m}`));
          return Math.min(lim[1], Math.max(lim[0], ztHalf(base ?? lim[0])));
        };
        if (v === "override") {
          // an override runs over the schedule: from manual mode the zone goes back to its schedule in the same request
          if (man) this._e.zmode = "schedule";
          if ((!active || man) && this._canOverride(now)) this._e.ovr = start();
        } else {
          if (active) this._e.ovr_end = true;
          if (v === "manual" && !man) { this._e.zmode = "manual"; if (this._canOverride(now)) this._e.man = start(); }
          if (v === "programme" && man) this._e.zmode = "schedule";
        }
        break;
      }
      case "system":
        if (b.dataset.v === this._systemDev()) delete this._e.system; else this._e.system = b.dataset.v;
        break;
      case "apply": this._apply(); return;
      case "cancel": this._e = {}; break;
      case "info": this._toggleHistory(); return;
      case "hist-more": {
        // the same things as the card's chart: room temperature (the zone's thermometer; the climate entity would add its
        // target high / low lines), comfort and eco temperatures, manual, on / off and the window pauses
        const m = this._mode() === "cooling" ? "cooling" : "heating";
        const en = this._ents || {};
        const ids = (this._isSystem ? [this._cfg.entity, ...this._zoneList()]
          : [this._roomSensor() || this._cfg.entity, en[`comfort_${m}`], en[`eco_${m}`], en.derogation, en[`${m}_on`], this._cfg.window_pause]).filter(Boolean);
        this._closePopup();
        history.pushState(null, "", `/history?entity_id=${encodeURIComponent(ids.join(","))}`);
        window.dispatchEvent(new CustomEvent("location-changed", { bubbles: true, composed: true, detail: { replace: false } }));
        return;
      }
      case "open-zc":
        if (!this._cfg.zone_control_path) { this._openSettings(true); return; }
        this._closePopup();
        history.pushState(null, "", this._cfg.zone_control_path);
        window.dispatchEvent(new CustomEvent("location-changed", { bubbles: true, composed: true, detail: { replace: false } }));
        return;
      default: return;
    }
    this._schedule();
  }

  // a change was made: nothing is sent until Apply is pressed
  _schedule() {
    this._status = null;
    this._render(true);
  }

  get _busy() { return !!this._saving || !!this._wait; }

  // Apply: send the pending changes, then wait (spinner) until the heating reports them
  _apply() {
    if (this._busy || !Object.keys(this._e).length) return;
    const e = this._e;
    let calls;
    const checks = [];
    if (this._isSystem) {
      const mode = e.system;
      calls = this._systemCalls(mode);
      checks.push(() => this._systemDev() === mode);
    } else {
      calls = this._zoneCalls();
      const goingOff = e.heating_on === false || e.cooling_on === false;
      if (goingOff) { delete e.ovr; delete e.ovr_end; delete e.zmode; delete e.man; }
      for (const f of ["heating_on", "cooling_on"]) if (e[f] !== undefined) { const v = e[f]; checks.push(() => this._dev(f) === v); }
      if (e.zmode !== undefined || e.man !== undefined) {
        // the zone's mode (schedule / manual), the manual temperature and the override in ONE request
        const c = this._modeCall();
        if (!c) { this._e = {}; this._render(true); return; }
        calls.push(c);
        if (e.zmode !== undefined) { const want = e.zmode === "manual"; checks.push(() => this._devManual() === want); }
        if (e.man !== undefined) { const v = e.man; checks.push(() => { const n = this._now(); return n.kind === "manual" && n.target === v; }); }
        if (e.ovr !== undefined) { const v = e.ovr; checks.push(() => { const n = this._now(); return n.kind === "override" && n.target === v; }); }
        if (e.ovr_end) checks.push(() => this._dev("derogation") === false);
      } else if (e.ovr_end) {
        calls.push(this._endOverrideCall());
        checks.push(() => this._dev("derogation") === false);
      } else if (e.ovr !== undefined) {
        const c = this._startOverrideCall();
        if (!c) { this._e = {}; this._render(true); return; }
        calls.push(c);
        const v = e.ovr;
        checks.push(() => { const n = this._now(); return n.kind === "override" && n.target === v; });
      }
    }
    if (!calls.length) { this._e = {}; this._status = null; this._render(true); return; }
    this._run(calls, checks);
  }

  _checkWait() {
    const w = this._wait;
    if (!w) return;
    if (w.checks.every((c) => { try { return c(); } catch (_) { return false; } })) {
      // only a zone switched ON has a target to wait for (an off zone shows no target)
      const settle = !this._isSystem && w.onOff && this._now().state === "on" && this._now().kind !== "override";
      const status = settle
        ? { spin: true, text: tr("Applied. The heating reports the new target in about a minute…") }
        : { text: tr("Applied: confirmed by the heating.") };
      this._endWait(status);
      if (settle) {
        // after a zone is switched on or off the target on the card is only right once the delayed refresh has run
        const t0 = this._a.current_target_temperature;
        const done = () => { if (this._status === status) { this._status = null; this._render(true); } clearInterval(this._settleTick); };
        const until = Date.now() + ZT_SETTLE_S * 1000;
        clearInterval(this._settleTick);
        this._settleTick = setInterval(() => { if (this._status !== status || this._a.current_target_temperature !== t0 || Date.now() > until) done(); }, 1000);
      } else setTimeout(() => { if (this._status === status) { this._status = null; this._render(true); } }, 5000);
    }
  }

  _endWait(status) {
    if (!this._wait) return;
    clearTimeout(this._wait.timer);
    this._wait = null;
    this._e = {};
    this._status = status;
    this._sig = null;
  }

  // ------------------------------------------------------------------ history (24 h): room temperature with the comfort and eco lines

  _toggleHistory() {
    this._hist = this._hist || {};
    this._hist.open = !this._hist.open;
    clearInterval(this._histTick);
    if (this._hist.open) {
      this._loadHistory();
      this._histTick = setInterval(() => this._loadHistory(), 5 * 60 * 1000);
    }
    this._render(true);
  }

  // system card: the running function (heating / cooling / off) as a strip and the room temperature of every zone
  _loadSystemHistory() {
    const h = this._hist;
    const main = this._cfg.entity;
    const zones = this._zoneList();
    const t1 = Date.now();
    const t0 = t1 - 24 * 3600e3;
    h.loading = true;
    this._hass.callWS({ type: "history/history_during_period", start_time: new Date(t0).toISOString(), end_time: new Date(t1).toISOString(), entity_ids: [main, ...zones],
      minimal_response: false, no_attributes: false, significant_changes_only: false })
      .then((res) => {
        const states = [];
        let la = {};
        for (const r of (res && res[main]) || []) {
          la = r.a || la;
          const t = Math.max(t0, (r.lu || r.lc) * 1000);
          const op = r.s === "unavailable" ? "unavailable" : { heating: "heating", cooling: "cooling", drying: "drying", stop: "off" }[la.operating_mode] || { heat: "heating", cool: "cooling", dry: "drying", off: "off" }[r.s] || "unknown";
          if (!states.length || states[states.length - 1][1] !== op) states.push([t, op]);
        }
        const series = zones.map((id) => {
          const pts = [];
          let za = {};
          for (const r of (res && res[id]) || []) {
            za = r.a || za;
            const v = ztNum(za.current_temperature);
            if (v !== null && r.s !== "unavailable") pts.push([Math.max(t0, (r.lu || r.lc) * 1000), v]);
          }
          return { name: this._zoneLabel(id), pts };
        });
        h.data = { t0, t1, system: true, states, series };
        h.error = null;
      })
      .catch((err) => { h.error = (err && err.message) || tr("could not be loaded"); })
      .finally(() => { h.loading = false; h.at = Date.now(); this._render(true); });
  }

  _zoneLabel(id) {
    const fn = String(this._hass.states[id].attributes.friendly_name || id);
    const own = String(this._cfg.name || this._a.friendly_name || "");
    return (own && fn.toLowerCase().startsWith(own.toLowerCase()) ? fn.slice(own.length).trim() : "") || fn;
  }

  _loadHistory() {
    const h = this._hist;
    if (!h || h.loading) return;
    if (this._isSystem) { this._loadSystemHistory(); return; }
    const mode = this._mode() === "cooling" ? "cooling" : "heating";
    const zone = this._cfg.entity;
    const comf = this._ent(`comfort_${mode}`);
    const eco = this._ent(`eco_${mode}`);
    const main = this._mainId;
    const win = this._cfg.window_pause;
    const ids = [zone, comf, eco, main, win].filter(Boolean);
    const t1 = Date.now();
    const t0 = t1 - 24 * 3600e3;
    h.loading = true;
    this._hass.callWS({ type: "history/history_during_period", start_time: new Date(t0).toISOString(), end_time: new Date(t1).toISOString(), entity_ids: ids,
      minimal_response: false, no_attributes: false, significant_changes_only: false })
      .then((res) => {
        const room = [];
        const states = [];
        const fromAttr = { comfort: [], eco: [] };
        let la = {};
        for (const r of (res && res[zone]) || []) {
          la = r.a || la;
          const t = Math.max(t0, (r.lu || r.lc) * 1000);
          // what the zone did: off, holiday, manual, else comfort / eco by its target
          let k;
          if (r.s === "unavailable") k = "unavailable";
          else if (la[`${mode}_on`] === false) k = "off";
          else if (la.heating_profile === "absence") k = "holiday";
          else if (la.derogation === true) k = "override";
          else if (la.heating_mode === "manu" || la.cooling_mode === "manu") k = "manual";
          else {
            const tg = ztNum(la.current_target_temperature);
            const c = ztNum(la[`comfort_${mode}_temperature`]);
            const e = ztNum(la[`eco_${mode}_temperature`]);
            const p = la[`${mode}_profile`];
            k = tg !== null && c !== e && tg === c ? "comfort" : tg !== null && c !== e && tg === e ? "eco" : p === "comfort" || p === "eco" ? p : "unknown";
          }
          if (!states.length || states[states.length - 1][1] !== k) states.push([t, k]);
          const v = ztNum(la.current_temperature);
          if (v !== null && r.s !== "unavailable") room.push([t, v]);
          for (const k of ["comfort", "eco"]) { const x = ztNum(la[`${k}_${mode}_temperature`]); if (x !== null) fromAttr[k].push([t, x]); }
        }
        // the entity's history where it exists, the zone's attributes (local patch) for the time before it
        const ofEnt = (id, attr) => {
          const pts = ((res && res[id]) || []).map((r) => [Math.max(t0, (r.lu || r.lc) * 1000), ztNum(r.s)]).filter((x) => x[1] !== null);
          return pts.length ? [...attr.filter((x) => x[0] < pts[0][0]), ...pts] : attr;
        };
        const at = (list, t) => { let v; for (const x of list) { if (x[0] > t) break; v = x[1]; } return v; };
        // off because a window is open (window_pause option)
        const paused = [];
        for (const r of (win && res && res[win]) || []) {
          if (r.s === "unavailable") continue;
          const p = !["", "unknown", "off", "0", "none", "None"].includes(String(r.s).trim());
          if (!paused.length || paused[paused.length - 1][1] !== p) paused.push([Math.max(t0, (r.lu || r.lc) * 1000), p]);
        }
        if (paused.some((x) => x[1])) {
          const zoneStates = states.slice();
          states.length = 0;
          for (const t of [...new Set([...zoneStates, ...paused].map((x) => x[0]))].sort((a, b) => a - b)) {
            const z = at(zoneStates, t) ?? "unknown";
            const k = z === "off" && at(paused, t) ? "window" : z;
            if (!states.length || states[states.length - 1][1] !== k) states.push([t, k]);
          }
        }
        // the pauses as [from, to]; a short gap without data (a restart) does not split one
        const pauses = [];
        states.forEach((st, i) => {
          if (st[1] !== "window") return;
          const end = i + 1 < states.length ? states[i + 1][0] : null;
          const prev = pauses[pauses.length - 1];
          const between = prev ? states.filter((q) => q[0] >= prev[1] && q[0] < st[0]) : [];
          if (prev && between.every((q) => q[1] === "unavailable" || q[1] === "unknown")) prev[1] = end;
          else pauses.push([st[0], end]);
        });
        // the stretches in which the system was drying replace what the zone did then
        const dry = [];
        let ma = {};
        for (const r of (main && res && res[main]) || []) {
          ma = r.a || ma;
          const d = r.s !== "unavailable" && (ma.operating_mode === "drying" || r.s === "dry");
          if (!dry.length || dry[dry.length - 1][1] !== d) dry.push([Math.max(t0, (r.lu || r.lc) * 1000), d]);
        }
        if (dry.some((x) => x[1])) {
          const zoneStates = states.slice();
          states.length = 0;
          for (const t of [...new Set([...zoneStates, ...dry].map((x) => x[0]))].sort((a, b) => a - b)) {
            const k = at(dry, t) ? "drying" : at(zoneStates, t) ?? "unknown";
            if (!states.length || states[states.length - 1][1] !== k) states.push([t, k]);
          }
        }
        h.data = { t0, t1, mode, room, states, pauses, comfort: ofEnt(comf, fromAttr.comfort), eco: ofEnt(eco, fromAttr.eco) };
        h.error = null;
      })
      .catch((err) => { h.error = (err && err.message) || tr("could not be loaded"); })
      .finally(() => { h.loading = false; h.at = Date.now(); this._render(true); });
  }

  _histHtml() {
    const h = this._hist;
    if (!h || !h.open) return "";
    if (!h.data) return `<div class="hist"><div class="muted">${h.error ? `History: ${ztEsc(h.error)}` : tr("Loading the last 24 hours…")}</div></div>`;
    const d = h.data;
    const W = 320, H = 150, L = 26, R = 6, T = 8, B = 16;
    if (d.system) return this._systemHistHtml(d, W, H, L, R, T, B);
    const all = [...d.room, ...d.comfort, ...d.eco].map((p) => p[1]);
    if (!all.length) return `<div class="hist"><div class="muted">${tr("No history for the last 24 hours.")}</div></div>`;
    const lo = Math.floor(Math.min(...all) - 0.5);
    const hi = Math.ceil(Math.max(...all) + 0.5);
    const SH = 8; // the strip of the zone's mode above the time axis
    const bottom = H - B - SH - 4;
    const x = (t) => L + ((t - d.t0) / (d.t1 - d.t0)) * (W - L - R);
    const y = (v) => T + (1 - (v - lo) / (hi - lo)) * (bottom - T);
    const stepN = Math.max(1, Math.ceil(d.room.length / 500));
    const roomPts = d.room.filter((_, i) => i % stepN === 0 || i === d.room.length - 1);
    const line = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${x(p[0]).toFixed(1)} ${y(p[1]).toFixed(1)}`).join(" ");
    const steps = (pts) => {
      if (!pts.length) return "";
      let out = `M${x(pts[0][0]).toFixed(1)} ${y(pts[0][1]).toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) out += ` H${x(pts[i][0]).toFixed(1)} V${y(pts[i][1]).toFixed(1)}`;
      return `${out} H${x(d.t1).toFixed(1)}`;
    };
    const yStep = hi - lo > 8 ? 2 : 1;
    let grid = "";
    for (let v = Math.ceil(lo / yStep) * yStep; v <= hi; v += yStep)
      grid += `<line class="ax" x1="${L}" x2="${W - R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}"/><text x="${L - 4}" y="${(y(v) + 3).toFixed(1)}" text-anchor="end">${v}</text>`;
    const first = new Date(d.t0);
    first.setMinutes(0, 0, 0);
    first.setHours(Math.ceil((first.getHours() + 1) / 6) * 6);
    for (let t = first.getTime(); t < d.t1; t += 6 * 3600e3)
      grid += `<line class="ax" x1="${x(t).toFixed(1)}" x2="${x(t).toFixed(1)}" y1="${T}" y2="${bottom}"/><text x="${x(t).toFixed(1)}" y="${H - 4}" text-anchor="middle">${String(new Date(t).getHours()).padStart(2, "0")}:00</text>`;
    const last = (pts) => (pts.length ? `${ztT1(pts[pts.length - 1][1])}°` : "–");
    const col = d.mode === "cooling" ? this._colors.cooling : this._colors.heating;
    const fill = { comfort: col, eco: `color-mix(in srgb, ${col} 40%, transparent)`, manual: "var(--primary-text-color)", override: "color-mix(in srgb, var(--primary-text-color) 55%, transparent)", holiday: "var(--info-color, #039be5)", drying: this._colors.drying, off: this._colors.away, window: "var(--overkiz-atlantic-zone-control-window-color, #ab47bc)" };
    const strip = this._stripSvg(d.states, fill, x, bottom + 4, SH, d.t1);
    const seen = [...new Set(d.states.map((st) => st[1]))].filter((k) => fill[k]);
    const hm = (t) => { const w = new Date(t); return ztFmt(w.getHours() * 60 + w.getMinutes()); };
    const pauses = (d.pauses || []).slice(-6).map((p) => (p[1] === null ? tr("since {0}", [hm(p[0])]) : `${p[0] <= d.t0 ? "…" : hm(p[0])}–${hm(p[1])}`));
    this._histMeta = { W, L, R, t0: d.t0, t1: d.t1, states: d.states,
      rows: [{ label: tr("Room"), pts: d.room }, { label: tr("Comfort"), pts: d.comfort }, { label: tr("Eco"), pts: d.eco }] };
    return `<div class="hist" style="--zt-hist: ${col}">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${tra("Room temperature of the last 24 hours with the comfort and eco temperatures")}">
        ${grid}
        <path class="comf" d="${steps(d.comfort)}"/><path class="eco" d="${steps(d.eco)}"/>
        <path class="room" d="${line(roomPts)}"/>${strip}
        <line class="xh" x1="0" x2="0" y1="${T}" y2="${bottom + 4 + SH}" style="display: none"/>
      </svg><div class="tip" hidden></div>
      <div class="lg"><span><i style="color: var(--primary-text-color)"></i>${tr("Room")} ${last(d.room)}</span><span><i style="color: ${col}"></i>${tr("Comfort")} ${last(d.comfort)}</span>
        <span><i style="color: ${col}; border-top-style: dashed"></i>${tr("Eco")} ${last(d.eco)}</span></div>
      <div class="lg">${seen.map((k) => `<span><i style="color: ${fill[k]}; border-top-width: 6px"></i>${k === "window" ? tr("window open") : k}</span>`).join("")}<span>24 h</span><button class="lnk" data-act="hist-more" title="${tra("Open Home Assistant's History page")}">${tr("Show more")}</button></div>${pauses.length ? `
      <div class="lg">${tr("Off, window open: {0}", [pauses.join(", ")])}</div>` : ""}</div>`;
  }

  _stripSvg(states, fill, x, yTop, h, t1) {
    return states.map((st, i) => {
      const x0 = x(st[0]);
      const x1 = x(i + 1 < states.length ? states[i + 1][0] : t1);
      return fill[st[1]] && fill[st[1]] !== "transparent" ? `<rect x="${x0.toFixed(1)}" y="${yTop}" width="${Math.max(0.5, x1 - x0).toFixed(1)}" height="${h}" style="fill: ${fill[st[1]]}"/>` : "";
    }).join("");
  }

  // crosshair + values at the pointer, as on Home Assistant's history graphs (drawn directly, no re-render)
  _onHistMove(ev) {
    const svg = ev.target instanceof Element ? ev.target.closest(".hist svg") : null;
    const m = this._histMeta;
    if (!svg || !m) { this._histHide(); return; }
    const hist = svg.parentElement;
    const xh = svg.querySelector(".xh");
    const tip = hist.querySelector(".tip");
    const r = svg.getBoundingClientRect();
    const px = ((ev.clientX - r.left) / r.width) * m.W;
    if (px < m.L || px > m.W - m.R) { this._histHide(); return; }
    const t = m.t0 + ((px - m.L) / (m.W - m.L - m.R)) * (m.t1 - m.t0);
    const at = (pts) => { let v = null; for (const p of pts) { if (p[0] <= t) v = p[1]; else break; } return v; };
    xh.setAttribute("x1", px.toFixed(1)); xh.setAttribute("x2", px.toFixed(1)); xh.style.display = "";
    const dt = new Date(t);
    const st = at(m.states);
    tip.innerHTML = `<b>${tr(ZT_DAY_LABELS[(dt.getDay() + 6) % 7])} ${ztFmt(dt.getHours() * 60 + dt.getMinutes())}</b>${st && st !== "unknown" ? ` · ${ztEsc(st === "window" ? tr("window open") : st)}` : ""}<br>` +
      m.rows.map((row) => `${ztEsc(row.label)} ${ztT1(at(row.pts))}°`).join("<br>");
    tip.hidden = false;
    const frac = px / m.W;
    tip.style.left = frac < 0.6 ? `calc(${(frac * 100).toFixed(1)}% + 8px)` : "auto";
    tip.style.right = frac < 0.6 ? "auto" : `calc(${((1 - frac) * 100).toFixed(1)}% + 8px)`;
  }

  _histHide() {
    if (!this._box) return;
    const xh = this._box.querySelector(".hist .xh");
    const tip = this._box.querySelector(".hist .tip");
    if (xh) xh.style.display = "none";
    if (tip) tip.hidden = true;
  }

  _systemHistHtml(d, W, H, L, R, T, B) {
    const SH = 8; // the state strip above the time axis
    const all = d.series.flatMap((z) => z.pts.map((p) => p[1]));
    if (!all.length && !d.states.length) return `<div class="hist"><div class="muted">${tr("No history for the last 24 hours.")}</div></div>`;
    const lo = Math.floor((all.length ? Math.min(...all) : 18) - 0.5);
    const hi = Math.ceil((all.length ? Math.max(...all) : 22) + 0.5);
    const bottom = H - B - SH - 4;
    const x = (t) => L + ((t - d.t0) / (d.t1 - d.t0)) * (W - L - R);
    const y = (v) => T + (1 - (v - lo) / (hi - lo)) * (bottom - T);
    const yStep = hi - lo > 8 ? 2 : 1;
    let grid = "";
    for (let v = Math.ceil(lo / yStep) * yStep; v <= hi; v += yStep)
      grid += `<line class="ax" x1="${L}" x2="${W - R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}"/><text x="${L - 4}" y="${(y(v) + 3).toFixed(1)}" text-anchor="end">${v}</text>`;
    const first = new Date(d.t0);
    first.setMinutes(0, 0, 0);
    first.setHours(Math.ceil((first.getHours() + 1) / 6) * 6);
    for (let t = first.getTime(); t < d.t1; t += 6 * 3600e3)
      grid += `<line class="ax" x1="${x(t).toFixed(1)}" x2="${x(t).toFixed(1)}" y1="${T}" y2="${bottom}"/><text x="${x(t).toFixed(1)}" y="${H - 4}" text-anchor="middle">${String(new Date(t).getHours()).padStart(2, "0")}:00</text>`;
    const fill = { heating: this._colors.heating, cooling: this._colors.cooling, drying: this._colors.drying, off: this._colors.away, unavailable: "transparent", unknown: "transparent" };
    const strip = this._stripSvg(d.states, fill, x, bottom + 4, SH, d.t1);
    this._histMeta = { W, L, R, t0: d.t0, t1: d.t1, states: d.states, rows: d.series.map((z) => ({ label: z.name, pts: z.pts })) };
    // one line per zone: told apart by the dash pattern and named in the legend (the text colour, so it works in any theme)
    const dashes = [""]; // solid lines
    // one colour per zone: Home Assistant's graph colours, with fallbacks
    const zcol = (i) => `var(--graph-color-${(i % 8) + 1}, ${["#4269d0", "#f4bd4a", "#ff725c", "#6cc5b0", "#a463f2", "#ff8ab7", "#9c6b4e", "#97bbf5"][i % 8]})`;
    const lines = d.series.map((z, i) => {
      const n = Math.max(1, Math.ceil(z.pts.length / 400));
      const pts = z.pts.filter((_, k) => k % n === 0 || k === z.pts.length - 1);
      return `<path class="room" style="stroke: ${zcol(i)}; stroke-width: 1.5" d="${pts.map((p, k) => `${k ? "L" : "M"}${x(p[0]).toFixed(1)} ${y(p[1]).toFixed(1)}`).join(" ")}"><title>${ztEsc(z.name)}</title></path>`;
    }).join("");
    const seen = [...new Set(d.states.map((st) => st[1]))].filter((k) => fill[k] !== "transparent");
    return `<div class="hist">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${tra("Last 24 hours: what the system did and the room temperature of each zone")}">
        ${grid}${lines}${strip}
        <line class="xh" x1="0" x2="0" y1="${T}" y2="${bottom + 4 + SH}" style="display: none"/>
      </svg><div class="tip" hidden></div>
      <div class="lg">${d.series.map((z, i) => `<span><svg width="22" height="6" aria-hidden="true"><line x1="0" x2="22" y1="3" y2="3" style="stroke: ${zcol(i)}; stroke-width: 2.5; stroke-dasharray: ${dashes[i % dashes.length] || "none"}"/></svg> ${ztEsc(z.name)}</span>`).join("")}</div>
      <div class="lg">${seen.map((k) => `<span><i style="color: ${fill[k]}; border-top-width: 6px"></i>${k}</span>`).join("")}<span>24 h</span><button class="lnk" data-act="hist-more" title="${tra("Open Home Assistant's History page")}">${tr("Show more")}</button></div></div>`;
  }

  _fire(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  // inside a browser_mod popup: close it (handled in this browser only; ignored when there is no popup)
  // ------------------------------------------------------------------ the settings card in an overlay
  // The cards ship as a set: without a view path the cog opens the Atlantic Zone Control Settings card over the page.

  async _openSettings(replacePopup) {
    if (this._ov) return;
    if (!customElements.get("overkiz-atlantic-zone-control-settings-card")) { // both cards are in one file: only when this source file is loaded alone
      this._status = { error: true, text: tr("The Atlantic Zone Control Settings card is not loaded (install overkiz-atlantic-zone-control-cards.js).") };
      this._render(true);
      return;
    }
    let card;
    try {
      card = document.createElement("overkiz-atlantic-zone-control-settings-card");
      card.setConfig({ type: "custom:overkiz-atlantic-zone-control-settings-card", entity: this._mainId, ...(this._cfg.look ? { look: this._cfg.look } : {}) });
      card.hass = this._hass;
    } catch (err) {
      this._status = { error: true, text: tr("The settings card could not be opened: {0}", [(err && err.message) || err]) };
      this._render(true);
      return;
    }
    const ov = document.createElement("div");
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-label", tr("Atlantic Zone Control Settings"));
    ov.style.cssText = "position:fixed;inset:0;z-index:999;overflow:auto;box-sizing:border-box;padding:8px 8px 24px;"
      + "background:var(--primary-background-color,#111);color:var(--primary-text-color,#fff);"
      + "font-family:var(--mdc-typography-font-family,var(--ha-font-family-body,Roboto,Noto,sans-serif));";
    const inner = document.createElement("div");
    inner.style.cssText = "max-width:1400px;margin:0 auto;";
    const bar = document.createElement("div");
    bar.style.cssText = "display:flex;justify-content:flex-end;margin-bottom:8px;";
    const close = document.createElement("button");
    close.type = "button";
    close.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="fill:currentColor"><path d="${ZT_ICONS.cancel}"/></svg>${tr("Close")}`;
    close.style.cssText = "display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 16px;cursor:pointer;font:inherit;font-size:var(--ha-font-size-m,14px);"
      + "color:var(--primary-text-color,#fff);background:var(--card-background-color,#222);"
      + "border:1px solid var(--divider-color,#444);border-radius:9999px;";
    close.addEventListener("click", () => this._closeSettings());
    bar.appendChild(close);
    inner.appendChild(bar);
    inner.appendChild(card);
    ov.appendChild(inner);
    document.body.appendChild(ov);
    this._ov = ov;
    this._ovCard = card;
    // Escape closes it (after the settings card's own popups); so does the browser's / phone's back
    this._ovKey = (ev) => { if (ev.key === "Escape" && !(card._ovrOpen || card._tpOpen)) this._closeSettings(); };
    this._ovPop = () => this._closeSettings(true);
    document.addEventListener("keydown", this._ovKey);
    try { history.pushState({ ztSettings: true }, ""); window.addEventListener("popstate", this._ovPop); } catch (_) { /* no history step */ }
    close.focus();
    if (replacePopup && window.browser_mod && this._inDialog()) {
      // opened from a browser_mod popup (browser_mod is optional: without it nothing here changes): the popup is closed (it is above anything on the page) and the overlay replaces it. The card in the
      // popup is removed with it, so the overlay's card gets hass from the page instead of from this card.
      this._ovDetached = true;
      this._ovHassTick = setInterval(() => { const h = document.querySelector("home-assistant")?.hass; if (h) card.hass = h; }, 1000);
      this._closePopup();
    }
  }

  _closeSettings(fromBack) {
    clearInterval(this._ovHassTick);
    this._ovDetached = false;
    if (!this._ov) return;
    document.removeEventListener("keydown", this._ovKey);
    window.removeEventListener("popstate", this._ovPop);
    this._ov.remove();
    this._ov = null;
    this._ovCard = null;
    if (!fromBack && history.state && history.state.ztSettings) history.back(); // drop the history step added on opening
    this._render(true);
  }

  _closePopup() {
    this._fire("ll-custom", { browser_mod: { service: "browser_mod.close_popup", data: {} } });
  }

  _log(message) {
    return this._hass.callService("logbook", "log", { name: "Zone Control", message, entity_id: this._cfg.entity }).catch(() => {});
  }

  async _run(calls, checks) {
    if (this._busy || !calls.length) return;
    this._saving = true;
    const delay = Math.max(0, this._cfg.save_delay === undefined ? 2 : +this._cfg.save_delay || 0) * 1000;
    try {
      for (let i = 0; i < calls.length; i++) {
        const c = calls[i];
        this._status = { text: tr("Sending {0}{1}…", [c.label, calls.length > 1 ? ` (${i + 1}/${calls.length})` : ""]) };
        this._render(true);
        try {
          await this._hass.callService(c.domain, c.service, c.data);
        } catch (err) {
          const msg = (err && (err.message || err.code)) || err;
          this._status = { error: true, text: tr("Sending {0} failed: {1}. It was not applied.", [c.label, msg]) };
          this._e = {};
          this._log(`${c.desc} · failed in Home Assistant: ${msg}`);
          return;
        }
        this._log(`${c.desc} · sent from the thermostat card`);
        if (i < calls.length - 1) {
          // one request at a time: the next one only after the heating reports this one (a request sent while the previous
          // was still running failed with a transport error, Child1 2026-12-19 10:24)
          if (c.until) {
            const t0 = Date.now();
            while (!c.until() && Date.now() - t0 < ZT_STEP_TIMEOUT_S * 1000) await ztSleep(500);
            if (!c.until()) {
              this._status = { error: true, text: tr("The heating did not confirm {0} within {1} s. The rest was not sent; the card shows what it reports now.", [c.label, ZT_STEP_TIMEOUT_S]) };
              this._e = {};
              this._log(`${c.desc} · not confirmed, the following requests were not sent`);
              return;
            }
          }
          if (delay) await ztSleep(delay);
        }
      }
      // sent: keep showing the asked state and wait until the heating reports it
      this._status = { text: tr("Sent. Waiting for the heating to confirm…") };
      this._wait = { checks, onOff: calls.some((c) => c.onOff), timer: setTimeout(() => {
        this._endWait({ error: true, text: tr("The heating did not confirm within {0} s. The card shows what it reports now.", [ZT_CONFIRM_TIMEOUT_S]) });
        this._render(true);
      }, ZT_CONFIRM_TIMEOUT_S * 1000) };
    } finally {
      this._saving = false;
      this._render(true);
    }
  }

  _modeCall() {
    const e = this._e;
    const name = this._cfg.name || this._a.friendly_name || this._cfg.entity;
    if (!(this._hass.services.overkiz || {}).set_zone_settings) {
      this._status = { error: true, text: "Manual mode needs the overkiz.set_zone_settings action, which this Home Assistant does not have." };
      return null;
    }
    const data = { entity_id: this._cfg.entity };
    const parts = [];
    if (e.zmode !== undefined) { data.mode = e.zmode; parts.push(e.zmode === "manual" ? "manual mode" : "back to the schedule"); }
    if (e.man !== undefined) { data.manual_temperature = e.man; parts.push(`manual ${ztT1(e.man)}°`); }
    if (e.ovr !== undefined) { data.derogation_temperature = e.ovr; parts.push(`override ${ztT1(e.ovr)}°`); }
    if (e.ovr_end) { data.derogation = false; parts.push("override ended"); }
    return { label: tr("the mode"), domain: "overkiz", service: "set_zone_settings", data, desc: `${name}: ${parts.join(", ")}` };
  }

  _startOverrideCall() {
    const v = this._e.ovr;
    const name = this._cfg.name || this._a.friendly_name || this._cfg.entity;
    if (!(this._hass.services.overkiz || {}).set_zone_settings) {
      this._status = { error: true, text: "Manual mode needs the overkiz.set_zone_settings action, which this Home Assistant does not have." };
      return null;
    }
    return {
      label: tr("the override"), domain: "overkiz", service: "set_zone_settings", data: { entity_id: this._cfg.entity, derogation_temperature: v },
      desc: `${name}: override ${ztT1(v)}°`,
    };
  }

  _endOverrideCall() {
    const name = this._cfg.name || this._a.friendly_name || this._cfg.entity;
    const sw = this._ent("derogation");
    const call = sw
      ? { domain: "switch", service: "turn_off", data: { entity_id: sw } }
      : { domain: "overkiz", service: "set_zone_settings", data: { entity_id: this._cfg.entity, derogation: false } };
    return { ...call, label: tr("the return to the schedule"), desc: `${name}: override ended, back to the schedule` };
  }

  // zone on / off: heating and cooling of the zone, each through its switch (only the ones that differ are pending)
  _zoneCalls() {
    const e = this._e;
    const name = this._cfg.name || this._a.friendly_name || this._cfg.entity;
    const calls = [];
    const rest = { entity_id: this._cfg.entity }; // without the switch entities: through the local patch, in one request
    for (const [f, l] of [["heating_on", "heating"], ["cooling_on", "cooling"]]) {
      if (e[f] === undefined) continue;
      const ent = this._ent(f);
      if (ent) calls.push({ label: `${l} ${e[f] ? "on" : "off"}`, domain: "switch", service: e[f] ? "turn_on" : "turn_off", data: { entity_id: ent },
        desc: `${name}: ${l} ${e[f] ? "on" : "off"}`, onOff: e[f] === true, until: ((v) => () => this._dev(f) === v)(e[f]) });
      else rest[f] = e[f];
    }
    if (Object.keys(rest).length > 1)
      calls.push({ label: tr("the zone on/off"), domain: "overkiz", service: "set_zone_settings", data: rest, desc: `${name}: zone ${e.heating_on === false || e.cooling_on === false ? "off" : "on"}`, onOff: !(e.heating_on === false || e.cooling_on === false) });
    return calls;
  }
}

// Visual editor: plain inputs, the documented "config-changed" event.
const ZT_EDITOR_COLORS = [["heating", "Heating"], ["cooling", "Cooling"], ["drying", "Drying"], ["away", "Off / inactive"], ["error", "Error"]];

class ZoneThermostatCardEditor extends HTMLElement {
  setConfig(config) {
    this._cfg = { ...config };
    this._fill();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) this._fill();
  }

  connectedCallback() {
    if (this._root) return;
    this._root = this.attachShadow({ mode: "open" });
    this._root.innerHTML = `<style>
      :host { display: block; color: var(--primary-text-color); font-size: var(--ha-font-size-m, 14px); }
      .g { display: grid; grid-template-columns: minmax(110px, auto) minmax(0, 1fr); gap: var(--ha-space-2, 8px) var(--ha-space-3, 12px); align-items: center; }
      h4 { grid-column: 1 / -1; margin: var(--ha-space-3, 12px) 0 0; font-size: var(--ha-font-size-m, 14px); font-weight: 500; }
      label { color: var(--secondary-text-color); }
      input[type=text], input[type=number], select { font: inherit; color: var(--primary-text-color); background: var(--secondary-background-color, rgba(127,127,127,.12));
        border: 1px solid var(--divider-color); border-radius: var(--ha-border-radius-sm, 4px); padding: 6px 8px; min-height: 32px; box-sizing: border-box; width: 100%; }
      input:focus-visible { outline: 2px solid var(--ha-color-focus, var(--primary-color)); outline-offset: 2px; }
      .row { display: flex; gap: var(--ha-space-2, 8px); align-items: center; }
      input[type=color] { width: 40px; height: 32px; padding: 0; border: 1px solid var(--divider-color); border-radius: var(--ha-border-radius-sm, 4px); background: none; flex: none; }
      input[type=range] { flex: 1; }
      .hint { grid-column: 1 / -1; color: var(--secondary-text-color); font-size: var(--ha-font-size-s, 12px); }
      .ac { position: relative; }
      .sug { position: absolute; z-index: 10; left: 0; right: 0; top: calc(100% + 2px); max-height: 240px; overflow: auto; padding: 4px 0;
        background: var(--card-background-color, #fff); border: 1px solid var(--divider-color); border-radius: var(--ha-border-radius-md, 8px); box-shadow: 0 4px 14px rgba(0,0,0,.3); }
      .sug[hidden] { display: none; }
      .sug div { padding: 6px 10px; cursor: pointer; display: flex; gap: 8px; align-items: baseline; }
      .sug div.act, .sug div:hover { background: color-mix(in srgb, var(--primary-color) 18%, transparent); }
      .sug .id { color: var(--secondary-text-color); font-size: var(--ha-font-size-s, 12px); }
      .sug .none { color: var(--secondary-text-color); cursor: default; }
      mark { background: none; color: var(--primary-color); font-weight: 600; }
    </style>
    <div class="g">
      <label for="entity">${tr("Entity")}</label><div class="ac"><input type="text" id="entity" autocomplete="off" placeholder="${tra("climate.…")}"><div class="sug" hidden></div></div>
      <div class="hint">${tr("A zone of the Zone Control, or the zone control itself (then the card shows the system).")}</div>
      <label for="name">${tr("Name")}</label><input type="text" id="name" placeholder="${tra("All Zones / Zone: name")}">
      <label for="show_name">${tr("Show the name")}</label><div class="row"><input type="checkbox" id="show_name"></div>
      <label for="show_icons">${tr("Show the history icon")}</label><div class="row"><input type="checkbox" id="show_icons"></div>
      <label for="show_settings">${tr("Show the settings icon")}</label><div class="row"><input type="checkbox" id="show_settings"></div>
      <label for="look">${tr("Look")}</label><select id="look"><option value="">${tr("Standard")}</option><option value="material">${tr("Material (filled, no outlines)")}</option></select>
      <label for="zone_control_path">${tr("Settings view (optional)")}</label><input type="text" id="zone_control_path" placeholder="${tra("e.g. /lovelace/heating")}">
      <div class="hint">${tr("Empty: the settings icon opens the Atlantic Zone Control Settings card over this page. With a path, it opens that dashboard view instead: the part of the view's address after the host, for example /lovelace/heating or /my-dashboard/zone-control.")}</div>
      <label for="window_pause">${tr("Window pause entity (optional)")}</label><input type="text" id="window_pause" placeholder="${tra("e.g. input_text.window_pause")}">
      <div class="hint">${tr("An entity that is not empty (or on) while an automation of yours keeps the zone off because a window is open: the history shows these pauses.")}</div>
      <h4>${tr("Colours")}</h4>
      <div class="hint">${tr("A Home Assistant colour name (red, teal, deep-orange…) or a CSS colour. Empty = the theme's colour.")}</div>
      ${ZT_EDITOR_COLORS.map(([k, l]) => `<label for="c_${k}">${tr(l)}</label><div class="row"><input type="text" id="c_${k}" data-color="${k}" placeholder="${tra("theme")}"><input type="color" data-pick="${k}" aria-label="${tra("{0}: pick a colour", [l])}"></div>`).join("")}
      <label for="fill_strength">${tr("Colour strength")}</label><div class="row"><input type="range" id="fill_strength" min="20" max="100" step="5"><span id="fs"></span></div>
    </div>`;
    this._root.addEventListener("change", (ev) => this._onChange(ev));
    this._root.addEventListener("input", (ev) => {
      if (ev.target.id === "entity") this._suggest(ev.target);
      else if (ev.target.id === "fill_strength" || ev.target.dataset.pick) this._onChange(ev);
    });
    this._root.addEventListener("focusin", (ev) => { if (ev.target.id === "entity") this._suggest(ev.target); });
    this._root.addEventListener("focusout", (ev) => { if (ev.target.id === "entity") setTimeout(() => this._hideSug(ev.target), 150); });
    this._root.addEventListener("keydown", (ev) => this._key(ev));
    // mousedown (not click) so the pick happens before the field loses focus
    this._root.addEventListener("mousedown", (ev) => {
      const item = ev.target.closest && ev.target.closest(".sug div[data-id]");
      if (!item) return;
      ev.preventDefault();
      this._pick(item.closest(".ac").querySelector("input"), item.dataset.id);
    });
    this._fill();
  }

  _fill() {
    if (!this._root || !this._cfg) return;
    const c = this._cfg;
    const active = this._root.activeElement;
    const set = (id, v) => { const el = this._root.getElementById(id); if (el && el !== active) el.value = v ?? ""; };
    set("entity", c.entity);
    set("name", c.name);
    set("zone_control_path", c.zone_control_path);
    set("window_pause", c.window_pause);
    this._root.getElementById("show_name").checked = c.show_name !== false;
    this._root.getElementById("show_icons").checked = c.show_icons !== false;
    this._root.getElementById("show_settings").checked = c.show_settings !== false;
    this._root.getElementById("look").value = c.look === "material" ? "material" : "";
    for (const [k] of ZT_EDITOR_COLORS) {
      const v = (c.colors || {})[k] || "";
      set(`c_${k}`, v);
      const pick = this._root.querySelector(`[data-pick="${k}"]`);
      if (pick !== active) pick.value = this._hex(ztColor(v) || ZT_COLORS[k]);
    }
    const fs = Number.isFinite(Number(c.fill_strength)) && c.fill_strength !== undefined && c.fill_strength !== "" ? Number(c.fill_strength) : 100;
    set("fill_strength", fs);
    this._root.getElementById("fs").textContent = `${fs} %`;
  }

  // ---- entity suggestions (zones and the zone control first, then the other climates)

  _candidates() {
    const st = this._hass ? this._hass.states : {};
    const mine = (e) => st[e].attributes.active_heating_time_program !== undefined || st[e].attributes.zones_number !== undefined;
    return Object.keys(st).filter((e) => e.startsWith("climate."))
      .map((e) => ({ id: e, name: st[e].attributes.friendly_name || "", pref: mine(e) }))
      .sort((a, b) => (b.pref - a.pref) || a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
  }

  _suggest(input) {
    const box = input.parentElement.querySelector(".sug");
    const q = input.value.trim().toLowerCase();
    const all = this._candidates();
    // a field that holds exactly an entity id shows everything (so it can be changed)
    const exact = all.some((c) => c.id === input.value.trim());
    const list = (q && !exact ? all.filter((c) => c.id.includes(q) || c.name.toLowerCase().includes(q)) : all).slice(0, 30);
    const hl = (t) => {
      if (!q || exact) return ztEsc(t);
      const i = t.toLowerCase().indexOf(q);
      return i < 0 ? ztEsc(t) : ztEsc(t.slice(0, i)) + "<mark>" + ztEsc(t.slice(i, i + q.length)) + "</mark>" + ztEsc(t.slice(i + q.length));
    };
    input._sug = list;
    input._act = list.length ? 0 : -1;
    box.innerHTML = list.length
      ? list.map((c, i) => `<div data-id="${ztEsc(c.id)}" class="${i === 0 ? "act" : ""}"><span>${hl(c.name || c.id)}</span><span class="id">${hl(c.id)}</span></div>`).join("")
      : `<div class="none">${tr("No matching climate entity")}</div>`;
    box.hidden = false;
  }

  _hideSug(input) {
    const box = input.parentElement.querySelector(".sug");
    if (box) box.hidden = true;
  }

  _key(ev) {
    const input = ev.target;
    if (input.id !== "entity") return;
    const box = input.parentElement.querySelector(".sug");
    const list = input._sug || [];
    if (ev.key === "Escape") { box.hidden = true; return; }
    if (box.hidden || !list.length) return;
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      ev.preventDefault();
      input._act = (input._act + (ev.key === "ArrowDown" ? 1 : -1) + list.length) % list.length;
      box.querySelectorAll("div[data-id]").forEach((d, i) => d.classList.toggle("act", i === input._act));
      box.querySelector("div.act")?.scrollIntoView({ block: "nearest" });
    } else if (ev.key === "Enter") {
      ev.preventDefault();
      if (input._act >= 0) this._pick(input, list[input._act].id);
    }
  }

  _pick(input, id) {
    this._hideSug(input);
    input.value = id;
    this._cfg = { ...this._cfg, entity: id };
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._cfg }, bubbles: true, composed: true }));
  }

  // a colour (theme variable, HA colour name, CSS colour) as #rrggbb for the colour box
  _hex(css) {
    if (!this._probe) { this._probe = document.createElement("span"); this._probe.style.display = "none"; this._root.appendChild(this._probe); }
    const read = (c) => { this._probe.style.color = ""; this._probe.style.color = c; return (getComputedStyle(this._probe).color.match(/[\d.]+/g) || []).map(Number); };
    const m = read(css);
    if (m.length < 3) return "#808080";
    // a half-transparent theme colour: as it looks on the card
    const a = m.length > 3 ? m[3] : 1;
    const bg = a < 1 ? read("var(--card-background-color, #ffffff)") : [0, 0, 0];
    return "#" + m.slice(0, 3).map((n, i) => Math.round(n * a + (bg[i] ?? 0) * (1 - a)).toString(16).padStart(2, "0")).join("");
  }

  _onChange(ev) {
    const t = ev.target;
    const cfg = { ...this._cfg };
    const put = (k, v, dflt) => { if (v === "" || v === undefined || v === dflt) delete cfg[k]; else cfg[k] = v; };
    if (t.dataset.color || t.dataset.pick) {
      const k = t.dataset.color || t.dataset.pick;
      const colors = { ...(cfg.colors || {}) };
      const v = t.value.trim();
      if (v) colors[k] = v; else delete colors[k];
      if (Object.keys(colors).length) cfg.colors = colors; else delete cfg.colors;
    } else if (t.id === "entity") { if (!t.value.trim()) return; cfg.entity = t.value.trim(); }
    else if (t.id === "name") put("name", t.value.trim());
    else if (t.id === "zone_control_path") put("zone_control_path", t.value.trim());
    else if (t.id === "window_pause") put("window_pause", t.value.trim());
    else if (t.id === "show_name") put("show_name", t.checked, true);
    else if (t.id === "show_icons") put("show_icons", t.checked, true);
    else if (t.id === "show_settings") put("show_settings", t.checked, true);
    else if (t.id === "look") put("look", t.value);
    else if (t.id === "fill_strength") put("fill_strength", Number(t.value), 100);
    else return;
    this._cfg = cfg;
    this._fill();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
  }
}

if (!customElements.get("overkiz-atlantic-zone-control-thermostat-card-editor")) customElements.define("overkiz-atlantic-zone-control-thermostat-card-editor", ZoneThermostatCardEditor);
if (!customElements.get("overkiz-atlantic-zone-control-thermostat-card")) customElements.define("overkiz-atlantic-zone-control-thermostat-card", ZoneThermostatCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "overkiz-atlantic-zone-control-thermostat-card"))
  window.customCards.push({
    type: "overkiz-atlantic-zone-control-thermostat-card",
    name: "Atlantic Zone Control Thermostat",
    description: "Atlantic Pass APC Zone Control (Overkiz integration): thermostat dial for one zone (real target, Schedule | Manual | Off) or, with the zone control itself, the system mode and all zones.",
    preview: true,
    // offered in the card picker for a zone of the Zone Control and for the zone control itself ("All Zones")
    getEntitySuggestion: (hass, entityId) => {
      const st = entityId && entityId.startsWith("climate.") && hass && hass.states[entityId];
      const a = st && st.attributes;
      if (!a || (a.active_heating_time_program === undefined && a.zones_number === undefined)) return null;
      return { config: { type: "custom:overkiz-atlantic-zone-control-thermostat-card", entity: entityId } };
    },
  });
console.info(`%c overkiz-atlantic-zone-control-thermostat-card %c v${ZT_VERSION} `, "background:#ff8100;color:#fff", "background:#444;color:#fff");
}
