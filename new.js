let btn=document.querySelectorAll(".openmenu");
let bg=document.querySelector("#dimbg");
let a=document.querySelectorAll("a");
let a1=a[1];
let add=document.querySelectorAll(".add");
let sub=document.querySelectorAll(".minus");
let item=[0,0,0];
let counter=document.querySelectorAll(".counter p");
let total=document.querySelector("#total");
let sum=0;

btn.forEach((b)=>{
    b.addEventListener("pointerup",()=>{
        bg.style.cssText='opacity: 1; pointer-events: all;'
    });
});

bg.addEventListener("pointerup",(e)=>{
    if(e.target==bg){
        bg.style.cssText='opacity: 0; pointer-events: none;'
    }
});

add.forEach((ad,key)=>{
    ad.addEventListener("pointerup",()=>{
        item[key]+=1;
        counter[key].innerText=item[key];
        tot(item,total,sum);
    });
});

sub.forEach((su,key)=>{
    su.addEventListener("pointerup",()=>{
        if(item[key]>0){
            item[key]-=1;
            counter[key].innerText=item[key];
            tot(item,total,sum);
        }
    });
});

function tot(item,total,sum){
    for(let i in item){
    sum+=item[i];
};
total.innerText=sum;
}

