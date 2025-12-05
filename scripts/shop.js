class BlockChange {
    selectors = { 
        skinButton: '[data-js-button-skin]', 
        fonButton: '[data-js-button-fon]',
        buffButton: '[data-js-button-buff]',
        skinCatalog: '[data-js-catalog-skin]',
        fonCatalog: '[data-js-catalog-fon]',
        buffCatalog: '[data-js-catalog-buff]',
    }

    stateClasses = {
        isActive: 'is-active',
        isHidden: 'visually-hidden',
    }

    constructor() {
        this.skinButtonElement = document.querySelector(this.selectors.skinButton)
        this.fonButtonElement = document.querySelector(this.selectors.fonButton)
        this.buffButtonElement = document.querySelector(this.selectors.buffButton)
        this.skinCatalogElement = document.querySelector(this.selectors.skinCatalog)
        this.fonCatalogElement = document.querySelector(this.selectors.fonCatalog)
        this.buffCatalogElement = document.querySelector(this.selectors.buffCatalog)

        this.onSkinButtonClick = this.onSkinButtonClick.bind(this)
        this.onFonButtonClick = this.onFonButtonClick.bind(this)
        this.onBuffButtonClick = this.onBuffButtonClick.bind(this)

        this.bindEvents()
        this.initState() 
    }

    bindEvents() {
        this.skinButtonEvent()
        this.fonButtonEvent()
        this.buffButtonEvent()
    }

    initState() {
        this.onSkinButtonClick()
    }

    onSkinButtonClick() {
        this.setActiveButton(this.skinButtonElement)
        this.showCatalog(this.skinCatalogElement)
        this.hideCatalog(this.fonCatalogElement)
        this.hideCatalog(this.buffCatalogElement)
    }

    onFonButtonClick() {
        this.setActiveButton(this.fonButtonElement)
        this.showCatalog(this.fonCatalogElement)
        this.hideCatalog(this.skinCatalogElement)
        this.hideCatalog(this.buffCatalogElement)
    }

    onBuffButtonClick() {
        this.setActiveButton(this.buffButtonElement)
        this.showCatalog(this.buffCatalogElement)
        this.hideCatalog(this.skinCatalogElement)
        this.hideCatalog(this.fonCatalogElement)
    }

    setActiveButton(activeButton) {
        this.skinButtonElement.classList.remove(this.stateClasses.isActive)
        this.fonButtonElement.classList.remove(this.stateClasses.isActive)
        this.buffButtonElement.classList.remove(this.stateClasses.isActive)
        
        activeButton.classList.add(this.stateClasses.isActive)
    }

    showCatalog(catalogElement) {
        catalogElement.classList.remove(this.stateClasses.isHidden)
    }

    hideCatalog(catalogElement) {
        catalogElement.classList.add(this.stateClasses.isHidden)
    }

    skinButtonEvent() {
        this.skinButtonElement.addEventListener('click', this.onSkinButtonClick)
    }

    fonButtonEvent() {
        this.fonButtonElement.addEventListener('click', this.onFonButtonClick)
    }

    buffButtonEvent() {
        this.buffButtonElement.addEventListener('click', this.onBuffButtonClick)
    }
}

class Balance {
    selectors = {
        balance: '[data-js-balance]'
    }

    constructor() {
        this.balanceElement = document.querySelector(this.selectors.balance)

        this.clickBalance = localStorage.getItem('clickerResult')
        localStorage.setItem('balanceActual', this.clickBalance)

        this.updateBalance()
    }

    updateBalance() {
        this.actualBalance = localStorage.getItem('balanceActual') || '0'
        this.balanceElement.textContent = this.actualBalance
    }
}

class Skins {
    selectors = {
        skin1: '[data-js-skin1-price]',
        skin2: '[data-js-skin2-price]',
        skin3: '[data-js-skin3-price]',
        skin4: '[data-js-skin4-price]',
        skin5: '[data-js-skin5-price]',
        skin1CheckButton: '[data-js-skin1-check]',
        skin2CheckButton: '[data-js-skin2-check]',
        skin3CheckButton: '[data-js-skin3-check]',
        skin4CheckButton: '[data-js-skin4-check]',
        skin5CheckButton: '[data-js-skin5-check]',
        buySkin2: '[data-js-buy-skin2]',
        buySkin3: '[data-js-buy-skin3]',
        buySkin4: '[data-js-buy-skin4]',
        buySkin5: '[data-js-buy-skin5]',
        balance: '[data-js-balance]'
    }

