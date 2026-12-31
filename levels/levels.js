// يجمع ملفات المراحل المستقلة في سجل واحد للتشغيل
window.PRINCESS_LEVEL_COUNT=30;
window.PUZZLES=Array.from({length:window.PRINCESS_LEVEL_COUNT},(_,i)=>{
 const level=i+1,questions=window.PRINCESS_LEVELS?.[level]||[];
 return {level,questions:questions.map((q,index)=>({...q,category:"adventure",categoryName:"مغامرة",level,questionNumber:index+1}))};
});
window.PUZZLES=window.PUZZLES.flatMap(x=>x.questions);
