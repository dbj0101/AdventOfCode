let data = __dirname + "/testdata.txt";
//
data = __dirname + "/data.txt";

let fs = require("fs");
inStr = fs.readFileSync(data).toString("utf-8");

let inData = inStr.split("\n");
//console.log(inData);

const gridLocation={
    squareCount: 0,
    duplicateSquareCount: 0,
    location: { x: 0, y: 0 },
    distance: 0,
    xDistance: 0,
    yDistance: 0,
    locationBottomLeft: { x: 0, y: 0 },
    locationTopRight: { x: 0, y: 0 },
    locationBottomRight: { x: 0, y: 0 },
    locationTopLeft: { x: 0, y: 0 },
    getLocationValue(inLocation) {
        if (this.checkInSquare(inLocation)) {
            return inData[inLocation.y][inLocation.x];
        }
    },
    lookCurrent() {
        if (inData[this.location.y][this.location.x] === "#") {
            return true;
        }
        return false;
    },
    lookDown() {
        const tempLocation = {...this.location};
        tempLocation.y = this.location.y + this.distance;
        if (tempLocation.y < inData.length && inData[tempLocation.y][tempLocation.x] === "#") {
            this.locationBottomLeft.x = Number(tempLocation.x);
            this.locationBottomLeft.y = Number(tempLocation.y);
            return true;
        }
        return false;
    },
    lookRight() {
        const tempLocation = {...this.locationBottomLeft};
        tempLocation.x = this.locationBottomLeft.x + this.distance;
        //console.log("tempLocation: " + tempLocation.x + "," + tempLocation.y);
        if (tempLocation.x < inData[0].length && inData[tempLocation.y][tempLocation.x] === "#") {
            this.locationBottomRight.x = Number(tempLocation.x);
            this.locationBottomRight.y = Number(tempLocation.y);
            return true;
        }
        return false;
    },
    lookUp() {
        const tempLocation = {...this.locationBottomRight};
        tempLocation.y = this.locationBottomRight.y - this.distance;
        if (tempLocation.y >= 0 && inData[tempLocation.y][tempLocation.x] === "#") {
            this.locationTopLeft.x = Number(tempLocation.x);
            this.locationTopLeft.y = Number(tempLocation.y);
            return true;
        }
        return false;
    },
    checkSquare() {
        for (let dist = 1; dist < inData[0].length; dist++) {
            this.distance=dist;
            if (this.lookCurrent() && this.lookDown()) {
                //console.log("Found bottom left");
                if (this.lookRight()) {
                    //console.log("Found bottom right");
                    if (this.lookUp()) {
                        //console.log("Found top left");
                        //console.log("Found square at: " + this.location.x + "," + this.location.y, "Distance: " + this.distance);
                        this.squareCount++;
                    }//lookUp
                }//lookRight
            }//if (gridLocation.lookCurrent() && gridLocation.lookDown())
        }//for (let distance = 1; distance < inData[0].length; distance++)
    },
    checkInSquare(location) {
        //console.log("check location:",location);
        if(location.x < inData[0].length && location.x >=0 && location.y < inData.length && location.y >=0) return true;
        //console.log("Out of bounds: " + location.x + "," + location.y);
        return false;
    },
    lookDiagonalDown() {
        const tempLocation = {...this.location};
        tempLocation.y = this.location.y + this.yDistance;
        tempLocation.x = this.location.x + this.xDistance;
        //console.log("lookDiagonalDown tempLocation:", tempLocation.x, tempLocation.y, "Is in square:", this.checkInSquare(tempLocation), "Value:", this.getLocationValue(tempLocation));
        if (this.checkInSquare(tempLocation) && this.getLocationValue(tempLocation) === "#") {
            this.locationBottomLeft.x = Number(tempLocation.x);
            this.locationBottomLeft.y = Number(tempLocation.y);
            return true;
        }
        return false;
    },
    lookDiagonalRight() {
        const tempLocation = {...this.locationBottomLeft};
        tempLocation.y = this.locationBottomLeft.y + (this.xDistance * -1);
        tempLocation.x = this.locationBottomLeft.x + this.yDistance;
        //console.log("lookDiagonalRight tempLocation:", tempLocation.x, tempLocation.y, "Is in square:", this.checkInSquare(tempLocation), "Value:", this.getLocationValue(tempLocation));
        if (this.checkInSquare(tempLocation) && this.getLocationValue(tempLocation) === "#") {
            this.locationBottomRight.x = Number(tempLocation.x);
            this.locationBottomRight.y = Number(tempLocation.y);
            return true;
        }
        return false;
    },
    lookDiagonalUp() {
        const tempLocation = {...this.locationBottomRight};
        tempLocation.y = this.locationBottomRight.y + (this.yDistance * -1);
        tempLocation.x = this.locationBottomRight.x + (this.xDistance * -1);
        //console.log("lookDiagonalUp tempLocation:", tempLocation.x, tempLocation.y, "Is in square:", this.checkInSquare(tempLocation), "Value:", this.getLocationValue(tempLocation));
        if (this.checkInSquare(tempLocation) && this.getLocationValue(tempLocation) === "#") {
            this.locationTopRight.x = Number(tempLocation.x);
            this.locationTopRight.y = Number(tempLocation.y);
            return true;
        }
        return false;
    },
    checkDiagonalSquare() {
        if(this.lookCurrent()) {
            for(let xDist = 0; xDist < this.location.x/*inData[0].length*/; xDist++) {
                this.xDistance = xDist - this.location.x;
                for(let yDist = 1; this.location.y + yDist < inData.length; yDist++) {
                    this.yDistance = yDist;
                    //console.log("Check for diagonal square at: " + this.location.x + "," + this.location.y, "X Distance: " + this.xDistance, "Y Distance: " + this.yDistance);
                    if(this.lookDiagonalDown()) {
                        if(this.lookDiagonalRight()) {
                            if(this.lookDiagonalUp()) {
                                //console.log("Found diagonal square at: " + this.location.x + "," + this.location.y, "X Distance: " + this.xDistance, "Y Distance: " + this.yDistance);
                                this.squareCount++;
                            }//lookDiagonalUp
                        }//lookDiagonalRight
                    }//lookDiagonalDown
                }//for yDist
            }//for xDist
        }//if(this.lookCurrent())
    }//checkDiagonalSquare()
}
for (let y = 0; y < inData.length-1; y++) {
    gridLocation.location.y = y;
    for (let x = 0; x < inData[0].length-1; x++) {
        gridLocation.location.x = x;
        gridLocation.checkSquare();
        gridLocation.checkDiagonalSquare();
    }//for (let x = 0; x < inData.length-1; x++) 
}//for (let y = 0; y < inData[0].length-1; y++)

console.log(gridLocation.squareCount);


// gridLocation.location.x = 0;
// gridLocation.location.y = 3;
// console.log(inData);
// console.log("Current location:", gridLocation.getLocationValue(gridLocation.location), gridLocation.location.x, gridLocation.location.y);
// gridLocation.checkDiagonalSquare();
// console.log("Diagonal square count:", gridLocation.squareCount);


