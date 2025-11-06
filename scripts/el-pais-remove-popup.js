// ==UserScript==
// @name         [El País] Remove popup
// @namespace    https://pablodavila.eu
// @version      2025-11-06
// @description  Remove the "Disable your ad blocker" popup
// @author       Pablo Dávila Herrero
// @match        https://elpais.com/*
// @icon         https://static.elpais.com/dist/resources/images/favicon_96.png
// ==/UserScript==

(function () {

    function remove_popup() {
        document.body.style.overflow = "auto";
        Array.from(
            document.getElementsByClassName("fc-ab-root")
        ).forEach(n => n.remove());
    }

    document.addEventListener("keydown", function (event) {
        if (event.ctrlKey && event.key === " ") {
            console.log("Ctrl+Space detected");
            remove_popup();
        }
    });
})();
