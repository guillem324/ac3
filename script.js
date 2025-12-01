//activitat 1 
let i =0;
while (i!=10){i+=0.2}
//es infinit perque js arrodoneix els numeros i 0.2+0.2+... no dona exactament un numero enter.

//Tasca 2. Escriu una funció checkSpam(str) que retorni true si str conté ‘viagra’ o ‘XXX’, i false en cas contrari.
function checkSpam(str){
    let lowerStr = str.toLowerCase();
    return lowerStr.includes("viagra") || lowerStr.includes("xxx");
}   
checkSpam("buy ViAgRA now");
checkSpam("free xxxxx");
checkSpam("innocent rabbit")
//Tasca 3. Escriu una funció formatDate(date) que formategi date de la següent manera:
function formatDate(date){
    let diff = new Date() - date; 
    if (diff < 1000) { 
        return 'just now';
    } else if (diff < 60 * 1000) { 
        let seconds = Math.floor(diff / 1000);
        return `${seconds} sec. ago`;
    } else if (diff < 60 * 60 * 1000) { 
        let minutes = Math.floor(diff / (60 * 1000));
        return `${minutes} min. ago`;
    } else { 
        let day = date.getDate().toString().padStart(2, '0');
        let month = (date.getMonth() + 1).toString().padStart(2, '0'); 
        let year = date.getFullYear() % 100;    
    }    let hours = date.getHours().toString().padStart(2, '0');
        let minutes = date.getMinutes().toString().padStart(2, '0');
        return `${day}.${month}.${year} ${hours}:${minutes}`;
} 

//tasca 4 
function measureLoopTime() {
    let start = Date.now();

    for (let i = 0; i < 1e7; i++) {
        
    }

    let end = Date.now();
    return end - start; 
}

function benchmark(n) {
    let sum = 0;

    for (let i = 0; i < n; i++) {
        sum += measureLoopTime();
    }

    return sum / n;
}

//tasca 5

