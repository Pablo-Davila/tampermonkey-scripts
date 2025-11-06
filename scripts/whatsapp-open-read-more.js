// ==UserScript==
// @name         [WhatsApp] Open "read more"
// @namespace    https://pablodavila.eu
// @version      2025-11-06
// @description  Click "read more" button on long visible chat messages.
// @author       Pablo Dávila Herrero
// @match        https://web.whatsapp.com/
// @icon         https://www.google.com/s2/favicons?sz=64&domain=whatsapp.com
// ==/UserScript==

(function() {
    function open_read_more(){
        Array.from(
            document.getElementsByClassName("read-more-button")
        ).forEach(b => b.click());
    }

    document.addEventListener('keydown', function(event) {
        if (event.ctrlKey && event.key === ' ') {
            console.log("Ctrl+Space detected");
            open_read_more();
        }
    });
})();
