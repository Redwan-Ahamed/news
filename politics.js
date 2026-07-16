const politicsNews=[

{
title:"Election Campaign Begins Nationwide",
description:"Political parties officially launch nationwide campaigns ahead of the upcoming election.",
image:"https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800"
},

{
title:"Parliament Approves New Economic Bill",
description:"Lawmakers voted in favor of a major economic reform package.",
image:"https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800"
},

{
title:"Foreign Ministers Meet for Peace Talks",
description:"International leaders gather to discuss regional security.",
image:"https://images.unsplash.com/photo-1575320181282-9afab399332c?w=800"
},

{
title:"Government Announces New Budget",
description:"The finance minister unveiled plans for infrastructure and healthcare.",
image:"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800"
},

{
title:"Opposition Holds Massive Rally",
description:"Thousands attended the rally demanding electoral reforms.",
image:"https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800"
},

{
title:"New Diplomatic Agreement Signed",
description:"Two neighboring countries strengthen trade and security relations.",
image:"https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800"
}

];

const grid=document.getElementById("newsGrid");

function loadNews(news){

grid.innerHTML="";

news.forEach((item,index)=>{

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

},index*120);

});

}

loadNews(politicsNews);

document.getElementById("search").addEventListener("keyup",(e)=>{

const value=e.target.value.toLowerCase();

const filtered=politicsNews.filter(article=>

article.title.toLowerCase().includes(value)

||

article.description.toLowerCase().includes(value)

);

loadNews(filtered);

});