    stateClasses = {
        isChecked: 'is-checked',
        visuallyHidden: 'visually-hidden'
    }

    stateSize = {
        price1: '0',
        price2: '1000',
        price3: '2500',
        price4: '4500',
        price5: '7000',
    }

    constructor() {
        this.skin1PriceElement = document.querySelector(this.selectors.skin1)
        this.skin2PriceElement = document.querySelector(this.selectors.skin2)
        this.skin3PriceElement = document.querySelector(this.selectors.skin3)
        this.skin4PriceElement = document.querySelector(this.selectors.skin4)
        this.skin5PriceElement = document.querySelector(this.selectors.skin5)

        this.skinSelector = localStorage.getItem('skinNumberCheked') || 0
        this.textFirst = 'выбрать'
        this.textSecond = 'выбрано'

        this.skin1CheckButtonElement = document.querySelector(this.selectors.skin1CheckButton)
        this.skin2CheckButtonElement = document.querySelector(this.selectors.skin2CheckButton)
        this.skin3CheckButtonElement = document.querySelector(this.selectors.skin3CheckButton)
        this.skin4CheckButtonElement = document.querySelector(this.selectors.skin4CheckButton)
        this.skin5CheckButtonElement = document.querySelector(this.selectors.skin5CheckButton)

        this.buySkin2Element = document.querySelector(this.selectors.buySkin2)
        this.buySkin3Element = document.querySelector(this.selectors.buySkin3)
        this.buySkin4Element = document.querySelector(this.selectors.buySkin4)
        this.buySkin5Element = document.querySelector(this.selectors.buySkin5)
        
        this.skinsArrow = [this.skin1CheckButtonElement, this.skin2CheckButtonElement, this.skin3CheckButtonElement, this.skin4CheckButtonElement, this.skin5CheckButtonElement]
        this.buyButtons = [null, this.buySkin2Element, this.buySkin3Element, this.buySkin4Element, this.buySkin5Element]

        this.balanceElement = document.querySelector(this.selectors.balance)

        this.dialogError = new DialogError();

        this.setPrice()
        this.bindEvents()
        this.initSelectedSkin();
        this.initPurchasedSkins() 
    }

    setPrice() {
        this.skin1PriceElement.textContent = this.stateSize.price1
        this.skin2PriceElement.textContent = this.stateSize.price2
        this.skin3PriceElement.textContent = this.stateSize.price3
        this.skin4PriceElement.textContent = this.stateSize.price4
        this.skin5PriceElement.textContent = this.stateSize.price5
    }

    initSelectedSkin() {
        this.skinSelector = parseInt(localStorage.getItem('skinNumberCheked')) || 0;
        
        this.skinsArrow.forEach(button => {
            if (button) {
                button.classList.remove(this.stateClasses.isChecked);
                button.textContent = this.textFirst;
            }
        });
        
        if (this.skinsArrow[this.skinSelector]) {
            this.skinsArrow[this.skinSelector].classList.add(this.stateClasses.isChecked);
            this.skinsArrow[this.skinSelector].textContent = this.textSecond;
        }
    }

    initPurchasedSkins() {
        const purchasedSkins = JSON.parse(localStorage.getItem('purchasedSkins')) || [0];
        
        for (let i = 1; i <= 4; i++) {
            if (purchasedSkins.includes(i)) {
                this.hideBuyButton(i);
            } else {
                this.hideCheckButton(i);
            }
        }
    }

