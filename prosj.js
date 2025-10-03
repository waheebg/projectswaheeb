let title =document.getElementById("title");
let price =document.getElementById("price");
let taxes=document.getElementById("taxes");
let ads=document.getElementById("ads");
let disc=document.getElementById("disc");
let total=document.getElementById("total");
let count=document.getElementById("count");
let category=document.getElementById("category");
let submit =document.getElementById("submit");
//console.log(title,price,taxes,ads,disc,total,count,category,submit);
let del=document.getElementById('del');



let dataPro;
let mood='create';
let tmp;
if(localStorage.productD != null){
dataPro =JSON.parse(localStorage.productD);
//del.style.display='none';
}else{
dataPro=[];
}
// get total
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
//cearte  product 
submit.addEventListener("click",function(){
    let newProduct={
        title:title.value.toLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        disc:disc.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value.toLowerCase()
    }
    //seve insert and update
    if(mood ==='create'){
//count
if(newProduct.count > 1){
  for(let i = 0; i < newProduct.count;i++){
    dataPro.push(newProduct); 
  }
 }else{
  dataPro.push(newProduct);//add data to array 
 }
    }else{
      //console.log(dataPro[tmp]);
      dataPro[tmp]=newProduct;
      submit.innerHTML='اضافة ';
      count.style.display='block';
    }

   
   // save localstorage
  localStorage.setItem("productD" , JSON.stringify(dataPro));
  clearinput();
  read();
});

//clear inputs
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
// read
function read(){
    let table='';
    //let tbody=document.getElementById("tbody");
    getTotal()
   for(let i =0 ; i < dataPro.length ;i++){
   table+=`
   <tr>
   <td>${i+1}</td>
   <td>${dataPro[i].title}</td>
   <td>${dataPro[i].price}</td>
   <td>${dataPro[i].taxes}</td>
   <td>${dataPro[i].ads}</td>
   <td>${dataPro[i].disc}</td>
   <td>${dataPro[i].total}</td>
   <td>${dataPro[i].category}</td>
   <td><button id='update'onclick="updatePro(${i})">تعديل </button>
   </td>
   <td><button id='delete' onclick="delProdate(${i})">حذف </button></td>
   </tr>
  
   `;
  //console.log(table);
}
document.getElementById("tbody").innerHTML=table;
let butdeleteAll=document.getElementById('delall');
if(dataPro.length > 0){
butdeleteAll.innerHTML=`<button id="del" onclick="deletall()">delete (${dataPro.length})</button>`;
}else{
  butdeleteAll.innerHTML="";
}
}
read();
//delete
function delProdate(id){
  dataPro.splice(id,1);
  localStorage.productD=JSON.stringify(dataPro);
 // console.log(dataPro[id]);
read();
}
//update 
function updatePro(id){
  title.value=dataPro[id].title;
  price.value=dataPro[id].price;
  taxes.value=dataPro[id].taxes;
  ads.value=dataPro[id].ads;
  disc.value=dataPro[id].disc;
  getTotal()
  count.style.display='none';
  category.value=dataPro[id].category;
  submit.innerHTML=`(${id}) تعديل`;
  mood='update';
  tmp=id;
  scroll({
top:0,
behavior:'smooth',
  })
}
//search title and category
let searchmood='title';
function getsearchmood(butid){
let search=document.getElementById("search");
if(butid == "searchTitle"){
searchmood='title';
}else{
  searchmood='category';
}
search.placeholder='search by' + searchmood;
search.focus();
search.value='';
read();
//console.log(searchmood);
}
 function searchDate(value){
  let table='';
 for(let i = 0; i< dataPro.length ;i++){
if(searchmood == 'title'){
 if(dataPro[i].title.includes(value.toLowerCase())){
  table+=`
  <tr>
  <td>${i+1}</td>
  <td>${dataPro[i].title}</td>
  <td>${dataPro[i].price}</td>
  <td>${dataPro[i].taxes}</td>
  <td>${dataPro[i].ads}</td>
  <td>${dataPro[i].disc}</td>
  <td>${dataPro[i].total}</td>
  <td>${dataPro[i].category}</td>
  <td><button id='update'onclick="updatePro(${i})">تعديل </button>
  </td>
  <td><button id='delete' onclick="delProdate(${i})">حذف </button></td>
  </tr>
 
  `;
 }
}else{
if(dataPro[i].category.includes(value.toLowerCase())){
  table+=`
  <tr>
  <td>${i+1}</td>
  <td>${dataPro[i].title}</td>
  <td>${dataPro[i].price}</td>
  <td>${dataPro[i].taxes}</td>
  <td>${dataPro[i].ads}</td>
  <td>${dataPro[i].disc}</td>
  <td>${dataPro[i].total}</td>
  <td>${dataPro[i].category}</td>
  <td><button id='update'onclick="updatePro(${i})">تعديل </button>
  </td>
  <td><button id='delete' onclick="delProdate(${i})">حذف </button></td>
  </tr>
 
  `;
}
}
document.getElementById('tbody').innerHTML=table;
 }
 }
// delete All
function deletall(){
  localStorage.clear();
  read();
  //localStorage.setItem('prodects',JSON.stringify())
}
 //clean data  جعل الحقول لا تكون فاضية 