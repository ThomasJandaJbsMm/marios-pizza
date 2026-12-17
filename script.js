const jetzt = new Date();                                    // jetzt: Datum + Uhrzeit
const wochentag = jetzt.getDay();                            // 0 = Sonntag, 1 = Montag … 6 = Samstag
const stunde = jetzt.getHours() + jetzt.getMinutes() / 60;   // 13:30 Uhr → 13.5
console.log(wochentag, stunde);



let offen = false;
if (wochentag === 0) { // Sonntag

    if(stunde >= 12 && stunde < 21)            
    {
        offen = true;
    }   

} else if (wochentag === 6) { // Samstag
                              
    offen = stunde >= 12 && stunde < 23;

} else if (wochentag >= 2) { // Dienstag bis Freitag
    if((stunde >= 11.5 && stunde < 14) || (stunde >= 17 && stunde < 22))
    {
        offen = true;       
    }                      
}
// Montag: kein Zweig passt – offen bleibt false
console.log("Geöffnet:", offen);



let tagName;
switch (wochentag) {
    case 0: tagName = "Sonntag"; break;
    case 1: tagName = "Montag"; break;
    case 2: tagName = "Dienstag"; break;
    case 3: tagName = "Mittwoch"; break;
    case 4: tagName = "Donnerstag"; break;
    case 5: tagName = "Freitag"; break;
    case 6: tagName = "Samstag"; break;
}
console.log("Wochentag:", tagName);

const status = document.getElementById("status");
if (offen) {
    status.textContent = `Heute ist ${tagName} – wir haben gerade geöffnet. Bis gleich!`;
    status.classList.add("offen");
} else {
    status.textContent = `Heute ist ${tagName} – wir haben gerade geschlossen.`;
    status.classList.add("geschlossen");
}





const pizzeria = "Mario's Pizza";      // Text (String) – in Anführungszeichen
const preisMargherita = 12.5;          // Zahl (Number) – mit Punkt, nicht Komma!
let anzahlGaeste = 4;                  // Zahl, darf sich ändern
const geoeffnet = true;                // Wahrheitswert (Boolean): true oder false
const steuersatz = 0.08875;

anzahlGaeste = anzahlGaeste + 2;
//console.log("Gäste:", anzahlGaeste);
//console.log(typeof pizzeria, typeof preisMargherita, typeof geoeffnet);

// Preistabelle 1 bis 5 Pizzen
for (let n = 2; n <= 5; n+=2) {
    console.log(`${n} × Margherita = ${(n * preisMargherita).toFixed(2)} $`);
}


// Wie viele Margheritas bekommt man für 100 $?
let budget = 100;
let pizzenImBudget = 0;
while (budget >= preisMargherita) {
    budget = budget - preisMargherita;
    pizzenImBudget++;
}
//console.log(`Für 100 $ gibt es ${pizzenImBudget} Margheritas, Rest ${budget.toFixed(2)} $`);


function mitSteuerALT(preis) {
    return preis * (1 + steuersatz);
}

const mitSteuerARROW1 = (preis) => { return preis * (1 + steuersatz); };
const mitSteuer = (preis) => preis * (1 + steuersatz);


//console.log(mitSteuer(15.5));

const formatPreis = (preis) => preis.toFixed(2).replace(".", ",") + " $";
//console.log(formatPreis(mitSteuer(preisMargherita)));   // "13,61 $"

let preisMitSteuer = mitSteuer(preisMargherita);
let preisFormatiert = formatPreis(preisMitSteuer);
//console.log(preisFormatiert);   // "13,61 $"



// Mario's Special (16,50 $, Schinken, Pilze, Oliven)
// Luigi's Verde (15 $, Spinat, Rucola, Pesto, vegetarisch).


const pizzen = [
    { name: "Margherita",      belag: "Tomaten, Mozzarella, Basilikum",           preis: 12.5, vegetarisch: true  },
    { name: "Pepperoni",       belag: "Tomaten, Mozzarella, Pepperoni-Salami",    preis: 14.0, vegetarisch: false },
    { name: "Funghi",          belag: "Tomaten, Mozzarella, frische Champignons", preis: 14.0, vegetarisch: true  },
    { name: "Mario's Special", belag: "Schinken, Pilze, Oliven",                  preis: 16.5, vegetarisch:false  },
    { name: "Luigi's Verde",   belag: "Spinat, Rucola, Pesto",                    preis: 15,   vegetarisch:true   }
];

//console.log(pizzen.length);
//console.log(pizzen[4].name);
//console.log(pizzen[0].preis);
//console.log(pizzen[2].vegetarisch);
//console.log(pizzen[0].belag);

pizzen.push({ name: "TAI11 Family", belag: "Tomaten, Mozzeralla", preis: 20, vegetarisch:true });

let letztePizzaIndex = pizzen.length - 1;
//console.log(pizzen[letztePizzaIndex].name);

for(const pizza of pizzen)
{
    console.log(pizza.name, pizza.preis);
}
for(let i=0; i<pizzen.length; i++)
{
    console.log(pizzen[i].name, pizzen[i].belag);
}




const menuButton = document.getElementById("menu-button");
const navListe = document.querySelector("nav ul");
menuButton.addEventListener("click", () => {
    navListe.classList.toggle("offen");
});



const karteButton = document.getElementById("karte-laden");
const karte = document.getElementById("karte");
karteButton.addEventListener("click", () => {
    karte.innerHTML = `<iframe src="https://www.google.com/maps?q=Court+Street+Montague+Street+Brooklyn+NY&output=embed"
        width="100%" height="350" style="border: 0" loading="lazy" title="Karte: Mario's Pizza in Brooklyn"></iframe>`;
});



const nachOben = document.querySelector('a[href="#top"]');
nachOben.addEventListener("click", (ereignis) => {
    ereignis.preventDefault();                          // Standard (springen) unterdrücken
    window.scrollTo({ top: 0, behavior: "smooth" });    // stattdessen weich scrollen
});






/* Übung 5, Aufgabe 2 */
const form = document.getElementById("reservierung");
//console.log(form);

form.addEventListener("submit", (e) => { 

    /* verhindert, das das formular losgeschickt wird */
    e.preventDefault();

    /* werte lesen */
    const name = form.name.value;
    const personen = form.personen.value;
    const zeit = form.zeit.value;
    const datum = form.datum.value;

    // 3. in die Konsole schreiben
    console.log(name, personen, zeit, datum);

    // Prüfe
    let fehler = pruefe(name);
    console.log(fehler);

});



/* Übung 5, Aufgabe 3 */
function pruefe(name)
{
    let fehler = "";

    if(name === "")
    {
        fehler = "Kein Name eingegeben";
        return fehler;
    }

    return fehler;
}