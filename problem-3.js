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


let teamA={ name: "Germany", foul: 10, cardY: 1, cardR: 1 };
let teamB="France";
console.log(bestTeam(teamA,teamB));
