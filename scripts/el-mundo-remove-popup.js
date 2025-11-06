// ==UserScript==
// @name         [El Mundo] Remove popup
// @namespace    https://pablodavila.eu
// @version      2025-11-06
// @description  Remove the "Disable your ad blocker" popup
// @author       Pablo Dávila Herrero
// @match        https://www.elmundo.es/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=elmundo.es
// ==/UserScript==

(function () {

    function remove_popup() {
        Array.from(
            document.getElementsByClassName("fc-dialog-container")
        ).forEach(popup => popup.remove());
        Array.from(
            document.getElementsByTagName("body")
        ).forEach(body => { body.style.overflow = "unset" });
    }

    document.addEventListener("keydown", function (event) {
        if (event.ctrlKey && event.key === " ") {
            console.log("Ctrl+Space detected");
            remove_popup();
        }
    });
})();
