document.addEventListener('DOMContentLoaded', () => {
    const questions = document.querySelectorAll('.faq__content-question');

    questions.forEach(question => {
        question.addEventListener('click', () => {
        const isExpanded = question.getAttribute('aria-expanded') === 'true';
        const answer = question.nextElementSibling;

        // Close others
        questions.forEach(q => {
            if (q !== question) {
            q.setAttribute('aria-expanded', 'false');
            }
        });

        // Toggle current (no direct style change – CSS handles everything)
        question.setAttribute('aria-expanded', !isExpanded);
        });
        // Keyboard support
        question.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            question.click();
        }
        });
    });
});