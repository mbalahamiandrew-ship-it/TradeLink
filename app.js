const demo=[{name:'Samsung A34',price:'450000'},{name:'Toyota IST',price:'12000000'}];
function render(){const el=document.getElementById('products'); if(!el)return; const data=JSON.parse(localStorage.getItem('listings')||'null')||demo;
el.innerHTML=data.map(p=>`<div class="product"><h4>${p.name}</h4><p>TSh ${p.price}</p></div>`).join('');}
function addListing(){let data=JSON.parse(localStorage.getItem('listings')||'[]');data.push({name:name.value,price:price.value});localStorage.setItem('listings',JSON.stringify(data));alert('Saved');}
render();