function draw(){
if(L.activity)return drawActivity(L.activity)
const blue=id===0||id===2, iron=id===2, gas=id===3
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const grad=(name,colors)=>`<linearGradient id="${name}">${colors.split(' ').map((c,i,a)=>`<stop offset="${i/(a.length-1)}" stop-color="#${c}"/>`).join('')}</linearGradient>`
const bottle=(x,y,s,c,label)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="47" ry="8" fill="#32556433"/><path id="b${x}" d="M-18 -128h36v24Q18 -100 31 -94Q41 -90 41 -76V-8C41 2 -41 2 -41 -8V-76Q-41 -90 -31 -94Q-18 -100 -18 -104Z" fill="#ffffff65" stroke="#6995a4" stroke-width="2"/><path d="M-38 -70H38V-9Q0 1 -38 -9Z" fill="${c}"/><ellipse cy="-70" rx="38" ry="5" fill="${c}"/><use href="#b${x}" style="opacity:.22"/><rect x="-41" y="-89" width="82" height="87" rx="12" fill="url(#glass)"/><rect x="-23" y="-138" width="46" height="25" rx="5" fill="url(#cap)"/><rect x="-32" y="-60" width="64" height="36" rx="4" fill="#fbfdfb"/><text y="-37" text-anchor="middle" fill="#284154" font-size="15" font-weight="bold">${label}</text></g>`
scene.innerHTML=`<svg class="lab" viewBox="0 0 800 500" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
<defs>
${grad('glass','447b9955 ffffffaa ffffff30 97bace22 ffffff22 ffffff99 4c829c77')}
${grad('cap','265e80 5693af 215075 112f4f')}
${grad('water',blue&&!done?'037acb 14b6ff 0399f3 0083e3 0064b7':iron&&done?'83be92 bbe6b4 88bd94':'b7d6e6aa e4fbffbb abcadaaa')}
<filter id="blur"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="soft"><feGaussianBlur stdDeviation="7"/></filter>
</defs>
${labBackdrop()}
<g opacity=".85"><ellipse cx="93" cy="404" rx="112" ry="10" fill="#66869755" filter="url(#soft)"/>
${repeat(5,i=>`<g transform="translate(${20+34*i} 250)"><rect width="23" height="129" rx="11" fill="url(#glass)" stroke="#8cb1bc"/><path d="M3 ${45+i%3*12}H20V117a8.5 8.5 0 0 1 -17 0Z" fill="#${['52bdce','eda132','9c83d9','30c4a7','f99175'][i]}"/><rect x="5" y="5" width="3" height="110" fill="white" opacity=".55"/><ellipse cx="11" rx="14" ry="4" fill="#edfaff" stroke="#96b9c9"/></g>`)}
<path fill="#183d5d" d="M0 292h184v14H0M0 380h191v19H0M166 299h11v90h-11"/><path stroke="#80b8ce" stroke-width="8" d="M0 292h184M0 380h191"/></g>
${bottle(623,400,.98,blue?'#149cf4':'#c0dfeb',L[3])+bottle(735,419,1.14,gas?'white':'#c6e2eb',iron?'H₂O':L[4])}
<ellipse cx="404" cy="446" rx="135" ry="18" fill="#40728955" filter="url(#soft)"/>
<path d="M281 219Q304 231 304 246V425C304 465 496 465 496 425V219Z" fill="url(#glass)" stroke="#ace6ff" stroke-width="2"/>
<ellipse cx="400" cy="220" rx="96" ry="16" fill="#ffffff40" stroke="#719db4" stroke-width="4"/><ellipse cx="400" cy="218" rx="96" ry="16" fill="none" stroke="white" stroke-width="3"/>
<path d="M309 313H491V423C491 456 309 456 309 423Z" fill="url(#water)"/><ellipse cx="400" cy="313" rx="91" ry="14" fill="${blue&&!done?'#42c3ff':'#eafcff77'}" stroke="#ffffffbb" stroke-width="2"/>
${iron?`<g transform="translate(410 ${done?280:70}) rotate(16)">${done?'<animateTransform attributeName="transform" type="translate" from="0 -182" to="0 0" dur=".7s" additive="sum"/>':''}<path d="M-15 0H15V6H5V128L0 145L-5 128V6H-15" fill="#607083"/>${done?'<path fill="#b65d32" d="M-6 37H6V128L0 145L-6 128Z"/>':''}</g>`:gas?`<g transform="translate(400 134) rotate(-25)">${done?'<animateTransform attributeName="transform" type="rotate" from="0" to="48" dur=".55s" additive="sum" fill="freeze"/>':''}<rect width="205" height="12" rx="6" fill="#758c99"/><ellipse rx="36" ry="14" fill="#899ea9"/>${done?'':'<ellipse cy="-8" rx="32" ry="12" fill="white"/>'}</g>`:`
<g transform="translate(399 166) rotate(29)"><path d="M-4 0L-12 -32V-122H12V-32L4 0Z" fill="url(#glass)" stroke="#bce4f7" stroke-width="2"/><path d="M-2 -3L-9 -34V-82H9V-34L2 -3Z" fill="#8ecde6aa"/><rect x="-17" y="-181" width="34" height="70" rx="17" fill="url(#cap)"/><rect x="-21" y="-123" width="42" height="16" rx="5" fill="#5184a5"/>${repeat(6,i=>'<path stroke="#547a91" stroke-width="2" d="M3 -'+(40+i*11)+'h8"/>')}</g>
<path class="drop" d="M398 167q-14 22 0 22t0 -22" fill="#84cce9" stroke="#529fc7">${done?'<animateTransform attributeName="transform" type="translate" from="0 0" to="0 138" dur=".42s" repeatCount="3" fill="freeze"/>':''}</path>`}
${done&&!iron?(gas?'<path fill="white" d="M376 130h48l-16 20h-16Z"><animateTransform attributeName="transform" type="translate" from="0 0" to="0 180" dur=".5s" fill="freeze"/><animate attributeName="opacity" from="1" to="0" dur=".6s" fill="freeze"/></path>'+repeat(48,i=>`<circle cx="${321+i*37%159}" cy="414" class="bubble" r="${2+i%5}" fill="#ffffff66" stroke="white"><animate attributeName="cy" from="414" to="306" dur="${.7+i%8/7}s" begin="${i%9/10}s" repeatCount="5"/></circle>`):`<g class="cloud" fill="${blue?'#89deff':'white'}" filter="url(#blur)">${repeat(140,i=>`<circle cx="${323+i*37%155}" cy="${343+i*53%85+i%7}" r="${7+i%10}" opacity=".66"/>`)}</g>`):''}
<path stroke="white" opacity=".68" stroke-width="8" stroke-linecap="round" d="M319 247V418M480 244V414"/><path stroke="white" stroke-width="2" d="${repeat(10,i=>'M335 '+(257+i*17)+'h'+(i%2?13:25))}"/>
<rect x="363" y="358" width="88" height="38" rx="7" fill="#ffffffed"/><text x="407" y="383" text-anchor="middle" fill="#163757" font-weight="bold" font-size="19">${done?'Hỗn hợp':L[3]}</text>
</svg><div class="tools"><b>${ico('thermometer')}${done?gas?'Nhiệt độ giảm':'Chưa đo':'25 °C'}</b><button title="Làm lại" onclick="reset()">${ico('rotate-ccw')}</button><button title="Phóng to / Thu nhỏ" onclick="document.body.classList.toggle('zoom')">${ico('maximize')}</button></div>`
}
