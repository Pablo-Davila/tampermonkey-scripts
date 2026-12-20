// ==UserScript==
// @name         [Wallapop] Reserve products
// @namespace    https://pablodavila.eu
// @version      2026-12-20
// @description  Mark all your products as reserved. Used twice, it allows you to update all products in the flick of an eye ;)
// @author       Pablo Dávila Herrero
// @match        https://es.wallapop.com/app/catalog/published
// @icon         https://www.google.com/s2/favicons?sz=64&domain=wallapop.com
// ==/UserScript==

(function () {

    function update_products() {
        let cs = document.getElementsByClassName("btn-reactivate");
        for(let c of cs) c.click();

        let a = document.getElementsByClassName("btn-reserve");
        for (let b of a) b.click();
    }

    document.addEventListener("keydown", function (event) {
        if (event.ctrlKey && event.key === " ") {
            console.log("Ctrl+Space detected");
            update_products();
        }
    });
})();
