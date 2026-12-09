
let display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        if (!display.value || !/^[0-9+\-*/.() ]+$/.test(display.value)) {
            display.value = "Error";
            return;
        }

        let result = Function('"use strict"; return (' + display.value + ')')();

        if (!Number.isFinite(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }
    } catch {
        display.value = "Error";
    }
}
