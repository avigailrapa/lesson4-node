import colors from "colors";
import {readFileSync}  from "fs";

const arrColor=["green","red","blue","yellow","gray"]

const data=readFileSync("./file2.txt","utf8");
const products=data.split("\n");

for(let i=0;i<products.length;i++){
    console.log(colors[arrColor[i]](products[i]));
}

colors.setTheme({
    greenUnderline: ['green','underline']
})

console.log('hello'.greenUnderline);
