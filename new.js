let btn=document.querySelectorAll(".openmenu");
let bg=document.querySelector("#dimbg");
let add=document.querySelectorAll(".add");
let sub=document.querySelectorAll(".minus");
let price=[50,20,40];
let item=[0,0,0];
let counter=document.querySelectorAll(".counter p");
let total=document.querySelector("#total");
let sum=0;
let checkout=document.querySelector("#checkout");
let close=document.querySelector(".spanka");
let thanku=document.querySelector(".thanku");

btn.forEach((b,key)=>{
    b.addEventListener("pointerup",()=>{
         bg.style.cssText='opacity: 1; pointer-events: all;'

        if(key<=2){
            item[key]+=1;
            counter[key].innerText=item[key];
            sum+=price[key];
            total.innerText=sum;
            checkout.classList.add("glowy");
            checkout.classList.remove("off");
        };
        
    });
});

close.addEventListener("pointerup",(e)=>{
    bg.style.cssText='opacity: 0; pointer-events: none;'
    thanku.classList.remove("show");
});

bg.addEventListener("pointerup",(e)=>{
    if(e.target==bg ){
        bg.style.cssText='opacity: 0; pointer-events: none;'
    }
});

add.forEach((ad,key)=>{
    ad.addEventListener("pointerup",(e)=>{
        ad.classList.add("bada");
        setTimeout(()=>{
            ad.classList.remove("bada");
        },200);
        
        item[key]+=1;
        counter[key].innerText=item[key];
        sum+=price[key];
        total.innerText=sum;
        if(sum>0){
            e.stopPropagation();
            checkout.classList.add("glowy");
            checkout.classList.remove("off");
        }
    });
});

sub.forEach((su,key)=>{
    su.addEventListener("pointerup",()=>{
        su.classList.add("bada");
        setTimeout(()=>{
            su.classList.remove("bada");
        },200);
        if(item[key]>0){
            item[key]-=1;
            counter[key].innerText=item[key];
            sum-=price[key];
            total.innerText=sum;
            if(sum==0){
                checkout.classList.remove("glowy");
                checkout.classList.add("off");
            }
        };

    });
});

checkout.addEventListener("pointerup",(e)=>{
    if(sum>0){
        setTimeout(()=>{
            thanku.classList.add("show");
        }, 700);
        setTimeout(()=>{
            bg.style.cssText='opacity: 0; pointer-events: none;'
            thanku.classList.remove("show");
            item=[0,0,0];
            counter.forEach((c,key)=>{
                c.innerText=item[key];
            });
            sum=0;
            total.innerText=sum;
            checkout.classList.remove("glowy");
            checkout.classList.add("off");
        },5000);
    };
});

const RESERVE_URL = "reserve.html";

document.querySelector("#btn1").addEventListener("click", () => {
    window.open(RESERVE_URL, "_blank", "noopener,noreferrer");
});
