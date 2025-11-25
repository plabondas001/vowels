let name = 'Plabon Das';
function vownm(str){
    let vow = 'aeiouAEIOU';
    let count = 0;
    for(let nam of str){
        if(vow.includes(nam)){
            count++;
        }
    }
    return count;
}

console.log(vownm(name));
