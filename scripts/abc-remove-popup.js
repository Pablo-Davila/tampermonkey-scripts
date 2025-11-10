// ==UserScript==
// @name         [ABC] Remove popup
// @namespace    https://pablodavila.eu
// @version      2025-11-10
// @description  Remove the "Disable your ad blocker" popup
// @author       Pablo Dávila Herrero
// @match        https://www.abc.es/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=abc.es
// ==/UserScript==

(function() {

    function remove_popup(){
        document.body.style.overflow = "auto";
        Array.from(
            document.getElementsByClassName("fc-ab-root")
        ).forEach(n => n.remove());
    }

    document.addEventListener("keydown", function(event) {
        if (event.ctrlKey && event.key === " ") {
            console.log("Ctrl+Space detected");
            remove_popup();
        }
    });
})();
