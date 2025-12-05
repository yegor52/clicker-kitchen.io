class Game {
    selectors = {
        newGame: '[data-js-new]',
    }

    constructor() {
        this.newGameButton = document.querySelector(this.selectors.newGame)

        this.bindEvents()
    }

    bindEvents() {
        this.newGameButton.addEventListener('click', (event) => {
            this.reloadData()
        })
    }

    reloadData() {
        localStorage.setItem('clickerRecord', '0') 
        localStorage.setItem('clickerResult', '0') 
        localStorage.setItem('skinNumberCheked', '0')
        localStorage.setItem('purchasedSkins', JSON.stringify([0]))
        localStorage.setItem('fonNumberCheked', '0')
        localStorage.setItem('purchasedFons', JSON.stringify([0]))
        localStorage.setItem('buffNumberCheked', '-1')
        localStorage.setItem('purchasedBuffs', JSON.stringify([]))
        localStorage.setItem('soundToggle', false)
        localStorage.setItem('soundEnabled', true)
        localStorage.setItem('winShown', 'false')
    }
}

new Game()