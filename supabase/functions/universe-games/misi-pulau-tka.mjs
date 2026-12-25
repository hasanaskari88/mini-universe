const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const LETTERS="ABCDEF";
function hash(value){let h=2166136261;for(const c of String(value)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
export function normalizeTkaMissionQuestion(payload){
 if(!payload||typeof payload!=="object"||payload.question_type!=="multiple_choice"||typeof payload.id!=="string"||!UUID.test(payload.id))return null;
 const question=typeof payload.question_text==="string"?payload.question_text.trim():"";
 if(!question||question.length>8000||!Array.isArray(payload.options)||payload.options.length<2||payload.options.length>6)return null;
 const options=[];const seen=new Set();
 for(const item of payload.options){
  if(!item||typeof item!=="object"||typeof item.key!=="string"||!LETTERS.includes(item.key)||seen.has(item.key)||typeof item.text!=="string"||!item.text.trim()||item.text.length>2000)return null;
  seen.add(item.key);options.push({key:item.key,text:item.text.trim()});
 }
 const answerKey=typeof payload.correct_option==="string"?payload.correct_option.trim().toUpperCase():"";
 if(!seen.has(answerKey))return null;
 const explanation=typeof payload.explanation==="string"?payload.explanation.trim().slice(0,3000):"";
 return {id:payload.id,question,options,answerKey,explanation};
}
export function selectTkaMissionQuestionPack(rows,runId,limit=20){
 if(typeof runId!=="string"||!runId.trim()||!Number.isInteger(limit)||limit<1||limit>20)return [];
 return (Array.isArray(rows)?rows:[]).map(normalizeTkaMissionQuestion).filter(Boolean)
  .sort((a,b)=>hash(runId+":"+a.id)-hash(runId+":"+b.id)||a.id.localeCompare(b.id))
  .slice(0,limit);
}
export function toPublicTkaMissionQuestion(question){
 return {sourceQuestionId:question.id,question:question.question,options:question.options.map(option=>option.text),answerIndex:question.options.findIndex(option=>option.key===question.answerKey),explanation:question.explanation};
}
export function checkTkaMissionAnswer(question,selectedIndex){
 if(!question||!Array.isArray(question.options)||!Number.isInteger(selectedIndex)||selectedIndex<0||selectedIndex>=question.options.length)return {ok:false,reason:"invalid-answer"};
 return {ok:true,isCorrect:question.options[selectedIndex].key===question.answerKey,explanation:question.explanation};
}
