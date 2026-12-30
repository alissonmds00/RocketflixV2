/*                    API CONTENT                  */
const ApiKey = 'c971480b4edf2658535b9f7e359cb43e';
const BaseUrl = 'https://api.themoviedb.org/3/movie/';
const ImgUrl = 'https://image.tmdb.org/t/p/w500';
const Language = 'language=pt-BR';
/* ----------------------------------------------- */

/*                  Doom  items                     */
const buttom = document.getElementById('shuffle')
const content = document.getElementById('main')
const name = document.getElementById('nome').innerHTML
const desc = document.getElementById('desc').innerHTML
const synopsis = document.getElementById('sinopse').innerHTML
const thumb = document.getElementById('thumb').innerHTML
/* ------------------------------------------------- */


function showResult() {
    content.classList.remove('vazio')
    document.getElementById('sinopse').scrollTop = 0
}

function shuffle() {
    let random = Math.floor(Math.random() * 9999)
    let urlDesc = `${BaseUrl}${random}?api_key=${ApiKey}&${Language}`
    function getData() {
        axios.get(urlDesc)
            .then(response => {
                let Data = response.data
                let urlImg = Data.poster_path ? `${ImgUrl}${Data.poster_path}` : './assets/notfound.jpg'
                document.getElementById('nome').textContent = Data.title
                document.getElementById('desc').textContent = Data.overview || 'Sinopse não disponível.'
                document.getElementById('thumb').setAttribute('src', urlImg)
                document.getElementById('thumb').setAttribute('alt', `Pôster de ${Data.title}`)
                showResult()
                console.log(Data)
                console.log(ImgUrl)
            })
            .catch(error => {
                document.getElementById('nome').innerHTML = 'Ops, filme não encontrado. Tente novamente!'
                document.getElementById('desc').innerHTML = ''
                document.getElementById('thumb').setAttribute('src', './assets/notfound.jpg')
                document.getElementById('thumb').setAttribute('alt', '')
                showResult()
            })
    }
    getData()
}

buttom.addEventListener('click', shuffle)   