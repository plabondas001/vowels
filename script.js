let name = 'Plabon Das';
function vownm(str){
    let namvow = [];
    let vow = 'aeiouAEIOU';
    let count = 0;
    for(let nam of str){
        if(vow.includes(nam)){
            count++;
            namvow.push(nam)
        }
    }
    return namvow;
}

console.log(vownm(name));
