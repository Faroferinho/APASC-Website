// Slides variables
let indiceSlide = 0;
let slides = document.getElementsByClassName("slide-apasc");
let bolinhas = document.getElementsByClassName("bolinha");
let timer;

// Instagram Feed Variables
var sbiajaxurl = "wp-admin/admin-ajax.html";

function mostrarSlides() {
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("ativo");
        bolinhas[i].classList.remove("bolinha-ativa");
    }
    indiceSlide++;
    if (indiceSlide > slides.length) { indiceSlide = 1 }

    slides[indiceSlide - 1].classList.add("ativo");
    bolinhas[indiceSlide - 1].classList.add("bolinha-ativa");

    timer = setTimeout(mostrarSlides, 4000);
}

function mudarSlideManual(n) {
    clearTimeout(timer);
    indiceSlide = n - 1;
    mostrarSlides();
}

mostrarSlides();

if (HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules")) {
  const specScript = document.createElement("script");
  specScript.type = "speculationrules";
  specScript.textContent = JSON.stringify({
    "prefetch": [
      {
        "source": "document",
        "where": {
          "and": [
            { "href_matches": "/ONG/*" },
            {
              "not": {
                "href_matches": [
                  "/ONG/wp-*.php",
                  "/ONG/wp-admin/*",
                  "/ONG/wp-content/uploads/*",
                  "/ONG/wp-content/*",
                  "/ONG/wp-content/plugins/*",
                  "/ONG/wp-content/themes/astra/*",
                  "/ONG/*\\?(.+)"
                ]
              }
            },
            { "not": { "selector_matches": "a[rel~=\"nofollow\"]" } },
            { "not": { "selector_matches": ".no-prefetch, .no-prefetch a" } }
          ]
        },
        "eagerness": "conservative"
      }
    ]
  });
  document.head.appendChild(specScript);
}