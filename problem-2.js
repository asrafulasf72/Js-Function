function  onlyCharacter( str ) {
    if(typeof str !=='string'){
        return 'Invalid';
    }
    str=str.toUpperCase();
    str=str.split(' ');
    str=str.join('');
    return str;
}


let result=onlyCharacter(true);
console.log(result);




