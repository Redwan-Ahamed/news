const sportsNews = [

{
title:"Champions League Quarter Finals Confirmed",
description:"Europe's biggest football clubs prepare for thrilling knockout clashes.",
image:"https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=800"
},

{
title:"World Cup Qualifiers Continue",
description:"National teams battle for qualification with dramatic late victories.",
image:"https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=800"
},

{
title:"NBA Finals Reach Game Seven",
description:"Basketball fans await an epic championship showdown.",
image:"https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800"
},

{
title:"Olympic Athletes Begin Training",
description:"Preparations intensify ahead of the upcoming Olympic Games.",
image:"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800"
},

{
title:"Grand Slam Tennis Tournament Begins",
description:"Top-ranked players compete for another major championship title.",
image:"https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800"
},

{
title:"Formula One Season Gets Underway",
description:"Drivers unveil new cars as teams prepare for the opening Grand Prix.",
image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800"
},

{
title:"Cricket Series Ends in Dramatic Fashion",
description:"A thrilling last-over finish keeps fans on the edge of their seats.",
image:"https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800"
},

{
title:"Young Star Breaks Marathon Record",
description:"A new generation of athletes continues rewriting sporting history.",
image:"https://images.unsplash.com/photo-1483721310020-03333e577078?w=800"
}

];

const grid = document.getElementById("newsGrid");

function loadNews(news){

grid.innerHTML="";

news.forEach((item,index)=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`

<img src="${item.image}" alt="${item.title}">

<div class="content">

<h3>${item.title}</h3>

<p>${item.description}</p>

<button>Read More</button>

</div>

`;

grid.appendChild(card);

setTimeout(()=>{

card.classList.add("show");

},index*120);

});

}

loadNews(sportsNews);

document.getElementById("search").addEventListener("keyup",(e)=>{

const keyword=e.target.value.toLowerCase();

const filtered=sportsNews.filter(item=>

item.title.toLowerCase().includes(keyword) ||

item.description.toLowerCase().includes(keyword)

);

loadNews(filtered);

});