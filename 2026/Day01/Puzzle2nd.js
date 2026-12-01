let data = __dirname + "/testdata.txt";
//
data = __dirname + "/data.txt";

let fs = require("fs");
inStr = fs.readFileSync(data).toString("utf-8");

let inData = inStr.split("\n");

const numMap = new Map();

//console.log("Starting Location", padLock.currentLoc);
inData.forEach((val) => {
    if(numMap.has(val))
        numMap.set(val, numMap.get(val) + 1);
    else
        numMap.set(val, 1);
});
//console.log("numMap",numMap);

const sortedMap = new Map([...numMap.entries()].sort((a, b) => a[1] - b[1]));
//console.log("sortedMap",sortedMap);
const num1 = Number([...sortedMap.keys()][0]);
const num2 = Number([...sortedMap.keys()][1]);
const num3 = Number([...sortedMap.keys()][2]);

const result = num1 * num2 * num3;
console.log("result",result);

