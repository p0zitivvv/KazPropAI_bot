// ====== Product Demo Animation ======
const demoBtn = document.getElementById('demo-btn');
const tgChat = document.getElementById('tg-chat');

const aiResponseText = `
✨ Уютная 2-комнатная квартира в Алматы

65 м² комфортного пространства с удобной планировкой и светлыми комнатами. Отличный вариант для тех, кто ценит удобство городской жизни и хочет, чтобы всё необходимое было рядом.

📍 Спокойный район с развитой инфраструктурой

🏫 Школа и детский сад в нескольких минутах от дома

🛒 Магазины, супермаркеты и кафе рядом

🚌 Удобный выезд и остановки общественного транспорта поблизости

🏡 Подходит как для комфортного проживания, так и для выгодной инвестиции

💰 Стоимость: 58 000 000 ₸

Записывайтесь на просмотр — такие варианты долго не задерживаются на рынке.

`;

let isDemoRunning = false;

demoBtn.addEventListener('click', () => {
    if (isDemoRunning) return;
    isDemoRunning = true;

    // Add "thinking..." indicator
    const typingMsg = document.createElement('div');
    typingMsg.className = 'msg msg-ai-thinking';
    typingMsg.textContent = 'KazProp AI генерирует...';
    tgChat.appendChild(typingMsg);

    setTimeout(() => {
        // Remove typing
        tgChat.removeChild(typingMsg);

        // Add final response
        const aiMsg = document.createElement('div');
        aiMsg.className = 'msg msg-ai';

        // Typewriter effect
        tgChat.appendChild(aiMsg);

        let i = 0;
        const speed = 15;

        function typeWriter() {
            if (i < aiResponseText.length) {
                if (aiResponseText.charAt(i) === '\n') {
                    aiMsg.innerHTML += '<br>';
                } else {
                    aiMsg.innerHTML += aiResponseText.charAt(i);
                }
                i++;
                setTimeout(typeWriter, speed);
            } else {
                isDemoRunning = false;
            }
        }

        typeWriter();

    }, 1200);
});

// ====== FAQ Accordion ======
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    item.addEventListener('click', () => {
        // Close other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        // Toggle current item
        item.classList.toggle('active');
    });
});

// ====== Phone Input Formatting ======
const phoneInput = document.getElementById('phone');

phoneInput.addEventListener('focus', function () {
    if (this.value === '') {
        this.value = '+7 ';
    }
});

phoneInput.addEventListener('input', function (e) {
    let numbers = this.value.replace(/\D/g, '');
    if (numbers[0] === '7' || numbers[0] === '8') {
        numbers = numbers.substring(1);
    }

    if (numbers.length === 0) {
        this.value = '+7 ';
        return;
    }

    let formatted = '+7 ';
    if (numbers.length > 0) formatted += '(' + numbers.substring(0, 3);
    if (numbers.length >= 4) formatted += ') ' + numbers.substring(3, 6);
    if (numbers.length >= 7) formatted += '-' + numbers.substring(6, 8);
    if (numbers.length >= 9) formatted += '-' + numbers.substring(8, 10);

    this.value = formatted;
});

phoneInput.addEventListener('keydown', function (e) {
    if (e.key === 'Backspace' && this.value.trim() === '+7') {
        this.value = '';
        setTimeout(() => { this.value = ''; }, 10);
    }
});

// ====== Form Submission to Telegram ======
// ⚠️ Для интеграции с Telegram:
// 1. Создайте бота через @BotFather в Telegram
// 2. Вставьте HTTP API Token ниже в BOT_TOKEN
// 3. Узнайте свой Chat ID (напишите боту @userinfobot) и вставьте в CHAT_ID
const BOT_TOKEN = '8993588603:AAG0bcKSTEowPwTQNx-7AHu2HtvytjAE8eQ';
const CHAT_ID = '1361496917';

const leadForm = document.getElementById('lead-form');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

leadForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const telegram = document.getElementById('telegram').value;

    const text = `🎉 *Новая заявка с лендинга!*\n\n*Имя:* ${name}\n*Телефон:* ${phone}\n*Telegram:* ${telegram}`;

    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;

    try {
        // Демонстрационный режим, если токен не изменен пользователем
        if (BOT_TOKEN === 'YOUR_BOT_TOKEN_HERE') {
            await new Promise(r => setTimeout(r, 1000));
            showSuccess();
            return;
        }

        // Реальный запрос в Telegram API
        const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: text,
                parse_mode: 'Markdown'
            })
        });

        if (response.ok) {
            showSuccess();
        } else {
            throw new Error('Ошибка Telegram API');
        }
    } catch (error) {
        console.error(error);
        formStatus.textContent = 'Ошибка отправки. Пожалуйста, проверьте настройки Telegram Bot или попробуйте позже.';
        formStatus.className = 'form-status status-error';
        submitBtn.textContent = 'Получить доступ';
        submitBtn.disabled = false;
    }
});

function showSuccess() {
    formStatus.textContent = 'Заявка успешно отправлена! Мы свяжемся с вами.';
    formStatus.className = 'form-status status-success';
    submitBtn.textContent = 'Успешно ✅';
    leadForm.reset();

    // Сохраняем стейт в localStorage (по ТЗ: Данные должны сохраняться)
    localStorage.setItem('kazprop_lead_submitted', 'true');
}

// Проверка была ли уже отправлена заявка
if (localStorage.getItem('kazprop_lead_submitted') === 'true') {
    submitBtn.textContent = 'Вы уже в списке 🎉';
    submitBtn.disabled = true;
    document.getElementById('name').disabled = true;
    document.getElementById('phone').disabled = true;
    document.getElementById('telegram').disabled = true;
}

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
