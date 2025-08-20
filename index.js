
const container = document.querySelector("#root");
const tooltip = document.createElement("div");
tooltip.setAttribute("id", "tooltip");
tooltip.setAttribute("class", "frame");
document.body.appendChild(tooltip);
const dataUrl = "https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/global-temperature.json";

async function getData(dataBase) {
    try {
        const response = await fetch(dataBase);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return result = await response.json();
    } catch (error) {
        console.error("Error type:", error.name);
        console.error("Error message:", error.message);
        console.error("Error stack:", error.stack);
        return null;
    }
}

const monthCorrespondance = {
    1: "January",
    2: "February",
    3: "March",
    4: "April",
    5: "May",
    6: "June",
    7: "July",
    8: "August",
    9: "September",
    10: "October",
    11: "November",
    12: "December"
};

function getColorCorrespondance(valOfVariance, valOfTemp) {
    const registeredTemp = Math.round(valOfTemp + valOfVariance).toFixed(1);
    if (registeredTemp < 3.9) {
        return "rgb(69, 117, 180)";
    } else if (registeredTemp >= 3.9 && registeredTemp < 5.0) {
        return "rgb(116, 173, 209)";
    } else if (registeredTemp >= 5.0 && registeredTemp < 6.1) {
        return "rgb(171, 217, 233)";
    } else if (registeredTemp >= 6.1 && registeredTemp < 7.2) {
        return "rgb(224, 243, 248)";
    } else if (registeredTemp >= 7.2 && registeredTemp < 8.3) {
        return "rgb(255, 255, 191)";
    } else if (registeredTemp >= 8.3 && registeredTemp < 9.5) {
        return "rgb(254, 224, 144)";
    } else if (registeredTemp >= 9.5 && registeredTemp < 10.6) {
        return "rgb(253, 174, 97)";
    } else if (registeredTemp >= 10.6 && registeredTemp < 11.7) {
        return "rgb(244, 109, 67)";
    } else if (registeredTemp >= 11.7) {
        return "rgb(215, 48, 39)";
    } else {
        return "none";
    }
}

function colorLegend(registeredTemp) {
    if (registeredTemp >= 2.8 && registeredTemp < 3.9) {
        return "rgb(69, 117, 180)";
    } else if (registeredTemp >= 3.9 && registeredTemp < 5.0) {
        return "rgb(116, 173, 209)";
    } else if (registeredTemp >= 5.0 && registeredTemp < 6.1) {
        return "rgb(171, 217, 233)";
    } else if (registeredTemp >= 6.1 && registeredTemp < 7.2) {
        return "rgb(224, 243, 248)";
    } else if (registeredTemp >= 7.2 && registeredTemp < 8.3) {
        return "rgb(255, 255, 191)";
    } else if (registeredTemp >= 8.3 && registeredTemp < 9.5) {
        return "rgb(254, 224, 144)";
    } else if (registeredTemp >= 9.5 && registeredTemp < 10.6) {
        return "rgb(253, 174, 97)";
    } else if (registeredTemp >= 10.6 && registeredTemp < 11.7) {
        return "rgb(244, 109, 67)";
    } else if (registeredTemp >= 11.7 && registeredTemp < 12.8) {
        return "rgb(215, 48, 39)";
    } else {
        return "none";
    }
}

