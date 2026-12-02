let data = __dirname + "/testdata.txt";
//
data = __dirname + "/data.txt";

let fs = require("fs");
inStr = fs.readFileSync(data).toString("utf-8");

//add code here:

let inData = inStr.split("\n");
//console.log(inData);

let distance=0;
const pathSettings=["r","o","y","g","b","v"];

const getPosition = (color) => {
    return pathSettings.indexOf(color);
}

const addDistance = (color1, color2) => {
    let pos1 = getPosition(color1);
    let pos2 = getPosition(color2);
    
    if(pos1==pos2) distance = distance + 6;
    else if(pos1 > pos2) distance = distance + (6-pos1) + pos2;
    else distance = distance + (pos2 - pos1);
}

let currentColor = "r";
let instructions=inData[0];
console.log("instructions:",instructions,"instructions.length:", instructions.length);

//Rearrange Instructions
const swapPositions = (index1, index2) => {
  const chars = [...instructions];
  let temp = chars[index1];
  chars[index1] = chars[index2];
  chars[index2] = temp;
  instructions = chars.join("");
};

const getLongestDistanceArray = (color) => { 
    let returnArray = [];
    let colorPosition = getPosition(color);
    for (let i =0; i<=5; i++) {
        returnArray.push(pathSettings.at(colorPosition - i));
    }
    return returnArray;
 }

const getPositionNextLongestColor = (color, currentPositionInstructions) => { 
    return instructions.indexOf(color, currentPositionInstructions);
 }

let currentPositionInstructions = 0;
//i starts at -1 so it can look ahead
for(let i=-1; i<instructions.length-1; i++) {
    const longestDistanceArray = getLongestDistanceArray(currentColor);
    //console.log("longestDistanceArray:", longestDistanceArray);
    for(let j=0; j<longestDistanceArray.length; j++) {
        let largestDistancePosition = getPositionNextLongestColor(longestDistanceArray[j], i+1)
        //console.log("looking for '", longestDistanceArray[j], "' at position", i+1, "found at", largestDistancePosition);
        if(largestDistancePosition != -1) {
            if(largestDistancePosition > i+1) {
                swapPositions(i+1, largestDistancePosition);
            }
            currentColor = instructions[i+1];
            break;
        }
    }
}
console.log("rearranged instructions:", instructions);

//find Distance
currentColor = "r";
for (let position=0; position<instructions.length; position++) {
    let color1 = currentColor;
    let color2 = instructions[position];
    addDistance(color1, color2);
    //console.log("Color1:", color1, " Color2:", color2, " Total Distance:", distance);
    currentColor = color2;
}
console.log(distance);
