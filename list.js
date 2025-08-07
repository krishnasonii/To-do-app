let inp=document.querySelector("input");  
let btn=document.querySelector("button");
let ul=document.querySelector("ul");


btn.addEventListener("click",function(){
    if(inp.value==""){
        alert("all fields are required");
        return false;
    }
    let item=document.createElement("li");  
   item.innerHTML=inp.value; 
    ul.append(item);
    inp.value="";
    item.classList.add("edit"); 

    let dlt=document.createElement("button");
    dlt.innerText="X";
    item.append(dlt);
    dlt.addEventListener("click",function(){
        item.remove();
    })
    dlt.classList.add("dbtn");
})
