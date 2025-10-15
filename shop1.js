

            let mainimg= document.getElementById("mainimg")
            let subimg= document.getElementsByClassName("sub-images")


            subimg[0].onclick = function(){
                mainimg.src=subimg[0].src;
            }

            subimg[1].onclick = function(){
                mainimg.src=subimg[1].src;
            }

            subimg[2].onclick = function(){
                mainimg.src=subimg[2].src;
            }

            subimg[3].onclick = function(){
                mainimg.src=subimg[3].src;
            }


// addcart

            let btn=document.querySelector("#add")
             
            let c=document.querySelector("#lg-bag i")
            btn.addEventListener("click",function (){
              
              c.classList.add('kiru');


              setTimeout(()=>{
                  c.classList.remove('kiru');

              },300);
           
             });


             

             


// size
              let s=document.querySelector("#s")
              let m=document.querySelector("#m")
              let l=document.querySelector("#l")
              let xl=document.querySelector("#xl")
              let xxl=document.querySelector("#xxl")
             
             
             
              s.addEventListener("click",function(){
                s.style.cssText = "background-color: #0e1d49; color:white;"
                m.style.cssText = "background-color: white;"
                l.style.cssText = "background-color: white;"
                xl.style.cssText = "background-color: white;"
                xxl.style.cssText = "background-color: white;"  
              })




              m.addEventListener("click",function(){
                m.style.cssText = "background-color: #0e1d49; color:white;"
                // s.style.cssText = "color: white;"
                s.style.cssText = "background-color: white;"
                l.style.cssText = "background-color: white;"
                xl.style.cssText = "background-color: white;"
                xxl.style.cssText = "background-color: white;"  
              })




               l.addEventListener("click",function(){
                l.style.cssText = "background-color: #0e1d49; color:white;"
                // s.style.cssText = "color: white;"
                s.style.cssText = "background-color: white;"
                m.style.cssText = "background-color: white;"
                xl.style.cssText = "background-color: white;"
                xxl.style.cssText = "background-color: white;"  
              })






               xl.addEventListener("click",function(){
                xl.style.cssText = "background-color: #0e1d49; color:white;"
                // s.style.cssText = "color: white;"
                s.style.cssText = "background-color: white;"
                l.style.cssText = "background-color: white;"
                m.style.cssText = "background-color: white;"
                xxl.style.cssText = "background-color: white;"  
              })





                xxl.addEventListener("click",function(){
                xxl.style.cssText = "background-color: #0e1d49; color:white;"
                // s.style.cssText = "color: white;"
                s.style.cssText = "background-color: white;"
                l.style.cssText = "background-color: white;"
                xl.style.cssText = "background-color: white;"
                m.style.cssText = "background-color: white;"  
              })




               let bt=document.querySelector("#add")
               let a=document.querySelector("#Remove1")


               bt.addEventListener("click",function(){
                a.style.cssText = "background-color: #0e1d49;"
                // a.setAttribute("color","white")
               
              })




              // newitem



              let b=document.querySelector("#add")
             

              b.addEventListener("click", function(){
                 let k=document.querySelector("#kiran1")
                 k.style.cssText = "display : block"


              });








     