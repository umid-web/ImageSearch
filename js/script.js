"use strict";

let API_KEY = "n2hTe0j0VmwUgb8zKd6MFWobmUoZH6ei8nFNStcuhjGTECdBbXbMf5ze";

let display_images = document.querySelector(".display_images");

let input = document.querySelector(".input");
let alert = document.querySelector(".alert");
let btn = document.querySelector(".search_btn");

let searchTexr = "";

let GetApi=async ()=>{
    let request = await fetch('https://api.pexels.com/v1/curated', {
        headers:{
            Authorization:API_KEY
        }
    })
    let data= await request.json()
    defaultImage(data.photos)
    // console.log(data.photos);
    
}
GetApi()

async function defaultImage(info) {
info.forEach((card)=> {
let box=document.createElement('div')
box.classList.add('image')
box.innerHTML=`
        <div class="image">
            <img src=${card.src.large} alt="">
            <h3><span >Auther:  </span>${card.photographer} </h3>
        </div>`
        display_images.append(box)
});    
}

btn.addEventListener('click', ()=>{
    searchImages(input.value)
})

async function searchImages(quary){
    let request= await fetch (`https://api.pexels.com/v1/search?query=${quary}`, {
        method: 'GET',
        headers:{
Authorization:API_KEY,
        }
    })
    let data= await request.json()
    display_images.innerHTML=''
    defaultImage(data.photos)
}




























// let GetApi= async ()=> {
//     let request = await fetch(`https://api.pexels.com/v1/curated`, {
//         headers:{
//              Authorization:API_KEY
//         }
//     });
//     let data= await request.json()
//     defaultImage(data.photos)
// }
// GetApi()

// async function defaultImage (info){
// info.forEach((card) => {
// let box=document.createElement('div')
// box.classList.add('image')
// box.innerHTML=`
//   <div class="image">
//             <img src=${card.src.large} alt="">
//             <h3><span >Auther: </span>${card.photographer} </h3>
//         </div>
// `
// display_images.append(box)
// });
// }

// input.addEventListener('input', ()=>{
//     searchTexr=input.value
// })

// btn.addEventListener('click', ()=>{
//     searchImage(searchTexr)
// })

// async function searchImage(quary){
//     let request=await fetch(`https://api.pexels.com/v1/search?query=${quary}` ,{
//        method:'GET',
//         headers:{
//             Authorization:API_KEY
//         }
//     })
//     let data= await request.json()
//     display_images.innerHTML=''
//     defaultImage(data.photos)
// }

























// const GetApi = async () => {
//     let request = await fetch(`https://api.pexels.com/v1/curated`);

//     let data = await request.json()
//     defaultImage(data.photos)
//     // return data.photos
//     // console.log(data.photos);
// };
// GetApi();
// async function defaultImage(info) {

//     info.forEach((card) => {
        
//         let box = document.createElement('div')
//         box.classList.add('image')
//         box.innerHTML = `      <div class="image">
//             <img src=${card.src.large} alt="">
//             <h3><span >Auther</span> ${card.photographer}</h3>
//         </div>`
//         display_images.append(box)
//     });
    
// }
// defaultImage()


// input.addEventListener('input', () =>{
//   searchTexr=input.value  
// })

// btn.addEventListener('click', ()=>{
//     searchImage(searchTexr)
    
// })

// async function searchImage(quary) {
//     let request= await fetch(`https://api.pexels.com/v1/search?query=${quary}`, {
//         method:'GET',
//         headers:{
//            authorization: API_KEY,
//         }
//     })
//     let data=await request.json()
//     display_images.innerHTML=''
//    defaultImage(data.photos)

    
// }