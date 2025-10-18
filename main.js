let infoBox = document.getElementById('infoBox')
let lang1L1 = document.getElementById('lang1L1')
let lang1L2 = document.getElementById('lang1L2')
let langs = document.querySelectorAll('.langs')
let tools = document.querySelectorAll('.tools')
let levels = document.querySelectorAll('.level')
let roles = document.querySelectorAll('.role') 
let theater = document.getElementById('theater')
let clearBtn = document.getElementById('clearBtn')
let items = document.querySelectorAll(".item")
let exp = document.querySelectorAll('.exp')


/*--------------------------------------------------------------------------------------------------------------------info box display on-------------------------------------------------------------------------------------- */
let filterArray = [];
let info1;
function handelClick(event) {
    infoBox.style.display = "flex";
    let clickedItem = event.currentTarget;
    let ii = clickedItem.id;
    let itemNum = Number(ii.slice(4)-1);
    let itemName = ii.replace(/[0-9]/g, "")
    let itemNum21 = Number(ii.match(/\d/)[0])
    let itemNum22 = Number(ii.slice(5));
    let itemName2 = ii.replace(/[0-9]/g,"")
    if(itemName == "levl" || itemName == "role") {
        theater.innerHTML += `
            <div id="info">
                <span>${JSON.parse(localStorage.company)[itemNum][itemName]}</span><button id="closeBtn"><img src="images/icon-remove.svg" alt=""></button>
            </div>
        `
        console.log(JSON.parse(localStorage.company)[itemNum].name)
        console.log(JSON.parse(localStorage.company)[itemNum][itemName2])
        filterArray.push(JSON.parse(localStorage.company)[itemNum][itemName2])
    }
    else {
        theater.innerHTML += `
            <div id="info">
                <span>${JSON.parse(localStorage.company)[itemNum21][itemName2][itemNum22]}</span><button id="closeBtn"><img src="images/icon-remove.svg" alt=""></button>
            </div>
        `
        console.log(JSON.parse(localStorage.company)[itemNum21][itemName2][itemNum22])
        filterArray.push(JSON.parse(localStorage.company)[itemNum21][itemName2][itemNum22])
    }
    let info = document.querySelectorAll("#info")
    let parent = clickedItem.parentElement;
    let grandParentId = parent.parentElement.id;
    let closeBtn = document.querySelectorAll('#closeBtn')
    for(let i = 0 ; i < filterArray.length ; i++) {
        if(closeBtn[i]) {
            closeBtn[i].addEventListener("click" , function () {
                info[i].style.display = 'none'
                filterArray.splice(i , 1)
                })
        }
        else {
            info[i].style.display = 'flex'
        }
    }
}
[...langs , ...tools , ...levels , ...roles].forEach(item => {
    item.addEventListener('click' , handelClick)
    item.addEventListener('click' , filterFun)
})
/*-----------------------------------------------------------------------------------------------------------clear function------------------------------------------------------------------------------------------------ */
function clearFun () {
    theater.innerHTML = ``
    filterArray.length = 0;
    infoBox.style.display = 'none';
    items.forEach(item => {
        item.style.display = 'flex'
    })
}
clearBtn.addEventListener("click" , clearFun)

/*---------------------------------------------------------------------------------------------------------JSON data----------------------------------------------------------------------------------------- */




let companys = [
    {
        "name":"Photosanp",
        "id":"item1",
        "role":"Frontend",
        "levl":"Senior",
        "lang":["HTML" , "CSS" , "JavaScript"],
        "tool":[]
    },
    {
        "name":"Manage",
        "id":"item2",
        "role":"Fullstack",
        "levl":"Midweight",
        "lang":["Python"],
        "tool":["React"]
    },
    {
        "name":"Account",
        "id":"item3",
        "role":"Frontend",
        "levl":"Junior",
        "lang":["JavaScript"],
        "tool":["React","Sass"]
    },
    {
        "name":"MyHome",
        "id":"item4",
        "role":"Frontend",
        "levl":"Junior",
        "lang":["CSS","JavaScript"],
        "tool":[]
    },
    {
        "name":"Loop Studios",
        "id":"item5",
        "role":"Fullstack",
        "levl":"Midweight",
        "lang":["JavaScript" , "Ruby"],
        "tool":["Sass"]
    },
    {
        "name":"Facelt",
        "id":"item6",
        "role":"Backend",
        "levl":"Junior",
        "lang":["Ruby"],
        "tool":["RoR"]
    },
    {
        "name":"shortly",
        "id":"item7",
        "role":"Frontend",
        "levl":"Junior",
        "lang":["HTML" , "JavaScript"],
        "tool":["Sass"]
    },
    {
        "name":"Insure",
        "id":"item8",
        "role":"Frontend",
        "levl":"Junior",
        "lang":["JavaScript"],
        "tool":["Vue" , "Sass"]
    },
    {
        "name":"Eycam Co.",
        "id":"item9",
        "role":"Fullstack",
        "levl":"Midweight",
        "lang":["JavaScript" , "Python"],
        "tool":["Django"]
    },
    {
        "name":"The Air Filter Company",
        "id":"item10",
        "role":"Frontend",
        "levl":"Junior",
        "lang":["JavaScript"],
        "tool":["React" , "Sass"]
    }
]


/*--------------------------------------------------------------------------------------------------------------------------------------filter function------------------------------------------------------------------------------------------------------------------------------------ */


let stingCompanys = JSON.stringify(companys)
localStorage.setItem("company" , stingCompanys)
function filterFun () {
    for(let i = 0 ; i < companys.length ; i++) {
        if(filterArray.every(item => exp[i].innerText.split('\n').includes(item))) {
            console.log(true)
            items[i].style.display = 'flex'
        }
        else {
            console.log(false)
            items[i].style.display = 'none';
        }
    }
}