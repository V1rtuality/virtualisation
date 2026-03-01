function showPage(pageId) {
    // Скрываем все страницы
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    // Показываем нужную
    document.getElementById(pageId).classList.add('active');
}