    bindEvents() {
        this.skin1CheckButtonElement.addEventListener('click', () => this.setSkin(0));
        this.skin2CheckButtonElement.addEventListener('click', () => this.setSkin(1));
        this.skin3CheckButtonElement.addEventListener('click', () => this.setSkin(2));
        this.skin4CheckButtonElement.addEventListener('click', () => this.setSkin(3));
        this.skin5CheckButtonElement.addEventListener('click', () => this.setSkin(4));

        this.buySkin2Element.addEventListener('click', () => this.buySkin(1));
        this.buySkin3Element.addEventListener('click', () => this.buySkin(2));
        this.buySkin4Element.addEventListener('click', () => this.buySkin(3));
        this.buySkin5Element.addEventListener('click', () => this.buySkin(4));
    }

    setSkin = (skinIndex) => {
        this.skinsArrow.forEach(button => {
            if (button) {
                button.classList.remove(this.stateClasses.isChecked);
                button.textContent = this.textFirst;
            }
        });
        
        if (this.skinsArrow[skinIndex]) {
            this.skinsArrow[skinIndex].classList.add(this.stateClasses.isChecked);
            this.skinsArrow[skinIndex].textContent = this.textSecond;
            
            localStorage.setItem('skinNumberCheked', skinIndex);
            this.skinSelector = skinIndex;
        }
    }

    buySkin = (skinIndex) => {
        const price = parseInt(this.stateSize[`price${skinIndex + 1}`]);
        const currentBalance = parseInt(localStorage.getItem('balanceActual')) || 0;
        const currentClicks = parseInt(localStorage.getItem('clickerResult')) || 0;

        if (currentBalance >= price && currentClicks >= price) {
            const newBalance = currentBalance - price;
            const newClicks = currentClicks - price;
            
            localStorage.setItem('balanceActual', newBalance);
            localStorage.setItem('clickerResult', newClicks);
            this.actualBalance = localStorage.getItem('balanceActual')
            this.balanceElement.textContent = this.actualBalance
            
            if (window.balanceInstance) {
                window.balanceInstance.updateBalance();
            }

            const purchasedSkins = JSON.parse(localStorage.getItem('purchasedSkins')) || [0];
            if (!purchasedSkins.includes(skinIndex)) {
                purchasedSkins.push(skinIndex);
                localStorage.setItem('purchasedSkins', JSON.stringify(purchasedSkins));
            }

            this.hideBuyButton(skinIndex);

            this.setSkin(skinIndex);

        } else {
            this.dialogError.show();
        }
    }

    hideBuyButton(skinIndex) {
        if (this.buyButtons[skinIndex]) {
            this.buyButtons[skinIndex].classList.add(this.stateClasses.visuallyHidden);
        }
        if (this.skinsArrow[skinIndex]) {
            this.skinsArrow[skinIndex].classList.remove(this.stateClasses.visuallyHidden);
        }
    }

    hideCheckButton(skinIndex) {
        if (this.buyButtons[skinIndex]) {
            this.buyButtons[skinIndex].classList.remove(this.stateClasses.visuallyHidden);
        }
        if (this.skinsArrow[skinIndex]) {
            this.skinsArrow[skinIndex].classList.add(this.stateClasses.visuallyHidden);
        }
    }
}

class DialogError {
    selectors = {
        dialogError: '[data-js-dialog-error]',
        dialogErrorClose: '[data-js-dialog-error-close]'
    }

    constructor() {
        this.dialogElement = document.querySelector(this.selectors.dialogError);
        this.closeButton = document.querySelector(this.selectors.dialogErrorClose);
        
        this.bindEvents();
    }

    bindEvents() {
        this.closeButton.addEventListener('click', () => {
            this.close();
        });

        this.dialogElement.addEventListener('click', (e) => {
            if (e.target === this.dialogElement) {
                this.close();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.dialogElement.open) {
                this.close();
            }
        });
    }

    show(message = 'Недостаточно средств') {
        const messageElement = this.dialogElement.querySelector('.dialog-qwestion__main-text-item');
        if (messageElement) {
            messageElement.textContent = message;
        }
        
        this.dialogElement.showModal();
    }

    close() {
        this.dialogElement.close();
    }
}

