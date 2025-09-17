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

let arr1={data: [2 , 5 , 6] }  ;
let arr2=[2 , 5 , 6];
console.log(isSame(arr1,arr2));

