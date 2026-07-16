const news = [

{
title:"AI is Transforming the Future",
description:"Artificial Intelligence is changing industries worldwide.",
image:"https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800"
},

{
title:"Global Stock Market Updates",
description:"Markets witnessed significant growth today.",
image:"https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800"
},

{
title:"Football Championship",
description:"The finals attracted millions of viewers.",
image:"https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=800"
},

{
title:"Space Mission Success",
description:"Scientists celebrate another successful launch.",
image:"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800"
},

{
title:"New Smartphone Released",
description:"The latest flagship phone introduces AI features.",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800"
},

{
title:"Climate Change Report",
description:"Experts warn about rising temperatures globally.",
image:"https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=800"
}

];

const grid=document.getElementById("newsGrid");

function loadNews(data){

grid.innerHTML="";

data.forEach((item,index)=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`

<img src="${item.image}">

<div class="content">

<h3>${item.title}</h3>

<p>${item.description}</p>

<button>Read More</button>

</div>

`;

grid.appendChild(card);

setTimeout(()=>{

card.classList.add("show");

},index*150);

});

}

loadNews(news);

document.getElementById("search").addEventListener("keyup",(e)=>{

const value=e.target.value.toLowerCase();

const filtered=news.filter(item=>

item.title.toLowerCase().includes(value)

);

loadNews(filtered);

});