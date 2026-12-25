// Every word of the page in both languages, side by side: a line that is missing in one of them stops the build.
// Swiss spelling in German («ss», «du»). <b> marks the dark half of a heading. `c` sets the signs of the keyboard in the system's font.
const c = s => `<span class="sf">${s}</span>`;

export default {
  title: ["SeeSwitch: see your windows before you switch", "SeeSwitch: sieh deine Fenster, bevor du wechselst"],
  about: ["Hold Command, press Tab, and see your windows instead of only icons. Let go on the one you want. A free app for the Mac.",
    "Halte Command, drücke Tab und sieh deine Fenster statt nur Symbole. Lass beim gewünschten los. Eine kostenlose App für den Mac."],
  skip: ["Skip to content", "Zum Inhalt"],
  nav: ["Page", "Seite"],
  navPreviews: ["Previews", "Vorschau"],
  navQuestions: ["Questions", "Fragen"],
  navGet: ["Download", "Download"],

  // Hero
  h1: ["<b>See your windows</b> before you switch.", "<b>Sieh deine Fenster,</b> bevor du wechselst."],
  lede: [`${c("⌘")}Tab, with your windows instead of only icons.`, `${c("⌘")}Tab, mit deinen Fenstern statt nur Symbolen.`],
  get: ["Download for Mac", "Für Mac laden"],
  free: [`Free, for macOS 14 or later. <a href="#first">First start</a>`, `Kostenlos, ab macOS 14. <a href="#first">Erster Start</a>`],
  poster: ["SeeSwitch over a desktop with several windows: the three Safari windows as pictures, the row of apps below", "SeeSwitch über einem Schreibtisch mit mehreren Fenstern: die drei Safari-Fenster als Bilder, darunter die Reihe der Apps"],
  deck: ["Try SeeSwitch", "SeeSwitch ausprobieren"],
  cmdLabel: ["Command key: press to hold it down, press again to let go", "Command-Taste: drücken zum Halten, nochmals drücken zum Loslassen"],
  tabLabel: ["Tab key: next app", "Tab-Taste: nächste App"],
  keyTip: [`With your keyboard: hold Space for ${c("⌘")}, press Tab.`, `Mit deiner Tastatur: Leertaste halten für ${c("⌘")}, Tab drücken.`],

  // What the line beside the keys says; {app} is filled in by app.js.
  sayStart: ["Hold ⌘ and press Tab.", "Halte ⌘ und drücke Tab."],
  sayNow: ["Now press Tab.", "Jetzt Tab drücken."],
  sayOpen: ["Let go of ⌘ to switch.", "Lass ⌘ los, um zu wechseln."],
  sayDone: ["{app} is in front.", "{app} ist vorne."],
  sayTurn: ["Your turn: press Tab.", "Du bist dran: drücke Tab."],
  sayEsc: ["Closed. Nothing changed.", "Geschlossen. Alles wie vorher."],
  desktop: ["Desktop 1", "Schreibtisch 1"],
  appNotes: ["Notes", "Notizen"],
  appPhotos: ["Photos", "Fotos"],
  menus: ["File,Edit,View,Window,Help", "Ablage,Bearbeiten,Darstellung,Fenster,Hilfe"],
  clock: ["Fri Dec 25&ensp;6:20&#8239;PM", "Fr. 25. Dez.&ensp;18:20"],

  // The three previews
  h2previews: ["<b>Three previews.</b> Pick yours.", "<b>Drei Vorschauen.</b> Wähle deine."],
  previews: ["Preview", "Vorschau"],
  pNone: ["Icons only", "Nur Symbole"],
  pThumbs: ["Pictures", "Bilder"],
  pFull: ["Full size", "Volle Grösse"],
  pNoneText: ["Only the icons, as in Apple’s switcher.", "Nur die Symbole, wie bei Apple."],
  pThumbsText: [`All windows of the app you chose. Tab goes to the next app, ${c("↓")} to its next window.`, `Alle Fenster der gewählten App. Tab geht zur nächsten App, ${c("↓")} zu ihrem nächsten Fenster.`],
  pFullText: ["The window at full size, right where it is.", "Das Fenster in voller Grösse, genau dort, wo es ist."],
  pNoneAlt: ["The switcher with icons only, in the middle of the desktop", "Der Umschalter nur mit Symbolen, in der Mitte des Schreibtischs"],
  pThumbsAlt: ["Three Safari windows as pictures above the row of apps", "Drei Safari-Fenster als Bilder über der Reihe der Apps"],
  pFullAlt: ["The chosen Safari window at full size in its place, everything else dimmed", "Das gewählte Safari-Fenster in voller Grösse an seinem Platz, alles andere abgedunkelt"],

  filmAgain: ["Play again", "Nochmals abspielen"],
  filmStop: ["Stop", "Anhalten"],

  // What else it can do
  h2more: [`<b>Do more</b> while you hold ${c("⌘")}.`, `<b>Mach mehr,</b> während du ${c("⌘")} hältst.`],
  deskHead: ["Grouped by desktop", "Nach Schreibtisch geordnet"],
  deskText: ["Dots show how many windows an app has. Apps without a window stand in the small row below.", "Punkte zeigen, wie viele Fenster eine App hat. Apps ohne Fenster stehen in der kleinen Reihe darunter."],
  deskAlt: ["Two groups of apps, Desktop 1 and Desktop 2, each with a small picture of the desktop", "Zwei Gruppen von Apps, Schreibtisch 1 und 2, jede mit einem kleinen Bild des Schreibtischs"],
  findHead: ["Type to search", "Tippen zum Suchen"],
  findText: ["Keep holding and type a few letters.", "Halte weiter und tippe ein paar Buchstaben."],
  findAlt: ["After typing «lake», the two windows that match are left", "Nach dem Tippen von «lake» bleiben die zwei passenden Fenster"],
  deedHead: ["Close, minimise, hide or quit", "Schliessen, minimieren, ausblenden, beenden"],
  deedText: [`Click the buttons on the picture. Or hold ${c("⌥")} as well: W closes, M minimises, Q quits, H hides.`, `Klicke auf die Knöpfe im Bild. Oder halte auch ${c("⌥")}: W schliesst, M minimiert, Q beendet, H blendet aus.`],
  deedAlt: ["The chosen picture with two small buttons, close and minimise", "Das gewählte Bild mit zwei kleinen Knöpfen, Schliessen und Minimieren"],
  moreLine: [`Arrow keys, digits and the mouse work too. ${c("⇧")} goes backwards, Esc closes it.`, `Pfeiltasten, Ziffern und die Maus gehen auch. ${c("⇧")} geht rückwärts, Esc schliesst.`],

  // Privacy and the two permissions
  h2private: ["<b>Your windows</b> stay on your Mac.", "<b>Deine Fenster</b> bleiben auf deinem Mac."],
  privateText: ["Their pictures stay in memory. They are never saved and never sent: SeeSwitch only goes online to look for updates.", "Ihre Bilder bleiben im Arbeitsspeicher. Sie werden nie gespeichert und nie verschickt: SeeSwitch geht nur ins Internet, um nach Updates zu schauen."],
  permKeys: ["Accessibility", "Bedienungshilfen"],
  permKeysText: [`So that ${c("⌘")}Tab reaches SeeSwitch. This one alone is enough for the icons.`, `Damit ${c("⌘")}Tab bei SeeSwitch ankommt. Für die Symbole reicht sie allein.`],
  permPics: ["Screen Recording", "Bildschirmaufnahme"],
  permPicsText: ["So that you see your windows.", "Damit du deine Fenster siehst."],
  permSeen: [`With both, SeeSwitch sees your windows with their titles, and the keys you press. It reacts only while you hold ${c("⌘")}. None of it is saved, and none of it leaves your Mac. The code isn’t public.`,
    `Mit beiden sieht SeeSwitch deine Fenster mit ihren Titeln und die Tasten, die du drückst. Es reagiert nur, solange du ${c("⌘")} hältst. Nichts davon wird gespeichert, und nichts verlässt deinen Mac. Der Code ist nicht öffentlich.`],
  permHead: ["macOS asks for two permissions", "macOS fragt nach zwei Erlaubnissen"],
  passText: ["Password managers never show a picture. You can add other apps.", "Passwortmanager zeigen nie ein Bild. Du kannst weitere Apps hinzufügen."],
  privateAlt: ["The Passwords app in the switcher: its icon and the word Private instead of a picture", "Die App Passwörter im Umschalter: ihr Symbol und das Wort Private statt eines Bildes"],

  // Download
  h2get: ["<b>SeeSwitch</b> for your Mac.", "<b>SeeSwitch</b> für deinen Mac."],
  getText: ["Free, no account. For macOS 14 or later, in English and German.", "Kostenlos, ohne Konto. Ab macOS 14, auf Deutsch und Englisch."],
  getSoft: [`Apple hasn’t notarised it, so macOS stops the first start. <a href="#first">How to open it</a>`, `Es ist nicht von Apple notarisiert, darum hält macOS den ersten Start auf. <a href="#first">So öffnest du es</a>`],

  // Questions
  h2faq: ["<b>Questions</b>", "<b>Fragen</b>"],
  q1: ["What happens at the first start?", "Was passiert beim ersten Start?"],
  a1: [`<p>Drag SeeSwitch to Applications and open it. macOS says it can’t check the app. That is expected: SeeSwitch is signed, but Apple hasn’t notarised it.</p><p>Click Done. Then open System Settings, go to Privacy &amp; Security, scroll down to Security and click Open Anyway. The button stays there for about an hour. macOS asks for your password once, and after that SeeSwitch opens like any other app.</p>`,
    `<p>Zieh SeeSwitch in den Ordner Programme und öffne es. macOS sagt, dass es die App nicht prüfen kann. Das ist normal: SeeSwitch ist signiert, aber nicht von Apple notarisiert.</p><p>Klicke auf «Fertig». Öffne dann die Systemeinstellungen, geh zu «Datenschutz &amp; Sicherheit», scrolle zu «Sicherheit» und klicke auf «Dennoch öffnen». Der Knopf bleibt etwa eine Stunde dort. macOS fragt einmal nach deinem Passwort, danach öffnet sich SeeSwitch wie jede andere App.</p>`],
  q2: ["Do I have to allow Screen Recording?", "Muss ich die Bildschirmaufnahme erlauben?"],
  a2: [`<p>No. macOS counts every picture of a window as a screen recording, so SeeSwitch needs it for the previews. Without it you see the icons, as in Apple’s switcher.</p>`,
    `<p>Nein. Für macOS ist jedes Bild eines Fensters eine Bildschirmaufnahme, darum braucht SeeSwitch sie für die Vorschau. Ohne sie siehst du die Symbole, wie bei Apple.</p>`],
  q3: ["Does it go online?", "Geht es ins Internet?"],
  a3: ["<p>Only to look for updates. There is no account and no tracking.</p>", "<p>Nur, um nach Updates zu schauen. Es gibt kein Konto und kein Tracking.</p>"],
  q4: ["What if SeeSwitch quits or crashes?", "Was, wenn SeeSwitch beendet wird oder abstürzt?"],
  a4: [`<p>Apple’s own ${c("⌘")}Tab is back at once.</p>`, `<p>Apples eigenes ${c("⌘")}Tab ist sofort wieder da.</p>`],
  q5: ["Which windows does it show?", "Welche Fenster zeigt es?"],
  a5: ["<p>The ones on all your desktops and displays, in full screen too, and the ones you minimised. Apps without a window stand in a small row below.</p>", "<p>Die auf allen Schreibtischen und Bildschirmen, auch im Vollbild, und die minimierten. Apps ohne Fenster stehen in einer kleinen Reihe darunter.</p>"],
  q6: ["Does it slow my Mac down?", "Macht es meinen Mac langsamer?"],
  a6: [`<!-- TO BE CONFIRMED with the release build. Test build, M6 Mac mini, 30 windows: the switcher stands after half of the tries within 117 ms, slowest 124 (70 ms of it wait on purpose); first picture 43 to 99 ms later, all 30 after about 1.2 s; not in use 0.01 % processor, about 30 MB. --><p>On an M6 Mac mini with 30 windows, the switcher was there about a tenth of a second after the key. First you see the icons, then the pictures fill in. While you don’t use it, it takes almost no processor time and about 30 MB of memory.</p>`,
    `<!-- TO BE CONFIRMED with the release build. Test build, M6 Mac mini, 30 windows: the switcher stands after half of the tries within 117 ms, slowest 124 (70 ms of it wait on purpose); first picture 43 to 99 ms later, all 30 after about 1.2 s; not in use 0.01 % processor, about 30 MB. --><p>Auf einem Mac mini mit M6 und 30 Fenstern war der Umschalter etwa eine Zehntelsekunde nach dem Tastendruck da. Zuerst siehst du die Symbole, dann kommen die Bilder dazu. Solange du es nicht benutzt, braucht es fast keine Rechenzeit und etwa 30 MB Arbeitsspeicher.</p>`],
  q8: ["How does the chosen window get the keyboard?", "Wie bekommt das gewählte Fenster die Tastatur?"],
  a8: ["<p>macOS often brings a window to the front but leaves the keyboard somewhere else. So SeeSwitch sends the chosen app a small signal. It has the form of a mouse click, but it lies far outside every window and presses nothing.</p><p>Password fields and the login and permission windows of macOS don’t get it, and none is sent while Safe Exam Browser runs. A program that listens for mouse clicks, such as a click counter, may notice it.</p>",
    "<p>macOS holt ein Fenster oft nach vorne, lässt die Tastatur aber woanders. Darum schickt SeeSwitch der gewählten App ein kleines Signal. Es hat die Form eines Mausklicks, liegt aber weit ausserhalb aller Fenster und drückt nichts.</p><p>Passwortfelder und die Anmelde- und Erlaubnisfenster von macOS bekommen es nicht, und solange Safe Exam Browser läuft, wird keines verschickt. Ein Programm, das auf Mausklicks hört, zum Beispiel ein Klickzähler, kann es bemerken.</p>"],
  q7: ["Can it stay on during an exam?", "Kann es während einer Prüfung laufen?"],
  a7: ["<p>SeeSwitch stands aside by itself while Safe Exam Browser runs. Still, quit it before an exam.</p>", "<p>SeeSwitch hält sich von selbst heraus, solange Safe Exam Browser läuft. Beende es vor einer Prüfung trotzdem.</p>"],

  // Footer
  made: [`<b>SeeSwitch</b> is made by KorelUyar, next to <a href="https://rewarp.uyarid.com">Rewarp</a>, <a href="https://uyarid.com/#roomy">Roomy</a> and <a href="https://uyarid.com/#blanko">Blanko</a> on <a href="https://uyarid.com/">uyarid.com</a>.`,
    `<b>SeeSwitch</b> ist von KorelUyar, wie <a href="https://rewarp.uyarid.com">Rewarp</a>, <a href="https://uyarid.com/#roomy">Roomy</a> und <a href="https://uyarid.com/#blanko">Blanko</a> auf <a href="https://uyarid.com/">uyarid.com</a>.`],
  drawn: ["The desktop you can try is drawn. The other pictures are the app itself, with invented windows.", "Der Schreibtisch zum Ausprobieren ist gezeichnet. Die anderen Bilder zeigen die App selbst, mit erfundenen Fenstern."],
  photos: ["Photos from Unsplash", "Fotos von Unsplash"],
  marks: ["Mac, macOS, Safari and the app icons belong to Apple.", "Mac, macOS, Safari und die App-Symbole gehören Apple."],
};