class Background {
    selectors = {
        fon1price: '[data-js-fon1-price]',
        fon2price: '[data-js-fon2-price]',
        fon3price: '[data-js-fon3-price]',
        fon4price: '[data-js-fon4-price]',
        fon5price: '[data-js-fon5-price]',
        fon1CheckButton: '[data-js-fon1-check]',
        fon2CheckButton: '[data-js-fon2-check]',
        fon3CheckButton: '[data-js-fon3-check]',
        fon4CheckButton: '[data-js-fon4-check]',
        fon5CheckButton: '[data-js-fon5-check]',
        buyFon2: '[data-js-buy-fon2]',
        buyFon3: '[data-js-buy-fon3]',
        buyFon4: '[data-js-buy-fon4]',
        buyFon5: '[data-js-buy-fon5]',
        balance: '[data-js-balance]'
    }

    stateClasses = {
        isChecked: 'is-checked',
        visuallyHidden: 'visually-hidden'
    }

    stateSize = {
        price1: '0',
        price2: '1000',
        price3: '2500',
        price4: '4500',
        price5: '7000',
    }

    constructor() {
        this.fon1PriceElement = document.querySelector(this.selectors.fon1price)
        this.fon2PriceElement = document.querySelector(this.selectors.fon2price)
        this.fon3PriceElement = document.querySelector(this.selectors.fon3price)
        this.fon4PriceElement = document.querySelector(this.selectors.fon4price)
        this.fon5PriceElement = document.querySelector(this.selectors.fon5price)

        this.fonSelector = localStorage.getItem('fonNumberCheked') || 0
        this.textFirst = 'выбрать'
        this.textSecond = 'выбрано'

        this.fon1CheckButtonElement = document.querySelector(this.selectors.fon1CheckButton)
        this.fon2CheckButtonElement = document.querySelector(this.selectors.fon2CheckButton)
        this.fon3CheckButtonElement = document.querySelector(this.selectors.fon3CheckButton)
        this.fon4CheckButtonElement = document.querySelector(this.selectors.fon4CheckButton)
        this.fon5CheckButtonElement = document.querySelector(this.selectors.fon5CheckButton)

        this.buyFon2Element = document.querySelector(this.selectors.buyFon2)
        this.buyFon3Element = document.querySelector(this.selectors.buyFon3)
        this.buyFon4Element = document.querySelector(this.selectors.buyFon4)
        this.buyFon5Element = document.querySelector(this.selectors.buyFon5)

        this.fonsArrow = [this.fon1CheckButtonElement, this.fon2CheckButtonElement, this.fon3CheckButtonElement, this.fon4CheckButtonElement, this.fon5CheckButtonElement]
        this.buyButtons = [null, this.buyFon2Element, this.buyFon3Element, this.buyFon4Element, this.buyFon5Element]

        this.balanceElement = document.querySelector(this.selectors.balance)

        this.dialogError = new DialogError();

        this.setPrice()
        this.bindEvents()
        this.initSelectedFons()
        this.initPurchasedFons()
    }

    initSelectedFons() {
        this.fonSelector = parseInt(localStorage.getItem('fonNumberCheked')) || 0;
        
        this.fonsArrow.forEach(button => {
            if (button) {
                button.classList.remove(this.stateClasses.isChecked);
                button.textContent = this.textFirst;
            }
        });
        
        if (this.fonsArrow[this.fonSelector]) {
            this.fonsArrow[this.fonSelector].classList.add(this.stateClasses.isChecked);
            this.fonsArrow[this.fonSelector].textContent = this.textSecond;
        }
    }

    initPurchasedFons() {
        const purchasedFons = JSON.parse(localStorage.getItem('purchasedFons')) || [0];
        
        for (let i = 1; i <= 4; i++) {
            if (purchasedFons.includes(i)) {
                this.hideBuyButton(i);
            } else {
                this.hideCheckButton(i);
            }
        }
    }

    setPrice() {
        this.fon1PriceElement.textContent = this.stateSize.price1
        this.fon2PriceElement.textContent = this.stateSize.price2
        this.fon3PriceElement.textContent = this.stateSize.price3
        this.fon4PriceElement.textContent = this.stateSize.price4
        this.fon5PriceElement.textContent = this.stateSize.price5
    }

