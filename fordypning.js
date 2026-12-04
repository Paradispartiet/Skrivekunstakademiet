"use strict";
function deepRecord(id){let r=state.deep[id];if(!r||typeof r!=="object"||Array.isArray(r))r=state.deep[id]={draft:"",revision:"",reflection:"",done:false};return r;}
function deepWorkReady(r){return ["draft","revision","reflection"].every(k=>typeof r?.[k]==="string"&&r[k].trim());}
function deepEarned(track,i){return track.studies.slice(0,i+1).every(id=>deepWorkReady(state.deep[id])&&state.deep[id].done===true&&passed(deepStudies[id].test));}
function deepComplete(track){return deepEarned(track,track.studies.length-1);}
function deepIndex(){
 const root=el("section");heading(root,"Fordypning","Fordypningskurs",deepTracks.length+" selvstendige fordypningsløp fra akademiets "+Object.keys(deepStudies).length+" avgrensede studier. Hver studie har praktisk arbeid og obligatorisk flervalgstest.");
 const grid=el("div",undefined,"grid");for(const t of deepTracks){const n=t.studies.filter((_,i)=>deepEarned(t,i)).length;grid.append(add(el("article",undefined,"course"),el("div",t.studies.length+" studietrinn","eyebrow"),el("h2",t.title),el("p",t.goal),el("p",n+"/"+t.studies.length+" studiemerker · "+(deepComplete(t)?"Fordypningsbevis opptjent":"Bevis gjenstår"),"meta"),link("Åpne fordypning","#fordypning/"+t.id,"button secondary")));}
 root.append(grid,el("p","Kursene bygger på avgrensede studier, ikke fullstendig verklesning. Kompetansebevis er interne selvstudiebevis.","meta"));return root;
}
function deepTrackView(id){
 const t=deepTracks.find(t=>t.id===id);if(!t)throw Error("Fordypningskurset finnes ikke.");
 const root=el("section");root.append(link("Alle fordypningskurs","#fordypning"));heading(root,"Fordypningskurs",t.title,t.goal);
 for(const [i,id] of t.studies.entries()){const s=deepStudies[id];const p=el("section",undefined,"panel study-stage");p.append(el("div","Trinn "+(i+1)+" · "+id,"eyebrow"),el("h2",s.method),el("p",deepEarned(t,i)?"Studiemerke opptjent":"Studiemerke gjenstår","meta"),link("Les og øv","#fordypningsstudie/"+id,"button secondary"));root.append(p);}
 root.append(el("p",deepComplete(t)?"Internt fordypningsbevis opptjent.":"Fullfør alle studiene og testene i rekkefølge for å opptjene fordypningsbevis."));return root;
}
async function deepText(s){
 const raw=await read(s.source),sections=raw.split(/(?=^##\s)/m),section=sections.find(x=>x.startsWith("## "+s.id+" "));
 if(!section)throw Error("Studien ble ikke funnet i kildedokumentet.");
 return section;
}
async function deepStudyView(id){
 const s=deepStudies[id],t=deepTracks.find(t=>t.studies.includes(id));if(!s||!t)throw Error("Studien finnes ikke.");
 const section=await deepText(s),title=section.split("\n")[0].replace(/^##\s+/,""),r=deepRecord(id),i=t.studies.indexOf(id),root=el("section",undefined,"reading");root.append(link(t.title,"#fordypning/"+t.id));heading(root,"Fordypning · trinn "+(i+1),title);root.append(markdown(section.split("\n").slice(1).join("\n"),s.source),el("h2","Praktisk arbeid"),el("p",s.exercise));
 for(const [k,label] of [["draft","Førsteutkast eller analyse"],["revision","Revidert arbeid"],["reflection","Begrunn endringene og metodevalget"]]){const lab=el("label",label);lab.htmlFor="deep-"+k;lab.className="practice-label";const field=el("textarea");field.id=lab.htmlFor;field.value=typeof r[k]==="string"?r[k]:"";field.addEventListener("input",()=>{r[k]=field.value;sync();save();});root.append(lab,field);}
 const check=el("input");check.type="checkbox";check.id="deep-done";const label=el("label");label.htmlFor=check.id;label.className="practice-label";label.append(check,document.createTextNode(" Jeg har utført og revidert oppgaven."));const hint=el("p","","meta"),action=link("Ta studietesten","#fordypningsprove/"+id,"button");const note=el("p","Arbeid lagres lokalt. Ikke legg inn fortrolige opplysninger.","meta");note.id="storage-note";
 function sync(){const ready=deepWorkReady(r);check.disabled=!ready;if(!ready)r.done=false;check.checked=r.done===true;const allowed=ready&&r.done&&(i===0||deepEarned(t,i-1));action.hidden=!allowed;hint.textContent=allowed?"Studietesten er tilgjengelig.":ready&&r.done?"Bestå foregående studietrinn før testen.":"Fullfør arbeidsfeltene og marker oppgaven gjennomført før testen.";}
 check.addEventListener("change",()=>{r.done=check.checked;sync();save();});sync();root.append(label,hint,note,action,link(" Originalstudien",docRoute(s.source)));return root;
}
function deepQuizView(id){
 const s=deepStudies[id],t=deepTracks.find(t=>t.studies.includes(id));if(!s||!t)throw Error("Studietesten finnes ikke.");
 const i=t.studies.indexOf(id),r=state.deep[id],test=s.test,root=el("section",undefined,"reading");root.append(link("Til studien","#fordypningsstudie/"+id));heading(root,"Fordypningsprøve",s.method,"Tre flervalgsspørsmål. Bestått krever 3/3 riktige (80 % avrundet opp).");
 if(!deepWorkReady(r)||r.done!==true||(i>0&&!deepEarned(t,i-1))){root.append(el("p","Fullfør studiearbeidet og foregående studietrinn først."));return root;}
 const qs=shuffle(test.questions),answers=new Map(),form=el("form"),feedback=el("section",undefined,"panel"),fields=[];feedback.hidden=true;
 for(const [k,q] of qs.entries()){const f=el("fieldset",undefined,"quiz-question");f.append(el("legend",(k+1)+". "+q.prompt));for(const [j,opt] of shuffle([q.correct,...q.distractors]).entries()){const input=el("input");input.type="radio";input.name=q.id;input.id="deep-q-"+k+"-"+j;input.value=opt;input.required=true;input.addEventListener("change",()=>answers.set(q.id,opt));const label=el("label");label.htmlFor=input.id;label.append(input,document.createTextNode(" "+opt));f.append(label);}form.append(f);fields.push(f);}
 const submit=el("button","Lever svar");submit.type="submit";form.append(submit);let submitted=false;
 form.addEventListener("submit",e=>{e.preventDefault();if(submitted||answers.size!==qs.length)return;submitted=true;const score=qs.filter(q=>answers.get(q.id)===q.correct).length;recordAttempt(test,score,qs,answers);save();fields.forEach(f=>f.disabled=true);submit.disabled=true;feedback.hidden=false;feedback.tabIndex=-1;feedback.append(el("h2",(score===qs.length?"Bestått":"Ikke bestått")+" – "+score+"/"+qs.length));for(const q of qs)feedback.append(add(el("div",undefined,"quiz-explanation"),el("h3",q.prompt),el("p","Ditt svar: "+answers.get(q.id)),el("p","Riktig svar: "+q.correct),el("p",q.explanation)));if(deepComplete(t))feedback.append(el("p","Fordypningsbevis opptjent."));feedback.append(button("Nytt forsøk",()=>render(),"secondary"),link(" Repeter studien","#fordypningsstudie/"+id),link(" Til fordypningskurset","#fordypning/"+t.id));feedback.focus();});
 root.append(form,feedback);return root;
}
function deepPortfolio(){const panel=el("section",undefined,"panel study-stage");panel.append(el("h2","Fordypningsbevis"));for(const t of deepTracks){const n=t.studies.filter((_,i)=>deepEarned(t,i)).length;panel.append(add(el("div",undefined,"competency-row"),add(el("div"),link(t.title,"#fordypning/"+t.id),el("p",n+"/"+t.studies.length+" studiemerker · "+(deepComplete(t)?"Bevis opptjent":"Bevis gjenstår"),"meta"))));}panel.append(link("Alle fordypningskurs","#fordypning"));return panel;}
