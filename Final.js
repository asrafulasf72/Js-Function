function totalFine( fare ) {
    if(fare<0 || typeof fare !=='number' || fare===0){
        return 'Invalid';
    }
        let totalfine=fare*(20/100)+30;
        let fine=fare+totalfine;
        return fine;
}

/*---------------------------------------------------------------- */

function  onlyCharacter( str ) {
    if(typeof str !=='string'){
        return 'Invalid';
    }
    str=str.toUpperCase();
    str=str.split(' ');
    str=str.join('');
    return str;
}

/*---------------------------------------------------------------- */

function  bestTeam( player1, player2 ) {
    if(typeof player1 !=='object' || typeof player2 !=='object'){
        return 'Invalid';
    }

    let fairPlayTeam1=player1.foul+player1.cardY+player1.cardR;
    let fairPlayTeam2=player2.foul+player2.cardY+player2.cardR;

    if(fairPlayTeam1<fairPlayTeam2){
        return player1.name;
    }
    else if(fairPlayTeam1>fairPlayTeam2){
        return player2.name;
    }else if(fairPlayTeam1===fairPlayTeam2){
        return 'Tie';
    }
          
}

/*--------------------------------------------------------------- */

function  isSame(arr1 , arr2 ) {
       if(!Array.isArray(arr1)||!Array.isArray(arr2)){
        return 'Invalid';
       }
       if(arr1.length!==arr2.length){
        return false;
       }
       for(let i=0;i<arr1.length;i++){
           if(arr1[i]!==arr2[i]){
            return false
           }
       }
       return true;
      
}

/*---------------------------------------------------------------*/

function  resultReport( marks ) {
  if(!Array.isArray(marks)){
    return 'Invalid';
  }
  if(marks.length === 0){
    return {finalScore: 0 , pass: 0, fail: 0};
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

/*--------------------------------------------------------------------- */