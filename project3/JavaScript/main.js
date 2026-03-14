//grid setup
const numCols = 70;
const numRows = 40;
const cellWidth = 10;
const cellSpacing = 1;

//sound effects
const s_reset     = new Audio("../media/reset.wav");
const s_randomize = new Audio("../media/randomize.wav");
const s_pause     = new Audio("../media/pause.wav");
const s_resume    = new Audio("../media/resume.wav");
const s_select    = new Audio("../media/select.wav");


const container = document.querySelector("#gridContainer");

const span = document.createElement('span');
span.className = 'cell';

//create grid
const cells = [];

for (let row = 0; row < numRows; row++) {
    cells.push([]);
    for (let col = 0; col < numCols; col++) {
        let cell = span.cloneNode();
        cell.style.left = `${col * (cellWidth + cellSpacing)}px`;
        cell.style.top = `${row * (cellWidth + cellSpacing)}px`;
        container.appendChild(cell);
        cells[row][col] = cell;
    }
}

let color = "red";

//gride editing method
container.onclick = toggleCell;

function toggleCell(e) {
    let rect = container.getBoundingClientRect();
    let mouseX = e.clientX - rect.left;
    let mouseY = e.clientY - rect.top;
    let col = Math.floor(mouseX / (cellWidth + cellSpacing));
    let row = Math.floor(mouseY / (cellWidth + cellSpacing));

    if (row < 0 || col < 0 || row >= numRows || col >= numCols) return;

    // store two-species state:
    lifeworld.world[row][col] = (color === "red") ? 2 : 1;

    updateGrid();
}

let mouseIsDown = false;

//see if user clicked onn a cell
container.onmousemove = (e) => {
    e.preventDefault();
    if (mouseIsDown) toggleCell(e);
};
container.onmousedown = (e) => {
    e.preventDefault();
    mouseIsDown = true;
};
window.onmouseup = () => mouseIsDown = false;

//user selecting new color
document.querySelector("#colorChooser").onchange = (e) => {
    s_select.play();
    color = e.target.value;
};

//life cycle loop
let lastFrame = performance.now();
let maxFrameDelay = 1000 / 12;
let paused = false;

//user clicking pause button
document.querySelector("#pauseBtn").onclick = () => {
    paused = !paused;

    if (paused) {
        s_pause.play();
        document.querySelector("#pauseBtn").textContent = "Resume";
    } else {
        s_resume.play();
        document.querySelector("#pauseBtn").textContent = "Pause";
    }
};

//animation loop
lifeworld.init(numCols, numRows);
loop(performance.now());
function loop(timestamp) {
    requestAnimationFrame(loop);

    if (paused) return;

    if (timestamp - lastFrame > maxFrameDelay) {
        lastFrame = timestamp;
        lifeworld.step();
        updateGrid();
    }
}

//update colors 
function updateGrid() {
    for (let row = 0; row < numRows; row++) {
        for (let col = 0; col < numCols; col++) {
            let val = lifeworld.world[row][col];
            let element = cells[row][col];

            if (val === 2) element.style.backgroundColor = "red";
            else if (val === 1) element.style.backgroundColor = "green";
            else element.style.backgroundColor = "white";
        }
    }
}

//Randomize
document.querySelector("#randomBtn").onclick = () => {
    s_randomize.play();
    lifeworld.randomSetup();
    updateGrid();
};

// reset
document.querySelector("#resetBtn").onclick = () => {
    s_reset.play();
    for (let r = 0; r < numRows; r++)
        for (let c = 0; c < numCols; c++)
            lifeworld.world[r][c] = 0;

    updateGrid();
};

