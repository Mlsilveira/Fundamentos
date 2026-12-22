const nota = +(Math.random() * 10).toFixed(2);


switch (Math.floor(nota)) {

    case 10:
    case 9:
        console.log('A');
        break;
    case 8:
        console.log('B');
        break;
    case 7:
    case 6:
        console.log('C');
        break;
    case 5:
        console.log('D');
        break;
    case 4:
    case 3:
        console.log('F'); 
        break;
    default:
        console.log('F')

}





