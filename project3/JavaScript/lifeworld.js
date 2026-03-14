const lifeworld = {

    init(numCols, numRows) {
        this.numCols = numCols;
        this.numRows = numRows;
        this.world = this.buildArray();
        this.worldBuffer = this.buildArray();
        this.randomSetup();
    },

    buildArray() {
        let outerArray = [];
        for (let row = 0; row < this.numRows; row++) {
            let innerArray = [];
            for (let col = 0; col < this.numCols; col++) {
                innerArray.push(0);
            }
            outerArray.push(innerArray);
        }
        return outerArray;
    },

    //randomly generate grid
    randomSetup() {
        for (let row = 0; row < this.numRows; row++) {
            for (let col = 0; col < this.numCols; col++) {

                let r = Math.random();

                if (r < 0.01) {
                    this.world[row][col] = 2; // red
                } else if (r < 0.32) {
                    this.world[row][col] = 1; // green
                } else {
                    this.world[row][col] = 0;
                }
            }
        }
    },

    // count greens and reds separately
    getNeighbors(row, col) {
        let green = 0;
        let red = 0;

        for (let r = -1; r <= 1; r++) {
            for (let c = -1; c <= 1; c++) {
                if (r === 0 && c === 0) continue;

                let nr = row + r;
                let nc = col + c;

                if (nr < 0 || nr >= this.numRows) continue;
                if (nc < 0 || nc >= this.numCols) continue;

                if (this.world[nr][nc] === 1) green++;
                if (this.world[nr][nc] === 2) red++;
            }
        }
        return { green, red };
    },

    //game of life rules
    step() {
        for (let row = 0; row < this.numRows; row++) {
            for (let col = 0; col < this.numCols; col++) {

                let cell = this.world[row][col];
                let { green, red } = this.getNeighbors(row, col);
                let total = green + red;

                //red always wins if both are present
                let dominant = (red > 0) ? 2 : 1;

                if (cell === 1 || cell === 2) {
                    //alive
                    this.worldBuffer[row][col] =
                        (total === 2 || total === 3) ? dominant : 0;
                } else {
                    //dead
                    this.worldBuffer[row][col] =
                        (total === 3) ? dominant : 0;
                }
            }
        }

        let tmp = this.world;
        this.world = this.worldBuffer;
        this.worldBuffer = tmp;
    }
};
