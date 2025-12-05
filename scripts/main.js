class Clicker {
    selectors = {
        root: '[data-js-root]',
        clickButton: '[data-js-main]',
        record: '[data-js-record]',
        result: '[data-js-result]',
        background: '[data-js-background]'
    }

    constructor() {
        this.rootElement = document.querySelector(this.selectors.root)
        this.clickButtonElement = this.rootElement.querySelector(this.selectors.clickButton)
        this.recordElement = this.rootElement.querySelector(this.selectors.record)
        this.resultElement = this.rootElement.querySelector(this.selectors.result)
        this.backgroundElement = document.querySelector(this.selectors.background)
        
        this.record = localStorage.getItem('clickerRecord') || 0
        this.number = +localStorage.getItem('clickerResult') || 0
        this.skin = localStorage.getItem('skinNumberCheked') || 0
        this.backgroundLoc = localStorage.getItem('fonNumberCheked') || 0
        this.buff = localStorage.getItem('buffNumberCheked') || 0

        this.bindEvents()
        this.updateRecordDisplay()
        this.skinBackground()
        this.backgroundApply()
    }

    bindEvents() {
        this.clickButtonElement.addEventListener('click', (event) => {
            this.handleClick()
        })
    }

    skinBackground = () => {
        switch(+this.skin) {
            case 0:
                this.clickButtonElement.style.backgroundImage = "url('/icons/skin1.svg')";
                break;
            case 1:
                this.clickButtonElement.style.backgroundImage = "url('/icons/skin2.svg')";
                break;
            case 2:
                this.clickButtonElement.style.backgroundImage = "url('/icons/skin3.svg')";
                break;
            case 3:
                this.clickButtonElement.style.backgroundImage = "url('/icons/skin4.svg')";
                break;
            case 4:
                this.clickButtonElement.style.backgroundImage = "url('/icons/skin5.svg')";
                break;
            default:
                this.clickButtonElement.style.backgroundImage = "url('/icons/skin1.svg')";
        }
    }

    backgroundApply = () => {
        switch(+this.backgroundLoc) {
            case 0:
                this.backgroundElement.style.backgroundImage = "url('/images/bg1.png')";
                break;
            case 1:
                this.backgroundElement.style.backgroundImage = "url('/images/bg2.png')";
                break;
            case 2:
                this.backgroundElement.style.backgroundImage = "url('/images/bg3.png')";
                break;
            case 3:
                this.backgroundElement.style.backgroundImage = "url('/images/bg4.png')";
                break;
            case 4:
                this.backgroundElement.style.backgroundImage = "url('/images/bg5.png')";
                break;
            default:
                this.backgroundElement.style.backgroundImage = "url('/images/bg1.png')";
        }
    }

    getClickValue() {
        switch(+this.buff) {
            case 0:
                return 2; // +2 за клик
            case 1:
                return 3; // +3 за клик
            case 2:
                return 5; // +5 за клик
            default:
                return 1; // значение по умолчанию
        }
    }

    handleClick() {
        const clickValue = this.getClickValue();
        this.number += clickValue;
        this.updateRecordDisplay()
        this.updateRecord()
    }

    updateRecord() {
        if (this.number > this.record) {
            this.record = this.number
            this.recordElement.textContent = this.record
            localStorage.setItem('clickerRecord', this.record)
        }
    }

    updateRecordDisplay() {
        this.recordElement.textContent = this.record
        this.resultElement.textContent = this.number
        localStorage.setItem('clickerResult', this.number)

        if (window.balanceInstance) {
            localStorage.setItem('balanceActual', this.number.toString());
            window.balanceInstance.updateBalance();
        }
    }
}

