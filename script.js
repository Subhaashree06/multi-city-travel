let cityList = [];

// Create cost matrix UI
function createMatrix() {
    cityList = document.getElementById("cities").value.split(",").map(c => c.trim());
    let n = cityList.length;

    let html = "<table><tr><th></th>";

    cityList.forEach(city => html += `<th>${city}</th>`);
    html += "</tr>";

    for (let i = 0; i < n; i++) {
        html += `<tr><th>${cityList[i]}</th>`;

        for (let j = 0; j < n; j++) {
            if (i === j) {
                html += `<td><input type="number" value="0" disabled></td>`;
            } else {
                html += `<td><input type="number" id="c${i}${j}" min="0"></td>`;
            }
        }
        html += "</tr>";
    }

    html += "</table>";
    document.getElementById("matrix").innerHTML = html;
}

// Floyd Algorithm
function floyd() {
    let n = cityList.length;
    let INF = 99999;
    let dist = [];

    for (let i = 0; i < n; i++) {
        dist[i] = [];
        for (let j = 0; j < n; j++) {
            if (i === j) {
                dist[i][j] = 0;
            } else {
                let val = document.getElementById(`c${i}${j}`).value;
                dist[i][j] = val === "" ? INF : parseInt(val);
            }
        }
    }

    for (let k = 0; k < n; k++)
        for (let i = 0; i < n; i++)
            for (let j = 0; j < n; j++)
                if (dist[i][k] + dist[k][j] < dist[i][j])
                    dist[i][j] = dist[i][k] + dist[k][j];

    displayResult(dist);
    drawGraph(dist);
}

// Display result matrix
function displayResult(dist) {
    let html = "<table><tr><th></th>";

    cityList.forEach(city => html += `<th>${city}</th>`);
    html += "</tr>";

    for (let i = 0; i < dist.length; i++) {
        html += `<tr><th>${cityList[i]}</th>`;
        for (let j = 0; j < dist.length; j++) {
            html += `<td>${dist[i][j] >= 99999 ? "∞" : dist[i][j]}</td>`;
        }
        html += "</tr>";
    }

    html += "</table>";
    document.getElementById("result").innerHTML = html;
}

// Graph visualization
function drawGraph(dist) {
    let nodes = cityList.map((c, i) => ({
        id: i,
        label: c,
        color: "#667eea"
    }));

    let edges = [];

    for (let i = 0; i < dist.length; i++) {
        for (let j = 0; j < dist.length; j++) {
            if (i !== j && dist[i][j] < 99999) {
                edges.push({
                    from: i,
                    to: j,
                    label: dist[i][j].toString(),
                    arrows: "to",
                    color: "#28a745"
                });
            }
        }
    }

    let container = document.getElementById("graph");
    new vis.Network(container, { nodes, edges }, {
        physics: true,
        edges: { font: { align: "top" } }
    });
}
