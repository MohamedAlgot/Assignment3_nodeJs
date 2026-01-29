
const { log } = require("node:console");
const path = require("node:path");
const filepath =`D:\\ROUTE\\BACK-END\\Assignment\\Mohamed_Elkot-Cs45-Mon-ThurS-5pm-8pm-Assignment_2-01070725253\\index.js`;

// Q1
function logFile(pa) {
console.log({
  File: pa,
  Dir: path.dirname(pa)
});
}
// logFile(filepath);
//==========================//

//q2
function getfilename(pa){
    console.log( path.basename(pa));
}
// getfilename(filepath);
//=================================//
//q3
function buildPath(pa){
    const filObj={dir:"\\folder",name:"app",ext:".js"};
    console.log(filObj);
    const buildpa=path.join(filObj.dir,filObj.name+filObj.ext)
    console.log(buildpa);
}
// buildPath(filepath);
//=================================//
//Q4
function Extension(pa){
   const Extname=path.extname(pa);
   console.log(Extname);
}
// Extension(filepath);
//=================================//
//Q5
function Parsepath(pa) {
    return{
        name:path.parse(pa).name,
        Ext:path.parse(pa).ext,
    }
}
// console.log(Parsepath(filepath));
//=================================//

// Q6
  function isAbslutepath(pa){
    //  const filepath="D:/home/app/app.js";
    return path.isAbsolute(pa);
  } 
//   console.log(isAbslutepath(filepath));
  //=================================//

//Q7
function joinSegment(...segment){
    return path.join(...segment);
}

// console.log(joinSegment("src","components","App.js"));
//=================================//
//Q8
function relative_To_Absolute(relativePath){
    return path.resolve(relativePath);
}

// console.log(relative_To_Absolute("./pppp.js"));
//================================================//
//Q9
function joinTwopath(pa1,pa2){
   let newpath=path.join(pa1,pa2);
   console.log(newpath);
}
// joinTwopath( "/folder1", "folder2/file.txt" );
//================================================//
//Q10
const fs = require("node:fs");
function removefile(fi){
fs.unlink(fi,(err)=>{
    err?console.log(err):console.log("The file.txt is deleted. ");
    ;
})
}
// removefile("./file.txt");

//=======================================================//
//Q11

function createFolder(foldername){
  try {
    fs.mkdirSync(foldername)
    console.log("Success");
    
    
  } catch (error) {
    console.log(error);
  }
}
// createFolder("test");
//==========================================//
//Q12

const {EventEmitter}=require("node:events");
let emitter=new EventEmitter;

emitter.on("start",(data)=>{
    console.log(" Welcome event triggered!");
})
// emitter.emit("start");
//=========================================//
//Q13

emitter.on("login",(Name)=>{
  console.log(`User logged in: ${Name}`);
})
// emitter.emit("login","Ahmed");

//=========================================//
//Q14


function readFileSyncExample(filePath) {

    try {

        const data = fs.readFileSync(filePath);

        console.log(`the file content => ${data}`);

    } catch (err) {

        console.log("Error:", err.message);
    }
}
// readFileSyncExample("./notes.txt");
//=========================================//
//Q15

function write(path,text){
fs.writeFile(path,`${text}`,()=>{

})
}
// write("./async.txt","hi amir algot ali ");
//=========================================//
//Q16

function checkpath(path){
  if(fs.existsSync(path)){
    console.log(true);
  }else{
    console.log(false);
  }
}
// checkpath("./async.txt");
//=========================================//
//Q17
 
const os=require("node:os");

function getSystemInfo(){
  console.log({
   platform:os.platform(),
   Arch:os.arch()
  });
  
}
// getSystemInfo();
//=========================================//
