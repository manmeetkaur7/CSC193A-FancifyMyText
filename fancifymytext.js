function bigger() {
    document.getElementById("text").style.fontSize = "24pt";
}

function changeStyle() {
    var text = document.getElementById("text");
    if (document.getElementById("fancy").checked) {
        text.style.fontWeight = "bold";
        text.style.color = "blue";
        text.style.textDecoration = "underline";
    } else {
        text.style.fontWeight = "normal";
        text.style.color = "black";
        text.style.textDecoration = "none";
    }
}

function moo() {
    var text = document.getElementById("text");
    var sentences = text.value.toUpperCase().split(".");

    // The last part has no ending period, so leave it without a suffix.
    for (var i = 0; i < sentences.length - 1; i++) {
        if (sentences[i].trim() !== "") {
            // Add the suffix before any spaces or line breaks at the end.
            sentences[i] = sentences[i].replace(/(\S)(\s*)$/, "$1-Moo$2");
        }
    }

    text.value = sentences.join(".");
}