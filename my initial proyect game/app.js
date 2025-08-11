

//initialConditions();

//conecting things with htlm
let maxNumber=10;
//let title=document.querySelector('h1');
//title.innerHTML='Numbers Discovery';
//let stanzado=document.querySelector('p');
//stanzado.innerHTML=`choose one number 1 to ${maxNumber} range`;

//WITH function we can eliminate ceiling 
//list of generated numbers 
let repeatedNumbers=[]
//let secretnumber =generatesecretnumber();
//generatesecretnumber();
//counter
let guesses=1;
//let secretnumber=0;
//generatesecretnumber();
//writing functions
//initialConditions();

function gameProcedure() {

  let userNumeber= parseInt(document.getElementById('userValue').value);

  //console.log(userNumeber)
  //console.log(typeof(userNumeber))
  //console.log(typeof(secretnumber))
  //console.log(userNumeber===secretnumber)

  if (userNumeber===secretnumber){
    tectInpu('p',`you did in ${guesses} ${guesses ==1 ? 'vez':'veces'} bitch`);
    document.getElementById('reiniciar').removeAttribute('disabled'); 

  }else {
    if (userNumeber<secretnumber){
      tectInpu('p','Tiny number')
    }else {
      tectInpu('p','big number')
    }
    clearbox();
    guesses++    
  }
  return;    
}


// function to clear the input number box
function clearbox(){
  let box= document.querySelector('#userValue');
  box.value='';
  return;
}
//Create a function to put html text

function tectInpu(command,text){
  let stanzahtml=document.querySelector(command);
  stanzahtml.innerHTML=text;
  return;  
}



// WRONG let variables twice 
function generatesecretnumber(){


  let secretnumber=Math.floor(Math.random()*maxNumber)+1;
  console.log(secretnumber);

  if (repeatedNumbers.length === maxNumber){

    tectInpu('p','no more guesses');
    return; 
    //reiniciate();
    //break

  }else{
    if(repeatedNumbers.includes(secretnumber)){
      return generatesecretnumber();
    }else {
      repeatedNumbers.push(secretnumber);
      return secretnumber;
      
    }
  }

  //console.log(repeatedNumbers);
  //console.log(repeatedNumberseatedNumbers .length)
  //console.log(typeof(repeatedNumbers.length))
  //console.log(typeof(maxNumber))
  console.log(repeatedNumbers.length===maxNumber)
  return;

}

/*

  if (repeatedNumbers.length ==10){
    tectInpu('p','no more guesses');
  }else{
      if (repeatedNumbers.includes(secretnumber)){
      return generatesecretnumber();

      }else{
        repeatedNumbers.push(secretnumber);
        return 
        console.log(repeatedNumbers);
      }   
  }      

*/






function initialConditions(){
  tectInpu('h1','number secret game ');
  // secretnumber =generatesecretnumber();
  secretnumber=generatesecretnumber();
  tectInpu('p',`guess one number 1 to ${maxNumber} range`);
  guesses=1;
  clearbox();
}

function reiniciate(){
  clearbox();
  initialConditions();
  document.querySelector('#reiniciar').setAttribute('disabled','true'); 

}

//call the function 
//initialConditions(); 
initialConditions();
//console.log(secretnumber)
//function numeber secret not yet 
/*function secretnumber(from,to){
  let  number2 = alert(Math.random()*parseInt(to)=+parseInt(from);
  console.log(number2)
}
secretnumber(1,10)
*/