    bindEvents() {
        this.fon1CheckButtonElement.addEventListener('click', () => this.setFon(0));
        this.fon2CheckButtonElement.addEventListener('click', () => this.setFon(1));
        this.fon3CheckButtonElement.addEventListener('click', () => this.setFon(2));
        this.fon4CheckButtonElement.addEventListener('click', () => this.setFon(3));
        this.fon5CheckButtonElement.addEventListener('click', () => this.setFon(4));

        this.buyFon2Element.addEventListener('click', () => this.buyFon(1));
        this.buyFon3Element.addEventListener('click', () => this.buyFon(2));
        this.buyFon4Element.addEventListener('click', () => this.buyFon(3));
        this.buyFon5Element.addEventListener('click', () => this.buyFon(4));
    }

    setFon = (fonIndex) => {
        this.fonsArrow.forEach(button => {
            if (button) {
                button.classList.remove(this.stateClasses.isChecked);
                button.textContent = this.textFirst;
            }
        });
        
        if (this.fonsArrow[fonIndex]) {
            this.fonsArrow[fonIndex].classList.add(this.stateClasses.isChecked);
            this.fonsArrow[fonIndex].textContent = this.textSecond;
            
            localStorage.setItem('fonNumberCheked', fonIndex);
            this.fonSelector = fonIndex;
        }
    }

    buyFon = (fonIndex) => {
        const price = parseInt(this.stateSize[`price${fonIndex + 1}`]);
        const currentBalance = parseInt(localStorage.getItem('balanceActual')) || 0;
        const currentClicks = parseInt(localStorage.getItem('clickerResult')) || 0;

        if (currentBalance >= price && currentClicks >= price) {
            const newBalance = currentBalance - price;
            const newClicks = currentClicks - price;
            
            localStorage.setItem('balanceActual', newBalance);
            localStorage.setItem('clickerResult', newClicks);
            this.actualBalance = localStorage.getItem('balanceActual')
            this.balanceElement.textContent = this.actualBalance
            
            if (window.balanceInstance) {
                window.balanceInstance.updateBalance();
            }

            const purchasedFons = JSON.parse(localStorage.getItem('purchasedFons')) || [0];
            if (!purchasedFons.includes(fonIndex)) {
                purchasedFons.push(fonIndex);
                localStorage.setItem('purchasedFons', JSON.stringify(purchasedFons));
            }

            this.hideBuyButton(fonIndex);

            this.setFon(fonIndex);

        } else {
            this.dialogError.show();
        }
    }

    hideBuyButton(fonIndex) {
        if (this.buyButtons[fonIndex]) {
            this.buyButtons[fonIndex].classList.add(this.stateClasses.visuallyHidden);
        }
        if (this.fonsArrow[fonIndex]) {
            this.fonsArrow[fonIndex].classList.remove(this.stateClasses.visuallyHidden);
        }
    }

    hideCheckButton(fonIndex) {
        if (this.buyButtons[fonIndex]) {
            this.buyButtons[fonIndex].classList.remove(this.stateClasses.visuallyHidden);
        }
        if (this.fonsArrow[fonIndex]) {
            this.fonsArrow[fonIndex].classList.add(this.stateClasses.visuallyHidden);
        }
    }
}

class Buff {
    selectors = {
        buff1price: '[data-js-buff1-price]',
        buff2price: '[data-js-buff2-price]',
        buff3price: '[data-js-buff3-price]',
        buff1CheckButton: '[data-js-buff1-check]',
        buff2CheckButton: '[data-js-buff2-check]',
        buff3CheckButton: '[data-js-buff3-check]',
        buyBuff1: '[data-js-buy-buff1]',
        buyBuff2: '[data-js-buy-buff2]',
        buyBuff3: '[data-js-buy-buff3]',
        balance: '[data-js-balance]'
    }

    stateClasses = {
        isChecked: 'is-checked',
        visuallyHidden: 'visually-hidden'
    }

    stateSize = {
        price1: '1000',
        price2: '2500',
        price3: '5000',
    }