function createHeatMap(data) {
    const margin = {
        "top": 60,
        "right": 80,
        "bottom": 60,
        "left": 80
    };
    const height = 520;
    const width = 1200;
    const elapsedtime = (d3.extent(data["monthlyVariance"].map(d => d["year"]))[1] - d3.extent(data["monthlyVariance"].map(d => d["year"]))[0]);

    const x = d3.scaleLinear()
        .domain(d3.extent(data["monthlyVariance"].map(d => d["year"])))
        // .nice(20)
        .range([margin["left"], width - margin["right"]]);
    const y = d3.scaleBand()
        // .domain(data["monthlyVariance"].map(d => d["month"]))
        .domain(d3.range(1, 13).reverse())
        .range([height - margin["bottom"], margin["top"]]);

    const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", height)
        .attr("viewBox", [0, 0, width, height])
        .attr("style", "max-width: 100%; height: auto;");
    svg.append("g")
        .attr("id", "x-axis")
        .attr("transform", `translate(0,${height - (margin["bottom"] + 20)})`)
        .call(d3.axisBottom(x).tickFormat(year => String(year)))
        .call(g => g.append("text")
            .attr("x", width / 2)
            .attr("y", 40)
            .attr("fill", "currentColor")
            .attr("text-anchor", "end")
            .text("Year"));
    svg.append("g")
        .attr("id", "y-axis")
        .attr("transform", `translate(${margin["left"]},-20)`)
        .call(d3.axisLeft(y).tickFormat(m => monthCorrespondance[m]))
        .call(g => g.append("text")
            .attr("transform", "translate(0,0)")
            .attr("transform", "rotate(-90)")
            // .attr("x", -margin["left"])
            // .attr("y", height / 2)
            .attr("fill", "currentColor")
            .attr("text-anchor", "start")
            .text("Month"));
    svg.append("g")
        .attr("id", "map")
        .attr("transform", `translate(0,-20)`)
        .selectAll("rect")
        .data(data["monthlyVariance"].map(d => d))
        .join("rect")
        .attr("class", "cell")
        .attr("data-year", d => d["year"])
        .attr("data-month", d => d["month"] - 1)
        .attr("data-temp", d => Math.round(data["baseTemperature"] + d["variance"]).toFixed(1))
        .attr("x", d => x(d["year"]))
        .attr("y", d => y(d["month"]))
        .attr("height", (height - margin["bottom"] - margin["top"]) / 12)
        // .attr("width", (width - margin["left"] - margin["right"]) / data["monthlyVariance"].length)
        // .attr("width", (width - margin["left"] - margin["right"]) / d3.extent(data["monthlyVariance"].map(d => d["year"])).length)
        .attr("width", (width - margin["left"] - margin["right"]) / elapsedtime)
        .attr("fill", d => getColorCorrespondance(d["variance"], data["baseTemperature"]))
        .on("mouseover", (event, d) => {
            const tooltip = document.querySelector("#tooltip");
            tooltip.setAttribute("data-year", `${d["year"]}`)
            tooltip.setAttribute("style", `
                left: ${event.pageX + 12}px;
                top: ${event.pageY - 28}px;
                visibility: visible;
                opacity: 1;
                display: flex;
                flex-flow: column;
                align-items: center;
                justify-content: center;`);
            tooltip.innerHTML =
                `<p>${monthCorrespondance[d["month"]]} ${d["year"]}</p>
                <p>${Math.round(data["baseTemperature"] + d["variance"]).toFixed(1)}°C</p>
                <p>${d["variance"] < 0 ? d["variance"].toFixed(1) : "+" + d["variance"].toFixed(1)}°C</p>`;
        })
        .on("mouseout", () => {
            const tooltip = document.querySelector("#tooltip");
            tooltip.setAttribute("style", "visibility: hidden; opacity: 0; transition: opacity 1s;");
        });

    const legendData = [2.8, 3.9, 5.0, 6.1, 7.2, 8.3, 9.5, 10.6, 11.7, 12.8]
    const x1 = d3.scaleLinear()
            .domain(d3.extent(legendData))
            .nice(5)
            .range([margin["left"], width / 3])

    svg.append("g")
        .attr("id", "legend")
        .call(g => g.append("g")
            .attr("transform", `translate(0,${height - (margin["bottom"] / 3)})`)
            .call(d3.axisBottom(x1)
                .tickValues(legendData)
                .tickFormat(d3.format(".1f"))
            ))
        .call(g => g.append("g")
            .attr("transform", `translate(0,${height - margin["bottom"] + 10})`)
            .selectAll("rect")
            .data(legendData)
            .join("rect")
            .attr("fill", d => colorLegend(d))
            .attr("x", d => x1(d))
            .attr("y", 0)
            .attr("height", 30)
            .attr("width", (width / 3 - margin["left"]) / legendData.length))

    return svg.node();
}

async function main() {
    const dataSet = await getData(dataUrl);
    const svg = createHeatMap(dataSet);
    container.appendChild(svg);
}

main();
