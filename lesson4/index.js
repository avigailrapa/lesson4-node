import leftPad from 'left-pad'
import { appendFile } from 'fs/promises';
import { upperCase } from "upper-case";

for (let i = 0; i < 15; i++) {
    const padded=leftPad("hello world",11+i);
    if(i%2==1)
    {
     console.log(upperCase(padded))
    }
    else{
      console.log(padded);
    }     
   await appendFile("./file.txt", padded + "\n");

}