class DialogManager {
    selectors = {
        dialogQwestion: '[data-js-dialog-qwestion]',
        qwestionButton: '[data-js-question-button]',
        dialogQwestionButtonClose: '[data-js-dialog-qwestion-close]',
        settingButton: '[data-js-settings-button]',
        dialogSetting: '[data-js-dialog-options]', 
        soundToggle: '[data-js-sound-toggle]',
        dialogSettingButtonClose: '[data-js-dialog-setting-close]',
        saveSettings: '[data-js-save-options]',
        dialogWin: '[data-js-dialog-win]',
        newGame: '[data-js-dialog-newgame]',
        closeWin: '[data-js-dialog-win-close]',
    }

    constructor() {
        this.dialogQwestionElement = document.querySelector(this.selectors.dialogQwestion)
        this.questionButtonElement = document.querySelector(this.selectors.qwestionButton)
        this.dialogQwestionButtonCloseElement = document.querySelector(this.selectors.dialogQwestionButtonClose)
        this.settingButtonElement = document.querySelector(this.selectors.settingButton)
        this.dialogSettingElement = document.querySelector(this.selectors.dialogSetting) 
        this.soundToggleElement = document.querySelector(this.selectors.soundToggle)
        this.dialogSettingButtonCloseElement = document.querySelector(this.selectors.dialogSettingButtonClose)
        this.saveSettingsElement = document.querySelector(this.selectors.saveSettings)
        this.dialogWinElement = document.querySelector(this.selectors.dialogWin)
        this.newGameButton = document.querySelector(this.selectors.newGame)
        this.closeWinButton = document.querySelector(this.selectors.closeWin)

        if (localStorage.getItem('soundToggle') === null) {
            const currentSoundEnabled = localStorage.getItem('soundEnabled') !== 'false';
            localStorage.setItem('soundToggle', currentSoundEnabled.toString());
        }

        this.winShown = localStorage.getItem('winShown') === 'true';

        this.updateSoundToggle()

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
        this.questionButtonElement.addEventListener('click', (event) => {
            event.preventDefault()
            this.dialogQwestionElement.showModal()
        })

        this.dialogQwestionButtonCloseElement.addEventListener('click', () => {
            this.dialogQwestionElement.close()
        })

        this.newGameButton.addEventListener('click', () => {
            this.reloadData()
        })

        this.soundToggleElement.addEventListener('click', (event) => {
            const currentValue = localStorage.getItem('soundToggle') === 'true';
            const newValue = !currentValue;
            localStorage.setItem('soundToggle', newValue.toString());
        });

        this.dialogQwestionElement.addEventListener('click', (event) => {
            if (event.target === this.dialogQwestionElement) {
                this.dialogQwestionElement.close()
            }
        })

        this.settingButtonElement.addEventListener('click', (event) => {
            event.preventDefault()
            this.dialogSettingElement.showModal()
            this.resetSoundToggle()
        })

        this.dialogSettingButtonCloseElement.addEventListener('click', () => {
            this.dialogSettingElement.close()
            this.resetSoundToggle()
        })

        this.saveSettingsElement.addEventListener('click', () => {
            this.saveSettings()
            this.dialogSettingElement.close()
        })

        this.closeWinButton.addEventListener('click', () => {
            this.dialogWinElement.close()
        })

        this.dialogSettingElement.addEventListener('click', (event) => {
            if (event.target === this.dialogSettingElement) {
                this.dialogSettingElement.close()
                this.resetSoundToggle()
            }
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

    resetSoundToggle() {
        const currentSoundEnabled = localStorage.getItem('soundEnabled') !== 'false';
        localStorage.setItem('soundToggle', currentSoundEnabled.toString());
        this.updateSoundToggle();
    }

    updateSoundToggle() {
        if (this.soundToggleElement) {
            const currentValue = localStorage.getItem('soundToggle') === 'true';
            this.soundToggleElement.checked = currentValue;
        }
    }

    saveSettings() {
        const soundToggleValue = localStorage.getItem('soundToggle') === 'true';
        localStorage.setItem('soundEnabled', soundToggleValue.toString());
        
        window.dispatchEvent(new CustomEvent('soundEnabledChanged'));
        
        console.log('Settings saved. Sound enabled:', soundToggleValue);
    }
}

class Sound {
    selectors = {
        root: '[data-js-main]'
    }

    constructor() {
        this.clickButtonElement = document.querySelector(this.selectors.root)
        
        this.sounds = {
            0: new Audio('/sound/sound1.mp3'),
            1: new Audio('/sound/sound2.mp3'),
            2: new Audio('/sound/sound3.mp3'),
            3: new Audio('/sound/sound4.mp3'),
            4: new Audio('/sound/sound5.mp3'),
        }

        this.backgroundMusic = new Audio('/sound/music2.mp3')
        this.backgroundMusic.loop = true
        this.backgroundMusic.volume = 0.5

        Object.values(this.sounds).forEach(sound => {
            sound.volume = 0.5
        })

        this.bindEvents()
        this.startBackgroundMusic()
        
        this.setupStorageListener()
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
        const isEnabled = this.isSoundEnabled()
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

    bindEvents() {
        this.clickButtonElement.addEventListener('click', (event) => {
            this.handleClick()
        })

        document.addEventListener('click', this.handleFirstInteraction, { once: true })
        document.addEventListener('keydown', this.handleFirstInteraction, { once: true })
    }

    handleFirstInteraction = () => {
        if (this.isSoundEnabled() && this.backgroundMusic.paused) {
            this.backgroundMusic.play().catch(e => {
                console.log('Background music play failed:', e)
            })
        }
    }

    handleClick = () => {
        if (!this.isSoundEnabled()) return;
        
        const skinNumber = parseInt(localStorage.getItem('skinNumberCheked')) || 0
        const sound = this.sounds[skinNumber]
        
        if (sound) {
            sound.currentTime = 0
            sound.play().catch(e => {
                console.log('Audio play failed:', e)
            })
        }
    }

    startBackgroundMusic = () => {
        if (this.isSoundEnabled()) {
            this.backgroundMusic.play().catch(e => {
                console.log('Background music autoplay failed:', e)
            })
        }
    }

    stopBackgroundMusic = () => {
        this.backgroundMusic.pause()
        this.backgroundMusic.currentTime = 0
    }

    enableSound = () => {
        localStorage.setItem('soundEnabled', 'true')
        window.dispatchEvent(new CustomEvent('soundEnabledChanged'))
        this.startBackgroundMusic()
    }

    disableSound = () => {
        localStorage.setItem('soundEnabled', 'false')
        window.dispatchEvent(new CustomEvent('soundEnabledChanged'))
        this.stopBackgroundMusic()
    }

    toggleSound = () => {
        const currentValue = this.isSoundEnabled()
        const newValue = !currentValue
        localStorage.setItem('soundEnabled', newValue.toString())
        window.dispatchEvent(new CustomEvent('soundEnabledChanged'))
        
        if (newValue) {
            this.startBackgroundMusic()
        } else {
            this.stopBackgroundMusic()
        }
        
        return newValue
    }

    isSoundEnabled = () => {
        return localStorage.getItem('soundEnabled') !== 'false'
    }

    playTestSound = () => {
        if (!this.isSoundEnabled()) return;
        
        if (this.sounds[0]) {
            this.sounds[0].currentTime = 0
            this.sounds[0].play().catch(e => console.log('Test sound failed:', e))
        }
    }

    setMusicVolume = (volume) => {
        this.backgroundMusic.volume = Math.max(0, Math.min(1, volume))
    }

    setClickVolume = (volume) => {
        Object.values(this.sounds).forEach(sound => {
            sound.volume = Math.max(0, Math.min(1, volume))
        })
    }

    muteAll = () => {
        this.disableSound()
        Object.values(this.sounds).forEach(sound => {
            sound.pause()
            sound.currentTime = 0
        })
    }

    unmuteAll = () => {
        this.enableSound()
    }
}

new Sound()
new Clicker()
new DialogManager()
