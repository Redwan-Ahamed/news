const technologyNews = [

{
title:"AI Revolution Changes the Tech Industry",
description:"Artificial Intelligence continues transforming software, healthcare, finance and education worldwide.",
image:"https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800"
},

{
title:"Apple Announces New AI Devices",
description:"Apple introduces powerful AI-powered products with smarter performance and longer battery life.",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800"
},

{
title:"Google Releases New Gemini Update",
description:"Google enhances Gemini AI with faster responses and improved coding capabilities.",
image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
},

{
title:"Microsoft Expands Copilot Across Windows",
description:"Microsoft integrates Copilot deeply into Windows and Office applications.",
image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
},

{
title:"NVIDIA Introduces Next Generation GPUs",
description:"The latest graphics cards promise incredible AI performance and gaming improvements.",
image:"https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800"
},

{
title:"Cybersecurity Experts Warn of New Threats",
description:"Researchers report increasingly sophisticated cyber attacks targeting businesses worldwide.",
image:"https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800"
},

{
title:"Quantum Computing Reaches New Milestone",
description:"Scientists successfully demonstrate more stable quantum computing technology.",
image:"https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800"
},

{
title:"Robotics Transform Modern Manufacturing",
description:"Smart robots improve production efficiency and workplace safety.",
image:"https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=800"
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

loadNews(technologyNews);

document.getElementById("search").addEventListener("keyup",function(e){

const keyword=e.target.value.toLowerCase();

const filtered=technologyNews.filter(news=>

news.title.toLowerCase().includes(keyword) ||

news.description.toLowerCase().includes(keyword)

);

loadNews(filtered);

});