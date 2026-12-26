// Cette ligne dit à Visual Studio de ne pas souligner le code en rouge.
// @ts-nocheck

// Ce fichier gère le changement de thème (noir / blanc) sur toutes les pages.

var page = document.documentElement;

// 1) Tout de suite, avant que la page s'affiche :
//    on regarde si le visiteur avait choisi le thème blanc la dernière fois
if (localStorage.getItem("theme") == "clair") {
    page.classList.add("clair");
}

// 2) Quand la page est chargée : on branche le bouton
document.addEventListener("DOMContentLoaded", function () {

    var bouton = document.getElementById("bouton-theme");

    // Le texte du bouton dit vers quel thème on va passer
    function changerTexte() {
        if (page.classList.contains("clair")) {
            bouton.textContent = "Thème noir";
        } else {
            bouton.textContent = "Thème blanc";
        }
    }

    changerTexte();

    // Quand on clique sur le bouton
    bouton.addEventListener("click", function () {

        if (page.classList.contains("clair")) {
            // On était en blanc : on revient au noir
            page.classList.remove("clair");
            localStorage.setItem("theme", "sombre");
        } else {
            // On était en noir : on passe au blanc
            page.classList.add("clair");
            localStorage.setItem("theme", "clair");
        }

        changerTexte();
    });
});
