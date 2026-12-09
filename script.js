// ==========================================
// НАСТРОЙКИ TELEGRAM (ЗАПОЛНИТЕ СВОИ ДАННЫЕ)
// ==========================================
const TELEGRAM_BOT_TOKEN = "ВСТАВЬТЕ_СЮДА_ТОКЕН_ВАШЕГО_БОТА"; // Например: 7123456789:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw
const TELEGRAM_CHAT_ID = "ВСТАВЬТЕ_СЮДА_ВАШ_CHAT_ID";       // Ваш ID в Telegram, куда будут приходить заявки (узнать можно в @userinfobot)
const BOT_USERNAME = "ВСТАВЬТЕ_ЮЗЕРНЕЙМ_БОТА_БЕЗ_СОБАЧКИ";  // Например: MySuperAgency_bot (сюда перекинет клиента)

// ==========================================
// ОБРАБОТКА ФОРМЫ И КНОПКИ "ПОЛУЧИТЬ АУДИТ"
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("leadForm");
    const submitBtn = document.getElementById("submitBtn");
    const statusMessage = document.getElementById("statusMessage");

    form.addEventListener("submit", async function (e) {
        e.preventDefault(); // Останавливаем стандартную перезагрузку страницы

        const name = document.getElementById("userName").value.trim();
        const contact = document.getElementById("userContact").value.trim();

        if (!name || !contact) {
            statusMessage.style.color = "red";
            statusMessage.textContent = "Пожалуйста, заполните все поля!";
            return;
        }

        // Блокируем кнопку на время отправки
        submitBtn.disabled = true;
        submitBtn.textContent = "Отправляем данные...";

        // Формируем текст сообщения для вас
        const messageText = `🔥 <b>Новая заявка с сайта!</b>\n\n👤 <b>Имя:</b> ${name}\n📞 <b>Контакт:</b> ${contact}\n🎁 <b>Запрос:</b> Бесплатный IT-аудит`;

        try {
            // Если токен еще не вставлен пользователем, просто имитируем успех и переводим в бота
            if (TELEGRAM_BOT_TOKEN === "ВСТАВЬТЕ_СЮДА_ТОКЕН_ВАШЕГО_БОТА") {
                console.warn("Токен бота не указан! Сработает только редирект.");
            } else {
                // Отправляем заявку вам в Telegram через API
                const url = `https://telegram.org{TELEGRAM_BOT_TOKEN}/sendMessage`;
                await fetch(url, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        chat_id: TELEGRAM_CHAT_ID,
                        text: messageText,
                        parse_mode: "HTML"
                    })
                });
            }

            statusMessage.style.color = "#00c853";
            statusMessage.textContent = "Готово! Перенаправляем в Telegram-бота...";

            // Перенаправляем клиента в вашего Telegram-бота через 1 секунду
            setTimeout(() => {
                // Параметр ?start=audit позволяет боту понять, что клиент пришел за аудитом
                window.location.href = `https://t.me{BOT_USERNAME}?start=audit`;
            }, 1000);

        } catch (error) {
            console.error("Ошибка отправки:", error);
            statusMessage.style.color = "red";
            statusMessage.textContent = "Ошибка соединения. Переходим в бота напрямую...";
            setTimeout(() => {
                window.location.href = `https://t.me{BOT_USERNAME}`;
            }, 1500);
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "Получить аудит и бонус 🚀";
        }
    });
});

// ==========================================
// АНИМАЦИЯ ПАДАЮЩИХ РАЗНОЦВЕТНЫХ СНЕЖИНОК
// ==========================================
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

// Цвета для снежинок (розовый, синий, желтый, зеленый, белый)
const colors = ["#ff69b4", "#00bfff", "#ffd700", "#32cd32", "#ffffff"];
const snowflakes = [];

for (let i = 0; i < 65; i++) {
    snowflakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 4 + 2,
        speedY: Math.random() * 1.5 + 0.5,
        speedX: Math.random() * 1 - 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.6 + 0.3
    });
}

function drawSnow() {
    ctx.clearRect(0, 0, width, height);

    snowflakes.forEach(flake => {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = flake.color;
        ctx.globalAlpha = flake.opacity;
        ctx.fill();

        // Движение
        flake.y += flake.speedY;
        flake.x += flake.speedX;

        // Возврат наверх, если упала за экран
        if (flake.y > height) {
            flake.y = -10;
            flake.x = Math.random() * width;
        }
        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;
    });

    requestAnimationFrame(drawSnow);
}

drawSnow();