    constructor() {
        this.buff1PriceElement = document.querySelector(this.selectors.buff1price)
        this.buff2PriceElement = document.querySelector(this.selectors.buff2price)
        this.buff3PriceElement = document.querySelector(this.selectors.buff3price)
        
        this.buffSelector = localStorage.getItem('buffNumberCheked') || 0
        this.textFirst = 'выбрать'
        this.textSecond = 'выбрано'

        this.buff1CheckButtonElement = document.querySelector(this.selectors.buff1CheckButton)
        this.buff2CheckButtonElement = document.querySelector(this.selectors.buff2CheckButton)
        this.buff3CheckButtonElement = document.querySelector(this.selectors.buff3CheckButton)

        this.buyBuff1Element = document.querySelector(this.selectors.buyBuff1)
        this.buyBuff2Element = document.querySelector(this.selectors.buyBuff2)
        this.buyBuff3Element = document.querySelector(this.selectors.buyBuff3)

        this.buffsArrow = [this.buff1CheckButtonElement, this.buff2CheckButtonElement, this.buff3CheckButtonElement]
        this.buyButtons = [this.buyBuff1Element, this.buyBuff2Element, this.buyBuff3Element]

        this.balanceElement = document.querySelector(this.selectors.balance)

        this.dialogError = new DialogError();

        this.setPrice()
        this.bindEvents()
        this.initSelectedBuffs()
        this.initPurchasedBuffs()
    }

    initSelectedBuffs() {
        this.buffSelector = parseInt(localStorage.getItem('buffNumberCheked')) || 0;
        this.buffsArrow.forEach(button => {
            if (button) {
                button.classList.remove(this.stateClasses.isChecked);
                button.textContent = this.textFirst;
            }
        });
        
        if (this.buffSelector !== -1 && this.buffsArrow[this.buffSelector]) {
            this.buffsArrow[this.buffSelector].classList.add(this.stateClasses.isChecked);
            this.buffsArrow[this.buffSelector].textContent = this.textSecond;
        }
    }

    initPurchasedBuffs() {
        const purchasedBuffs = JSON.parse(localStorage.getItem('purchasedBuffs')) || []; // Пустой массив
        
        for (let i = 0; i <= 2; i++) {
            if (purchasedBuffs.includes(i)) {
                this.hideBuyButton(i);
            } else {
                this.hideCheckButton(i);
            }
        }
    }

    setPrice() {
        this.buff1PriceElement.textContent = this.stateSize.price1
        this.buff2PriceElement.textContent = this.stateSize.price2
        this.buff3PriceElement.textContent = this.stateSize.price3
    }

    bindEvents() {
        this.buff1CheckButtonElement.addEventListener('click', () => this.setBuff(0));
        this.buff2CheckButtonElement.addEventListener('click', () => this.setBuff(1));
        this.buff3CheckButtonElement.addEventListener('click', () => this.setBuff(2));

        this.buyBuff1Element.addEventListener('click', () => this.buyBuff(0));
        this.buyBuff2Element.addEventListener('click', () => this.buyBuff(1));
        this.buyBuff3Element.addEventListener('click', () => this.buyBuff(2));
    }

    setBuff = (buffIndex) => {
        this.buffsArrow.forEach(button => {
            if (button) {
                button.classList.remove(this.stateClasses.isChecked);
                button.textContent = this.textFirst;
            }
        });
        
        if (this.buffsArrow[buffIndex]) {
            this.buffsArrow[buffIndex].classList.add(this.stateClasses.isChecked);
            this.buffsArrow[buffIndex].textContent = this.textSecond;
            
            localStorage.setItem('buffNumberCheked', buffIndex);
            this.buffSelector = buffIndex;
        }
    }

    buyBuff = (buffIndex) => {
        const price = parseInt(this.stateSize[`price${buffIndex + 1}`]);
        const currentBalance = parseInt(localStorage.getItem('balanceActual')) || 0;
        const currentClicks = parseInt(localStorage.getItem('clickerResult')) || 0;

        if (currentBalance >= price && currentClicks >= price) {
            const newBalance = currentBalance - price;
            const newClicks = currentClicks - price;
            
            localStorage.setItem('balanceActual', newBalance);
            localStorage.setItem('clickerResult', newClicks);
            this.actualBalance = localStorage.getItem('balanceActual')
            this.balanceElement.textContent = this.actualBalance
            
            if (window.balanceInstance) {
                window.balanceInstance.updateBalance();
            }

            const purchasedBuffs = JSON.parse(localStorage.getItem('purchasedBuffs')) || [];
            if (!purchasedBuffs.includes(buffIndex)) {
                purchasedBuffs.push(buffIndex);
                localStorage.setItem('purchasedBuffs', JSON.stringify(purchasedBuffs));
            }

            this.hideBuyButton(buffIndex);

            this.setBuff(buffIndex); 

        } else {
            this.dialogError.show();
        }
    }

