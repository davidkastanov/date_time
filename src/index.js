class CountdownTimer {
    constructor(options) {
        this.selector = options.selector;
        this.targetDate = options.targetDate;

       
        this.timerEl = document.querySelector(this.selector);

        
        if (!this.timerEl) {
            console.error('Таймер не знайдено. Перевір selector:', this.selector);
            return;
        }

        
        this.daysEl = this.timerEl.querySelector('.value[data-value="days"]');
        this.hoursEl = this.timerEl.querySelector('.value[data-value="hours"]');
        this.minsEl = this.timerEl.querySelector('.value[data-value="mins"]');
        this.secsEl = this.timerEl.querySelector('.value[data-value="secs"]');

        this.intervalId = null;

        this.start();
    }

    start() {
        // одразу показати правильні цифри
        this.update();

        // оновлювати кожну секунду
        this.intervalId = setInterval(() => {
            this.update();
        }, 1000);
    }

    stop() {
        clearInterval(this.intervalId);
    }

    update() {
        const time = this.targetDate.getTime() - Date.now();

        if (time <= 0) {
            this.daysEl.textContent = '0';
            this.hoursEl.textContent = '00';
            this.minsEl.textContent = '00';
            this.secsEl.textContent = '00';
            this.stop();
            return;
        }

       
        const days = Math.floor(time / (1000 * 60 * 60 * 24));

       
        const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        
        const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));

       
        const secs = Math.floor((time % (1000 * 60)) / 1000);

        this.daysEl.textContent = String(days);
        this.hoursEl.textContent = String(hours).padStart(2, '0');
        this.minsEl.textContent = String(mins).padStart(2, '0');
        this.secsEl.textContent = String(secs).padStart(2, '0');
    }
};

new CountdownTimer({
    selector: '#timer-1',
    targetDate: new Date('Jul 17, 2026'),
});