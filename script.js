    const gvalue=document.getElementById("gvalue");
    const ftoc=document.getElementById("ftoc");
    const ctof=document.getElementById("ctof");
    
    const result=document.getElementById("result");
let temp;
   function convert(){
        if(ftoc.checked){
           temp=Number(gvalue.value);
           temp=temp*5/9-32;
           result.textContent=temp.toFixed(1)+"°C";
        }
        else if(ctof.checked){
            temp=Number(gvalue.value);
           temp=temp* 9/5 + 32;
           result.textContent=temp.toFixed(1)+"°F";
        }
        else{
            result.textContent=`select a unit`;
        }
    }