    hideBuyButton(buffIndex) {
        if (this.buyButtons[buffIndex]) {
            this.buyButtons[buffIndex].classList.add(this.stateClasses.visuallyHidden);
        }
        if (this.buffsArrow[buffIndex]) {
            this.buffsArrow[buffIndex].classList.remove(this.stateClasses.visuallyHidden);
        }
    }

    hideCheckButton(buffIndex) {
        if (this.buyButtons[buffIndex]) {
            this.buyButtons[buffIndex].classList.remove(this.stateClasses.visuallyHidden);
        }
        if (this.buffsArrow[buffIndex]) {
            this.buffsArrow[buffIndex].classList.add(this.stateClasses.visuallyHidden);
        }
    }
}

class BackgroundMusic {
    constructor() {
        this.backgroundMusic = new Audio('/sound/shop.mp3')
        this.backgroundMusic.loop = true
        this.backgroundMusic.volume = 0.5

        this.backgroundMusic.preload = 'auto'
        this.backgroundMusic.load()

        this.setupStorageListener()
        this.initializeMusic()
    }

    setupStorageListener = () => {
        window.addEventListener('storage', (e) => {
            if (e.key === 'soundEnabled') {
                this.handleSoundEnabledChange()
            }
        })
        
        window.addEventListener('soundEnabledChanged', () => {
            this.handleSoundEnabledChange()
        })
    }

    handleSoundEnabledChange = () => {
        const isEnabled = this.isMusicEnabled()
        if (isEnabled) {
            if (this.backgroundMusic.paused) {
                this.backgroundMusic.play().catch(e => {
                    console.log('Background music play failed:', e)
                })
            }
        } else {
            this.backgroundMusic.pause()
            this.backgroundMusic.currentTime = 0
        }
    }

    initializeMusic = () => {
        if (!this.isMusicEnabled()) return
        
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', this.tryPlayMusic)
        } else {
            this.tryPlayMusic()
        }
    }

    tryPlayMusic = () => {
        if (this.isMusicEnabled() && this.backgroundMusic.paused) {
            this.backgroundMusic.play().then(() => {
                console.log('Background music started on page load')
            }).catch(error => {
                console.log('Music autoplay blocked, waiting for interaction:', error)
                this.addInteractionListener()
            })
        }
    }

    addInteractionListener = () => {
        const startOnInteraction = () => {
            if (this.isMusicEnabled() && this.backgroundMusic.paused) {
                this.backgroundMusic.play().then(() => {
                    console.log('Background music started after user interaction')
                }).catch(e => {
                    console.log('Background music play after interaction failed:', e)
                })
            }
            document.removeEventListener('click', startOnInteraction)
            document.removeEventListener('keydown', startOnInteraction)
            document.removeEventListener('touchstart', startOnInteraction)
        }
        
        document.addEventListener('click', startOnInteraction)
        document.addEventListener('keydown', startOnInteraction)
        document.addEventListener('touchstart', startOnInteraction)
    }

    enableMusic = () => {
        localStorage.setItem('soundEnabled', 'true')
        window.dispatchEvent(new CustomEvent('soundEnabledChanged'))
        this.tryPlayMusic()
    }

    disableMusic = () => {
        localStorage.setItem('soundEnabled', 'false')
        window.dispatchEvent(new CustomEvent('soundEnabledChanged'))
        this.stopBackgroundMusic()
    }

    toggleMusic = () => {
        const currentValue = this.isMusicEnabled()
        const newValue = !currentValue
        localStorage.setItem('soundEnabled', newValue.toString())
        window.dispatchEvent(new CustomEvent('soundEnabledChanged'))
        
        if (newValue) {
            this.tryPlayMusic()
        } else {
            this.stopBackgroundMusic()
        }
        
        return newValue
    }

    stopBackgroundMusic = () => {
        this.backgroundMusic.pause()
        this.backgroundMusic.currentTime = 0
    }

    isMusicEnabled = () => {
        return localStorage.getItem('soundEnabled') !== 'false'
    }

    setMusicVolume = (volume) => {
        this.backgroundMusic.volume = Math.max(0, Math.min(1, volume))
    }

    changeTrack = (trackUrl) => {
        this.stopBackgroundMusic()
        this.backgroundMusic.src = trackUrl
        this.backgroundMusic.load()
        if (this.isMusicEnabled()) {
            this.tryPlayMusic()
        }
    }

    getPlaybackState = () => {
        return {
            enabled: this.isMusicEnabled(),
            playing: !this.backgroundMusic.paused,
            currentTime: this.backgroundMusic.currentTime,
            duration: this.backgroundMusic.duration
        }
    }
}

