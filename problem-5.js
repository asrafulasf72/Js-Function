function  resultReport( marks ) {
  if(!Array.isArray(marks)){
    return 'Invalid';
  }
  if(marks.length === 0){
    return {finalScore: 0, pass: 0, fail: 0};
  }
  let sum=0;
  for(let mark of marks){
    sum=sum+mark;
  }
  let avg=Math.round(sum/marks.length);
  let passCount=0;
  let failCount=0;
  for(let mark of marks){
    if(mark>=40){
        passCount++;
    }else{
        failCount++;
    }
  }
  return {finalScore:avg, pass:passCount, fail:failCount};
    
}

 let mar=[];
   let result=resultReport(mar);
   console.log(result);