const grades=[6,7,8,9,10,11,12]
const gradeNames=['Hỗn hợp và tách chất','Phân tử và hợp chất','Base và muối','Kim loại và acid hữu cơ','Năng lượng và tốc độ','pH và chất chỉ thị','Carbohydrate và kim loại']
function home(){
 document.body.classList.remove('zoom')
 $('#workspace').hidden=true
 $('#catalog').hidden=false
 $('#catalog').innerHTML=`<div class="hero">${atomBanner()}<div class="heroText"><div class="intro">PHÒNG THÍ NGHIỆM ẢO</div><h1>Khám phá <span>Hóa học</span></h1><p>${ico('flask-conical')}${labs.length} hoạt động tương tác ${ico('graduation-cap')}${labs.length*3} câu luyện tập</p></div></div>
 <div class="catalogTools"><div class="searchBox">${ico('search')}<input id="findLab" type="search" aria-label="Tìm hoạt động" placeholder="Tìm thí nghiệm, công thức…" oninput="showCards()"></div>
 <div class="filters">${['Tất cả',...grades].map((n,i)=>`<button aria-pressed="${i===0}" onclick="chooseGrade(this,${i?n:0})">${i?'Lớp '+n:n}</button>`).join('')}</div>
 </div><div id="cards"></div><p class="teacher">Tham khảo chủ đề Kết nối tri thức với cuộc sống. Hoạt động do ChemLab biên soạn, cần giáo viên kiểm duyệt trước khi dạy.</p>`
 showCards()
 window.scrollTo(0,0)
}
function chooseGrade(btn,n){
 document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 $('#cards').dataset.grade=n||''
 showCards()
}
function matches(row,n,q){return (!n||row[0]==n)&&norm(row.slice(1,11).join(' ')).includes(norm(q.trim()))}
function showCards(){
 const box=$('#cards')
 box.innerHTML=grades.map((n,i)=>{
 const rows=labs.map((l,j)=>{
 if(n!==l[0]||!matches(l,box.dataset.grade,$('#findLab').value))return ''
 return `<button class="lesson" data-id="${j}" onclick="openLab(${j})">${preview(j)}<div class="lessonText"><h3>${l[2]}</h3><p>${l[8]}</p>${ico('arrow-up-right')}</div></button>`
 }).join('')
 return rows?`<div class="course"><h2><small>Lớp ${n}</small> ${gradeNames[i]}</h2><div class="lessons">${rows}</div></div>`:''
 }).join('')||'Không tìm thấy hoạt động phù hợp.'
 icons()
}
function openLab(i){
 id=i;L=labs[i]
 if(modal.open)modal.close()
 $('#catalog').hidden=true
 $('#workspace').hidden=false
 reset()
 window.scrollTo(0,0)
}
function returnHome(){
 if(!$('#catalog').innerHTML)return home()
 $('#workspace').hidden=true
 $('#catalog').hidden=false
 const card=document.querySelector('.lesson[data-id="'+id+'"]')
 if(card)card.focus()
 else window.scrollTo(0,0)
}
