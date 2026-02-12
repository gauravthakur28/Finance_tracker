// Simple finance tracker — stores transactions in localStorage
const monthFilter = filterMonth.value
const typeFilter = filterType.value
const q = searchInput.value.trim().toLowerCase()
tbody.innerHTML = ''
const filtered = transactions.filter(t=>{
if(typeFilter!=='all' && t.type!==typeFilter) return false
if(monthFilter){
const m = t.date.slice(0,7)
if(m !== monthFilter) return false
}
if(q){
if(!(t.category.toLowerCase().includes(q) || (t.desc||'').toLowerCase().includes(q))) return false
}
return true
}).sort((a,b)=> new Date(b.date)-new Date(a.date))


for(const t of filtered){
const tr = document.createElement('tr')
tr.innerHTML = `
<td>${t.date}</td>
<td>${t.type}</td>
<td>${t.category}</td>
<td>${t.desc||''}</td>
<td>${formatCurrency(t.amount)}</td>
<td>
<button data-id="${t.id}" class="edit">Edit</button>
<button data-id="${t.id}" class="del">Del</button>
</td>
`
tbody.appendChild(tr)
}


function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,7) }


form.addEventListener('submit', e=>{
e.preventDefault()
const payload = {
id: editId || uid(),
date: dateInput.value || new Date().toISOString().slice(0,10),
type: typeInput.value,
category: categoryInput.value.trim(),
amount: Number(amountInput.value) || 0,
desc: descInput.value.trim()
}
if(!payload.category || payload.amount<=0){
alert('Enter valid category and amount')
return
}
if(editId){
transactions = transactions.map(t=> t.id===editId ? payload : t)
editId = null
submitBtn.textContent = 'Add'
} else {
transactions.push(payload)
}
save(); renderAll(); form.reset();
})


resetBtn.addEventListener('click', ()=>{ form.reset(); editId=null; submitBtn.textContent='Add' })


tbody.addEventListener('click', e=>{
const id = e.target.dataset.id
if(e.target.classList.contains('del')){
if(confirm('Delete this transaction?'))