// get Element
let title =document.getElementById("title");
let price =document.getElementById("price");
let taxes=document.getElementById("taxes");
let ads=document.getElementById("ads");
let disc=document.getElementById("disc");
let total=document.getElementById("total");
let count=document.getElementById("count");
let category=document.getElementById("category");
let submit =document.getElementById("submit");
let mood='create';
let tmp;
// 
    if(JSON.parse(localStorage.getItem('prodects'))||[] !=null){
    showDattolocahost();
    }else{
console.log("null");
    }
// total price  taxes and ads  - disc
function getTotal(){
    if(price.value != ''){
  let resut =Number(+price.value) + Number(taxes.value) + Number(ads.value) - Number(disc.value);
 total.innerHTML=resut;
 total.style.background='#040';
    }else{
     total.innerHTML='';
     total.style.background='#a00d02';
    }
 }
//create Date to localStrogy
 submit.addEventListener("click",function(){
let productnew={
    title:title.value,
    price:price.value,
    taxes:taxes.value,
    ads:ads.value,
    disc:disc.value,
    total:total.innerHTML,
    count:count.value,
    category:category.value,
}
let product=JSON.parse(localStorage.getItem('prodects'))||[];
if(mood == 'create'){
    if(productnew.count > 1){
        for(let i = 0 ; i < productnew.count;i++){
            product.push(productnew);
        }
    }else{
        product.push(productnew);
    }
}else{
product[tmp]=productnew;
mood='cretate';
submit.innerHTML='اضافة';
}
localStorage.setItem('prodects', JSON.stringify(product));
clearinput();
let mas=document.getElementById("mas");
mas.classList.add("masadd");
mas.innerHTML="تم الاضافة";

setTimeout(() => {
    mas.innerHTML='';
    mas.classList.remove("masadd");
}, 2000);
showDattolocahost();
 });
 //
 function update(index){
    let product =JSON.parse(localStorage.getItem('prodects'))||[];
    title.value=product[index].title;
    price.value=product[index].price;
    taxes.value=product[index].taxes;
    ads.value=product[index].ads;
    disc.value=product[index].disc;
   // total.innerHTML=product[index].total;
   getTotal()
   count.style.display='none';
    category.value=product[index].category;
    
//console.log(product);
submit.innerHTML='تعديل ';
mood='update';
tmp=index;
scroll({
    top:0,
    behavior:'smooth',
})
}
//clear input 
function clearinput(){
    title.value='';
    price.value='';
    taxes.value='';
    ads.value='';
    disc.value='';
    total.innerHTML='';
    count.value='';
    category.value='';
}
//read
function showDattolocahost(){
    let dataPro=JSON.parse(localStorage.getItem('prodects'))||[];
    let table='';
    for( let  i=0;i< dataPro.length;i++){
       table+=`
      <tr>
      <td>${i}</td>
      <td>${dataPro[i].title}</td>
      <td>${dataPro[i].price}</td>
      <td>${dataPro[i].taxes}</td>
      <td>${dataPro[i].ads}</td>
      <td>${dataPro[i].disc}</td>
      <td>${dataPro[i].total}</td>
       <td>${dataPro[i].category}</td>
      
      <td><button id='update' onclick='update(${i})'>تعديل </button>
      </td>
      <td><button id='delete' onclick='delectDate(${i})'>حذف</button></td>
      </tr>
     
      `;
    }
    document.getElementById("tbody").innerHTML=table;
   let butdeleteAll=document.getElementById('delall');
   if(dataPro.length >0 ){
    butdeleteAll.innerHTML=`<button id="del" onclick="deletall()">delete (${dataPro.length})</button>`;
   }else{
    butdeleteAll.innerHTML='';
   }
   
}
//delete
function delectDate(n){
    let product1=JSON.parse(localStorage.getItem('prodects'));
product1.splice(n,1);
localStorage.prodects=JSON.stringify(product1);
showDattolocahost();
}
//delete all
function deletall(){
    localStorage.clear();
    showDattolocahost();
    //localStorage.setItem('prodects',JSON.stringify())
}