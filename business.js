const businessNews = [

{
title:"Global Markets Close at Record Highs",
description:"Investors remain optimistic as major stock markets continue their upward trend.",
image:"https://images.unsplash.com/photo-1611974789855-9c2a0a7236f?w=800"
},

{
title:"Central Bank Holds Interest Rates",
description:"Officials maintain current rates while monitoring inflation and economic growth.",
image:"https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800"
},

{
title:"Tech Companies Report Strong Earnings",
description:"Leading technology firms exceed expectations during quarterly earnings season.",
image:"https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800"
},

{
title:"Startups Secure Billion-Dollar Investments",
description:"Venture capital funding continues to fuel innovation across multiple industries.",
image:"https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800"
},

{
title:"Oil Prices Rise on Global Demand",
description:"Energy markets respond to increased industrial production and consumer demand.",
image:"https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800"
},

{
title:"Retail Sales Reach New High",
description:"Consumer spending boosts retail performance during the latest quarter.",
image:"https://images.unsplash.com/photo-1481437156560-3205f6a55735?w=800"
},

{
title:"Cryptocurrency Market Shows Recovery",
description:"Digital assets gain momentum as investor confidence gradually returns.",
image:"https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800"
},

{
title:"Global Trade Summit Opens Today",
description:"Business leaders gather to discuss international trade, investment and economic cooperation.",
image:"https://images.unsplash.com/photo-1552664730-d307ca884978?w=800"
}

];

const grid=document.getElementById("newsGrid");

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

loadNews(businessNews);

document.getElementById("search").addEventListener("keyup",(e)=>{

const keyword=e.target.value.toLowerCase();

const filtered=businessNews.filter(item=>

item.title.toLowerCase().includes(keyword) ||

item.description.toLowerCase().includes(keyword)

);

loadNews(filtered);

});