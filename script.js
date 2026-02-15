let tlo = ["tlo1", "tlo2", "tlo3"];
let los = Math.floor(Math.random() * tlo.length);
document.body.className = tlo[los];


let ciekawostki = [
  "Ciekawostka: Pierwsze auta były wolniejsze od rowerów.",
  "Ciekawostka: ABS stał się popularny w latach 80.",
  "Ciekawostka: Najwięcej aut produkuje się w Chinach.",
  "Ciekawostka: Silniki V12 są dziś rzadkie.",
  "Ciekawostka: Auta elektryczne istniały już 100 lat temu."
];
document.getElementById("ciekawostka").innerHTML =
ciekawostki[Math.floor(Math.random() * ciekawostki.length)];

let auta = [
  ["Toyota Supra", "Sportowe auto"],
  ["BMW M3", "Szybkie BMW"],
  ["Audi RS6", "Duże i szybkie"],
  ["Ford Mustang", "Amerykańskie coupe"],
  ["Mazda MX-5", "Mały roadster"],
  ["Tesla Model 3", "Auto elektryczne"],
  ["Volkswagen Golf GTI", "Hot hatch"],
  ["Mercedes C63", "Mocny sedan"],
  ["Nissan Skyline", "Japońska legenda"],
  ["Honda Civic Type R", "Sportowy hatchback"]
];


function pokaz(auta) {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  for (let i = 0; i < auta.length; i++) {
    lista.innerHTML +=
      "<div class='auto'>" +
      auta[i][0] +
      "<br>" +
      auta[i][1] +
      "</div>";
  }

}

pokaz(auta);

function filtruj() {
  let tekst = document.getElementById("szukaj").value.toLowerCase();
  let wynik = [];

  for (let i = 0; i < auta.length; i++) {
    if (auta[i][0].toLowerCase().includes(tekst)) {
      wynik.push(auta[i]);
    }
  }

  pokaz(wynik);
}

function zaloguj() {
  let login = document.getElementById("login").value;

  if (login == "") {
    document.getElementById("blad").innerHTML = "Uzupełnij login!";
    document.getElementById("witaj").innerHTML = "";
  } else {
    document.getElementById("blad").innerHTML = "";
    document.getElementById("witaj").innerHTML = "Witaj " + login + "!";
  }
}
