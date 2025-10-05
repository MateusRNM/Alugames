const itensButtons = document.getElementsByClassName('dashboard__item__button');
const itensImages = document.getElementsByClassName('dashboard__item__img');

function alterarStatus(indice){
    const button = itensButtons[indice-1];
    const image = itensImages[indice-1];
    button.innerHTML = button.innerHTML == 'Devolver' ? 'Alugar' : 'Devolver';
    if(button.classList.contains('dashboard__item__button--return')){
        button.classList.remove('dashboard__item__button--return');
    } else {
        button.classList.add('dashboard__item__button--return');
    }

    if(image.classList.contains('dashboard__item__img--rented')){
        image.classList.remove('dashboard__item__img--rented');
    } else {
        image.classList.add('dashboard__item__img--rented');
    }
}