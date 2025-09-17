function totalFine( fare ) {
    if(fare<0 || typeof fare !=='number' || fare===0){
        return 'Invalid';
    }
        let totalfine=fare*(20/100)+30;
        let fine=fare+totalfine;
        return fine;
}


let money=200;
let result=totalFine(money);
console.log(result);