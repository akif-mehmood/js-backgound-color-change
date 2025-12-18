
/////////////////////      Arry color Secquence script     /////////////////////////////

const colorArr = [
  "red", "blue", "green", "yellow", "orange", "purple",
  "pink", "brown", "black", "white", "gray", "cyan",
  "magenta", "lime", "teal", "navy", "maroon", "olive",
  "violet", "gold"
];

let dfaultColor = 0;   // new varible dfaultColor

document.querySelector('span').innerText = colorArr [dfaultColor]  //dfaultColor
    
    document.body.style.backgroundColor = colorArr [dfaultColor]  //dfaultColor

function colorChange(){

    dfaultColor++    // dfaultColor 

    const randomColor = Math.floor(Math.random() * colorArr.length)

    //console.log(randomColor)

    document.querySelector('span').innerText = colorArr [dfaultColor]  //dfaultColor
    
    document.body.style.backgroundColor = colorArr [dfaultColor]   //dfaultColor
}


