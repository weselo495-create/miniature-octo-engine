// Данные DDoS-активности (за последние 12 часов)
const ddosData = {
    labels: [
        '08:00', '09:00', '10:00', '11:00',
        '12:00', '13:00', '14:00', '15:00',
        '16:00', '17:00', '18:00', '19:00'
    ],
    datasets: [{
        label: 'Количество атак в час',
        data: [15, 23, 18, 45, 67, 89, 120, 95, 78, 56, 34, 22],
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 2,
        tension: 0.4 // Плавные линии
    }]
};

// Конфигурация графика
const config = {
    type: 'line',
    data: ddosData,
    options: {
        responsive: true,
        plugins: {
            title: {
                display: true,
                text: 'Статистика DDoS-атак за последние 12 часов'
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Количество атак'
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'Время (часы)'
                }
            }
        }
    }
};

// Создаём график после загрузки страницы
window.addEventListener('load', function() {
    const ctx = document.getElementById('chart-container').getContext('2d');
    new Chart(ctx, config);
});
