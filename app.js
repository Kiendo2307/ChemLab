let id=0,L=labs[0],done=false,view=0,answers=[],graded=false
const $=s=>document.querySelector(s), modal=$('dialog'),ico=name=>'<i data-lucide="'+name+'"></i>',icons=()=>lucide.createIcons()
const instruments=['Ống nhỏ giọt','Kẹp gắp','Thìa lấy chất rắn','Phễu lọc','Bộ mô hình phân tử']
const tool=()=>L.activity?.tool||instruments[Math.max(0,id-1)]
const action=()=>L.activity?.action||(id===2?'Nhúng đinh vào cốc':id===3?'Thêm bột vào cốc':'Nhỏ dung dịch '+L[4])
function reset(){
done=false;answers=[];graded=false
heading.innerHTML=`<div class="row"><button class="back" aria-label="Trang chủ" onclick="returnHome()">${ico('arrow-left')}</button><div><small>Lớp ${L[0]}</small> <span class="subject">${L[1]}</span><h1>${L[2]}</h1></div><button class="outline" onclick="library()">${ico('layout-grid')}Đổi thí nghiệm</button></div>`
draw()
equation.innerHTML=`<h3>${ico('arrow-right-left')}${L.activity&&!L.activity.equation?'Kiến thức trọng tâm':'Phương trình hóa học'}</h3><div class="formula">${L[7].replace('→','<em>→</em>')}</div>`
tab(0)
}
function tab(n){
view=n
tabs.innerHTML=['Thao tác','Kiến thức','Luyện tập'].map((x,i)=>`<button onclick="tab(${i})" class="${i===n?'active':''}">${ico(['mouse-pointer-click','book-open','graduation-cap'][i])}${x}</button>`).join('')
if(n===1)panel.innerHTML=`<h3>Mục tiêu</h3>${L[8]}<h3>Chuẩn bị</h3>${L.activity?[L.activity.model?'Bộ mô hình phân tử':'Cốc thủy tinh, '+tool(),L[3],L[4]].join(' · '):`Cốc thủy tinh, ${tool().toLowerCase()}. ${L[5]} (${L[3]}) và ${L[6]} (${L[4]}).`}<h3>Điều kiện</h3>${L.activity?.condition||('Nhiệt độ phòng, cốc hở. '+['Hai dung dịch loãng, tỉ lệ mol 1 : 2.','Hai dung dịch loãng, cùng số mol.','Đinh iron sạch, dư. Thời gian được rút ngắn.','Giấm dư, thêm một lượng nhỏ bột.'][id])}<h3>Hiện tượng</h3>${L[9]}<h3>Giải thích</h3>${L[10]}<p class="warn">${L.activity?.model?'': 'Đeo kính, găng tay. '}${L[11]}</p><a target="_blank" href="${L[12]}">Tài liệu đối chiếu ↗</a> ${id===0?'<a target="_blank" href="https://www.ccri.edu/chemistry/courses/chem_1030/Cu_Transformations.pdf#page=2">Màu kết tủa ↗</a>':''} ${id===3?'<a target="_blank" href="https://www.acs.org/content/dam/acsorg/education/resources/highschool/chemmatters/articlesbytopic/solutions/chemmatters-april2009-steam.pdf#page=4">Phương trình ↗</a>':''}<p>Giáo viên cần duyệt mức lớp, bài tập và minh họa trước khi dạy. ${id===0?'Cần đối chiếu thêm nguồn gốc tài liệu về Cu(OH)₂.':''}</p>`
if(n===2)quiz()
if(n===0){
const options=(a,v)=>[v,...new Set(a.filter(x=>x!==v))].map(x=>'<option>'+x+'</option>').join('')
panel.innerHTML=done?`<small>Đã hoàn thành</small><h2>Quan sát hiện tượng</h2>${L[9]}<p class="note">${L[10]}</p><button class="primary" onclick="tab(2)">Luyện tập ${ico('arrow-right')}</button><button class="wide" onclick="reset()">${ico('rotate-ccw')}Thực hiện lại</button>`:`
<h2>Tiến hành thí nghiệm</h2>
<div class="note">${ico('info')}<div>${L.activity?'Mẫu ban đầu':'Cốc đã có dung dịch'} <b>${L[3]}</b>. ${action()} ${id===2?'và chờ phản ứng':'rồi quan sát hiện tượng'}.</div></div>
<label>${L.activity?'Vật liệu và hóa chất':'Hóa chất'}</label><div class="choice">${ico('flask-round')}<div><select aria-label="Hóa chất" id="chemical" onchange="description.textContent=labs.find(l=>l[4]===this.value)[6];hint.textContent=''">${options(labs.filter(l=>!!l.activity?.model===!!L.activity?.model).map(l=>l[4]),L[4])}</select><div id="description">${L[6]}</div></div></div>
<label>Dụng cụ</label><div class="choice">${ico('pipette')}<select aria-label="Dụng cụ" id="instrument" onchange="hint.textContent=''">${options(instruments,tool())}</select></div><div role="alert" id="hint"></div>
<button class="primary" onclick="react()">${ico('play')}${action()}</button>
<div class="safety">${ico('shield-check')}<div><b>${L.activity?.model?'Lưu ý mô hình':'Lưu ý an toàn'}</b><br>${L.activity?.model?'': 'Đeo kính, găng tay. '}${L[11]}</div></div>`
}
icons()
}
function react(){
if(chemical.value!==L[4]||instrument.value!==tool()){hint.textContent='Để thực hiện đúng quy trình, hãy chọn '+L[4]+' và '+tool().toLowerCase()+'.';return}
done=true;draw();tab(0)
}
function quiz(){
let qs=[[L[13],L[14],L[15],L[9]+' '+L[10]],[L[16],['Đúng','Sai'],L[17]?0:1,L[10]],L.activity?.apply||['Cần tối thiểu bao nhiêu mol '+L[18]+' để tạo 0,10 mol '+L[20]+' nếu hiệu suất là 100%?',['0,05','0,10','0,20'],L[19],'Tỉ lệ mol '+L[18]+' với '+L[20]+' là '+L[19]+' : 1. Lấy 0,10 × '+L[19]+' = '+(L[19]===1?'0,10':'0,20')+' mol.']]
panel.innerHTML=`<form>${graded?'<h2>Điểm số • '+qs.filter((q,i)=>q[2]===answers[i]).length+'/3</h2>':''}${qs.map(([q,a,k,e],i)=>`<h3>${i+1}. ${q}</h3>${a.map((v,j)=>`<label class="answer"><input type="radio" required name="q${i}" value="${j}" ${answers[i]===j?'checked':''} ${graded?'disabled':''} onchange="answers[${i}]=${j}"> ${v}</label>`).join('')}${graded?`<p class="note">${answers[i]===k?'Chính xác':'Chưa đúng'}. Đáp án là ${a[k]}. ${e}</p>`:''}`).join('')}<button class="primary">${graded?'Làm lại bài':'Chấm điểm'}</button></form>`
$('#panel form').onsubmit=e=>{e.preventDefault();if(graded)answers=[];graded=!graded;quiz();tabs.scrollIntoView({block:'nearest'})}
}
function popup(title,html){
modal.innerHTML='<div class="row"><h2>'+title+'</h2><button aria-label="Đóng" onclick="modal.close()">'+ico('x')+'</button></div>'+html
modal.showModal();icons()
}
function help(){popup('Hướng dẫn sử dụng','<p>Chọn bài trong Thư viện, đọc mục Kiến thức rồi chọn hóa chất và dụng cụ trong Thao tác. Bấm nút xanh để thực hiện. Dùng nút ↺ để đặt lại cả bài.</p><p>Mô phỏng định tính ở nhiệt độ phòng, thời gian được rút ngắn. 25 °C là giá trị ban đầu giả định. Màu, lượng chất và kích thước chỉ minh họa. Chỉ tổ hợp đã lập trình mới chạy.</p><p>(aq) dung dịch nước · (s) rắn · (l) lỏng · (g) khí. Không tự thực hành ngoài đời khi chưa có giáo viên hướng dẫn.</p>')}
function library(){
popup('Thư viện thí nghiệm',`<input id="query" placeholder="Tìm chủ đề, tên bài, công thức…" oninput="filterLabs()"><select id="grade" onchange="filterLabs()"><option value="">Mọi khối lớp</option>${grades.map(g=>'<option value="'+g+'">Lớp '+g+'</option>').join('')}</select><div id="list"></div>`)
filterLabs()
}
const norm=x=>x.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d')
function filterLabs(){list.innerHTML=labs.map((l,i)=>matches(l,grade.value,query.value)?`<button class="item" onclick="openLab(${i})"><small>Lớp ${l[0]}</small> ${l[1]}<h3>${l[2]}</h3>${l[8]}</button>`:'').join('')||'Không có kết quả'}
const groups=[...new Set(atoms.map(a=>a[15]))],types=['Phi kim khác','Khí hiếm','Kim loại kiềm','Kim loại kiềm thổ','Á kim','Halogen','Kim loại sau chuyển tiếp','Kim loại chuyển tiếp','Lanthanide','Actinide'],colors=['#a1ead6','#cec6fa','#ffbbb0','#ffdc9e','#b3dfad','#ffe995','#c2d8fa','#a4e2f7','#efc6ef','#ffc6dc']
function position(z){
const p=[2,10,18,36,54,86,118].findIndex(x=>z<=x)+1
const f=z>=57&&z<=71||z>=89&&z<=103
const n=z-[0,2,10,18,36,54,86][p-1]
return [p,f?n:n<=2&&z!==2?n:18+z-[2,10,18,36,54,86,118][p-1],f?p+2:p]
}
function ReferenceModal(){
popup('Bảng tuần hoàn',`<input id="search" placeholder="Tên tiếng Anh, ký hiệu hoặc số hiệu…" oninput="lookup()"><div id="detail"></div><div style="overflow:auto"><div class="grid">${atoms.map(([z,s,,, ...rest],i)=>{const [,c,r]=position(+z);return `<button class="atom" style="grid-area:${r}/${c};background:${colors[groups.indexOf(atoms[i][15])]}" onclick="elementInfo(${i})"><sup>${z}</sup>${s}</button>`}).join('')}</div></div>${types.map((t,i)=>'<small style="background:'+colors[i]+';color:#183047">'+t+'</small>').join(' ')}<p>Khối lượng theo <a href="https://pubchem.ncbi.nlm.nih.gov/ptable/" target="_blank">PubChem</a>. Với nguyên tố không có nguyên tử khối chuẩn, giá trị ứng với đồng vị tham khảo. Cần giáo viên kiểm duyệt dữ liệu dự đoán.</p>`)
elementInfo(0)
}
function elementInfo(i){
const [z,s,name,m,,cfg,en,,,,ox,state,,,,block]=atoms[i], [p,c,r]=position(+z)
detail.innerHTML=`<b>${z} · ${name} (${s})</b> · Nguyên tử khối ${m} · ${r>7?'Dãy '+block:'Nhóm '+c} · Chu kỳ ${p}<br>Cấu hình electron ${cfg.replace(/([spdf])(\d+)/g,'$1<sup>$2</sup>').replace('predicted','dự đoán')} · ${types[groups.indexOf(block)]} · ${state.replace('Expected to be a ','Dự đoán ').replace('Gas','khí').replace('Liquid','lỏng').replace('Solid','rắn')} · Số oxi hóa ${ox||'chưa rõ'} · Độ âm điện ${en||'—'}`
document.querySelectorAll('.atom').forEach((b,j)=>b.classList.toggle('selected',j===i))
}
function lookup(){
const q=norm(search.value.trim())
let hit=atoms.findIndex(a=>a.slice(0,3).some(v=>norm(v)===q))
document.querySelectorAll('.atom').forEach((b,j)=>{const ok=atoms[j].slice(0,3).some(v=>norm(v).includes(q));b.style.opacity=ok?1:.25;if(ok&&hit<0)hit=j})
if(hit>=0)elementInfo(hit);else detail.textContent='Không có kết quả'
}
document.onkeydown=e=>{if(e.key==='Escape')document.body.classList.remove('zoom')}
reset()
const loginForm=$('#signin'), userField=$('#username'), passField=$('#password'), feedback=$('#loginError')
function showPassword(visible){
  passField.type=visible?'text':'password'
  const toggle=$('#reveal')
  toggle.setAttribute('aria-label',visible?'Ẩn mật khẩu':'Hiện mật khẩu')
  toggle.innerHTML=ico(visible?'eye-off':'eye')
  icons()
}
$('#reveal').onclick=()=>showPassword(passField.type==='password')
loginForm.oninput=()=>{
  feedback.textContent=''
  loginForm.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid')
}
function invalidLogin(field,message){
  feedback.textContent=message
  field.setAttribute('aria-invalid','true')
  field.focus()
  field.select()
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    field.parentElement.animate([0,-5,5,-3,3,0].map(x=>({transform:'translateX('+x+'px)'})),300)
  }
}
loginForm.onsubmit=e=>{
  e.preventDefault()
  if(!userField.value.trim()){
    return invalidLogin(userField,'Vui lòng nhập tên tài khoản.')
  }
  if(passField.value!=='123456'){
    return invalidLogin(passField,'Mật khẩu chưa đúng. Vui lòng thử lại.')
  }
  loginForm.reset()
  showPassword(false)
  home()
  document.body.classList.remove('locked')
  window.scrollTo(0,0)
  $('nav button').focus()
}
$('#logout').onclick=()=>{
  document.body.className='locked'
  id=0
  L=labs[id]
  reset()
  userField.focus()
}