class DialogWin {
    selectors = {
        dialogWin: '[data-js-dialog-win]',
        newGame: '[data-js-dialog-newgame]',
        closeWin: '[data-js-dialog-win-close]'
    }

    constructor() {
        this.dialogWinElement = document.querySelector(this.selectors.dialogWin)
        this.newGameButton = document.querySelector(this.selectors.newGame)
        this.closeWinButton = document.querySelector(this.selectors.closeWin)

        this.winShown = localStorage.getItem('winShown') === 'true';

        this.bindEvents()
        this.setupStorageListener()
        this.checkWinConditions()
    }

    setupStorageListener = () => {
        window.addEventListener('storage', (e) => {
            if (e.key === 'clickerResult' || e.key === 'purchasedSkins' || 
                e.key === 'purchasedFons' || e.key === 'purchasedBuffs') {
                this.checkWinConditions();
            }
        });
        
        const originalSetItem = localStorage.setItem;
        const self = this;
        
        localStorage.setItem = function(key, value) {
            originalSetItem.apply(this, arguments);
            
            if (key === 'clickerResult' || key === 'purchasedSkins' || 
                key === 'purchasedFons' || key === 'purchasedBuffs') {
                self.checkWinConditions();
            }
        };
    }

    checkWinConditions = () => {
        if (this.winShown || localStorage.getItem('winShown') === 'true') {
            return;
        }

        const clickerResult = parseInt(localStorage.getItem('clickerResult')) || 0;
        const purchasedSkins = JSON.parse(localStorage.getItem('purchasedSkins')) || [];
        const purchasedFons = JSON.parse(localStorage.getItem('purchasedFons')) || [];
        const purchasedBuffs = JSON.parse(localStorage.getItem('purchasedBuffs')) || [];

        console.log('Checking win conditions:', {
            clickerResult,
            skinsCount: purchasedSkins.length,
            fonsCount: purchasedFons.length,
            buffsCount: purchasedBuffs.length
        });

        const hasEnoughClicks = clickerResult >= 10000;
        const hasAllSkins = purchasedSkins.length >= 5;
        const hasAllFons = purchasedFons.length >= 5;
        const hasAllBuffs = purchasedBuffs.length >= 3;

        if (hasEnoughClicks && hasAllSkins && hasAllFons && hasAllBuffs) {
            this.showWinDialog();
            this.winShown = true; 
        }
    }

    showWinDialog = () => {
        if (this.dialogWinElement) {
            console.log('Win conditions met! Showing win dialog.');
            this.dialogWinElement.showModal();

            this.winShown = true;
            localStorage.setItem('winShown', 'true');
        }
    }

    bindEvents() {
        this.newGameButton.addEventListener('click', () => {
            this.reloadData()
        })

        this.closeWinButton.addEventListener('click', () => {
            this.dialogWinElement.close()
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

        window.location.href = 'game.html'
    }
}

new Skins()
new BlockChange()
new Balance()
window.balanceInstance = new Balance();
new Background()
new Buff()
new BackgroundMusic()
new DialogWin()