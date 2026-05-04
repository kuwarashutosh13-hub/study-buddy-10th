document.addEventListener('DOMContentLoaded', () => {
    
    // Search functionality for homepage
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const subjects = document.querySelectorAll('.subject-card');
            
            subjects.forEach(card => {
                const title = card.querySelector('.subject-title').innerText.toLowerCase();
                if (title.includes(query)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Search functionality for chapter page
    const chapterSearch = document.getElementById('chapterSearch');
    if (chapterSearch) {
        chapterSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const chapters = document.querySelectorAll('.chapter-card');

            chapters.forEach(card => {
                const title = card.querySelector('.chapter-title').innerText.toLowerCase();
                if (title.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Copy Notes Functionality
    const copyBtns = document.querySelectorAll('.copy-btn');
    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Find the closest chapter content area
            const chapterCard = btn.closest('.chapter-card');
            const contentArea = chapterCard.querySelector('.chapter-content');
            
            // Get text content (removing excessive newlines)
            const textToCopy = contentArea.innerText.replace(/\n\s*\n/g, '\n\n');

            navigator.clipboard.writeText(textToCopy).then(() => {
                // Visual feedback
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="ph ph-check"></i> Copied!';
                btn.style.backgroundColor = '#10b981'; // Success green
                btn.style.color = 'white';
                btn.style.borderColor = '#10b981';

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style = ''; // Reset inline styles
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
                alert('Failed to copy notes.');
            });
        });
    });

});
