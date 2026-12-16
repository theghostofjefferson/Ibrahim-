// Every unit stores how many "base" units it equals (meters, litres, kilograms),
// so any unit can convert to any other by going through the base.
// Temperature isn't a simple multiplier, so it has its own to/from functions.
const categories = {
    Length: {
        base: "m",
        units: {
            "millimeters": 0.001,
            "centimeters": 0.01,
            "meters": 1,
            "kilometers": 1000,
            "inches": 0.0254,
            "feet": 0.3048,
            "yards": 0.9144,
            "miles": 1609.344
        }
    },
    Volume: {
        units: {
            "milliliters": 0.001,
            "liters": 1,
            "cups (US)": 0.2365882365,
            "pints (US)": 0.473176473,
            "gallons (US)": 3.785411784,
            "fluid ounces (US)": 0.0295735295625
        }
    },
    Mass: {
        units: {
            "grams": 0.001,
            "kilograms": 1,
            "ounces": 0.028349523125,
            "pounds": 0.45359237,
            "stone": 6.35029318
        }
    },
    Temperature: {
        units: {
            "celsius": { toBase: c => c, fromBase: c => c },
            "fahrenheit": { toBase: f => (f - 32) * 5 / 9, fromBase: c => c * 9 / 5 + 32 },
            "kelvin": { toBase: k => k - 273.15, fromBase: c => c + 273.15 }
        }
    }
}

// Sensible starting pair for each category
const defaults = {
    Length: ["meters", "feet"],
    Volume: ["liters", "gallons (US)"],
    Mass: ["kilograms", "pounds"],
    Temperature: ["celsius", "fahrenheit"]
}

const tabsEl = document.getElementById("tabs")
const inputEl = document.getElementById("input-el")
const fromEl = document.getElementById("from-el")
const toEl = document.getElementById("to-el")
const swapEl = document.getElementById("swap-el")
const resultEl = document.getElementById("result-el")
const tableEl = document.getElementById("table-el")

let current = "Length"

function convert(value, from, to) {
    const units = categories[current].units
    const a = units[from]
    const b = units[to]
    if (typeof a === "number") {
        return value * a / b
    }
    return b.fromBase(a.toBase(value))
}

function format(n) {
    if (!isFinite(n)) return "-"
    if (n === 0) return "0"
    const abs = Math.abs(n)
    // Very big or very small numbers go scientific, everything else gets up to 4 decimals
    if (abs >= 1e9 || abs < 1e-4) return n.toExponential(3)
    return Number(n.toFixed(4)).toLocaleString("en-US", { maximumFractionDigits: 4 })
}

function fillSelect(select, names, chosen) {
    select.innerHTML = ""
    for (const name of names) {
        const opt = document.createElement("option")
        opt.value = name
        opt.textContent = name
        if (name === chosen) opt.selected = true
        select.appendChild(opt)
    }
}

function render() {
    const raw = inputEl.value
    const from = fromEl.value
    const to = toEl.value
    const names = Object.keys(categories[current].units)

    if (raw === "" || isNaN(Number(raw))) {
        resultEl.textContent = "Type a number to convert."
        tableEl.innerHTML = ""
        return
    }

    const value = Number(raw)
    resultEl.textContent = `${format(value)} ${from} = ${format(convert(value, from, to))} ${to}`

    tableEl.innerHTML = ""
    for (const name of names) {
        if (name === from) continue
        const tr = document.createElement("tr")
        const left = document.createElement("td")
        const right = document.createElement("td")
        left.textContent = name
        right.textContent = format(convert(value, from, name))
        tr.append(left, right)
        tableEl.appendChild(tr)
    }
}

function setCategory(name) {
    current = name
    const names = Object.keys(categories[name].units)
    fillSelect(fromEl, names, defaults[name][0])
    fillSelect(toEl, names, defaults[name][1])
    for (const btn of tabsEl.children) {
        btn.setAttribute("aria-selected", btn.textContent === name)
    }
    render()
}

for (const name of Object.keys(categories)) {
    const btn = document.createElement("button")
    btn.type = "button"
    btn.textContent = name
    btn.setAttribute("role", "tab")
    btn.addEventListener("click", () => setCategory(name))
    tabsEl.appendChild(btn)
}

swapEl.addEventListener("click", () => {
    const a = fromEl.value
    fromEl.value = toEl.value
    toEl.value = a
    render()
})

inputEl.addEventListener("input", render)
fromEl.addEventListener("change", render)
toEl.addEventListener("change", render)

setCategory("Length")
