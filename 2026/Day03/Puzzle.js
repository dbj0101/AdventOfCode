let data = __dirname + "/testdata.txt";
//
data = __dirname + "/data.txt";

let fs = require("fs");
inStr = fs.readFileSync(data).toString("utf-8");

let inData = inStr.split("\n");
//console.log(inData);

const gridLocation={
    squareCount: 0,
    location: { x: 0, y: 0 },
    distance: 0,
    locationBottomLeft: { x: 0, y: 0 },
    locationTopRight: { x: 0, y: 0 },
    LocationBottomRight: { x: 0, y: 0 },
    LocationTopLeft: { x: 0, y: 0 },
    lookCurrent() {
        if (inData[this.location.x][this.location.y] === "#") {
            return true;
        }
        return false;
    },
    lookDown() {
        const tempLocation = {...this.location};
        tempLocation.y = this.location.y + this.distance;
        if (tempLocation.y < inData.length && inData[tempLocation.x][tempLocation.y] === "#") {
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
        if (tempLocation.x < inData[0].length && inData[tempLocation.x][tempLocation.y] === "#") {
            this.LocationBottomRight.x = Number(tempLocation.x);
            this.LocationBottomRight.y = Number(tempLocation.y);
            return true;
        }
        return false;
    },
    lookUp() {
        const tempLocation = {...this.LocationBottomRight};
        tempLocation.y = this.LocationBottomRight.y - this.distance;
        if (tempLocation.y >= 0 && inData[tempLocation.x][tempLocation.y] === "#") {
            this.LocationTopLeft.x = Number(tempLocation.x);
            this.LocationTopLeft.y = Number(tempLocation.y);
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
    }
}
for (let y = 0; y < inData[0].length-1; y++) {
    gridLocation.location.y = y;
    for (let x = 0; x < inData.length-1; x++) {
        gridLocation.location.x = x;
        gridLocation.checkSquare();
    }//for (let x = 0; x < inData.length-1; x++) 
}//for (let y = 0; y < inData[0].length-1; y++)


console.log(gridLocation.squareCount);