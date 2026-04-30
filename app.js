document.addEventListener('DOMContentLoaded', () => {
    // --- Navigation & Tabs ---
    const navItems = document.querySelectorAll('.nav-item');
    const tabPanes = document.querySelectorAll('.tab-pane');
    const pageTitle = document.getElementById('page-title');
    const pageSubtitle = document.getElementById('page-subtitle');

    const pageInfo = {
        'dashboard': { title: 'Dashboard', sub: 'Welcome to the Indian Election Learning Portal.' },
        'learn': { title: 'Learn Concepts', sub: 'Master the core concepts of the Indian Electoral System.' },
        'flashcards': { title: 'Flashcards', sub: 'Quick revision cards to boost your memory.' },
        'timeline': { title: 'Election Timeline', sub: 'Step-by-step visual process of an Indian Election.' },
        'quiz': { title: 'Mock Test', sub: 'Test your knowledge with these exam-booster questions.' }
    };

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all
            navItems.forEach(n => n.classList.remove('active'));
            tabPanes.forEach(t => t.classList.remove('active'));

            // Add active class to clicked
            item.classList.add('active');
            const tabId = item.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');

            // Update headers
            pageTitle.textContent = pageInfo[tabId].title;
            pageSubtitle.textContent = pageInfo[tabId].sub;
        });
    });

    // --- Populate Lessons ---
    const lessonsContainer = document.getElementById('lessons-container');
    electionData.lessons.forEach(lesson => {
        const card = document.createElement('div');
        card.className = 'lesson-card';
        card.innerHTML = `
            <div class="lesson-header">
                <i class="ph-duotone ${lesson.icon}"></i>
                <h3>${lesson.title}</h3>
            </div>
            <div class="lesson-content">
                ${lesson.content}
            </div>
        `;
        lessonsContainer.appendChild(card);
    });

    // --- Flashcards Logic ---
    const flashcardEl = document.getElementById('flashcard');
    const fcQuestion = document.getElementById('fc-question');
    const fcAnswer = document.getElementById('fc-answer');
    const btnPrev = document.getElementById('prev-card');
    const btnNext = document.getElementById('next-card');
    const cardCounter = document.getElementById('card-counter');
    
    let currentCardIndex = 0;

    function updateFlashcard() {
        const cardData = electionData.flashcards[currentCardIndex];
        // Flip back to front before changing content
        flashcardEl.classList.remove('flipped');
        
        // Small timeout to allow un-flip animation
        setTimeout(() => {
            fcQuestion.textContent = cardData.q;
            fcAnswer.textContent = cardData.a;
            cardCounter.textContent = `${currentCardIndex + 1} / ${electionData.flashcards.length}`;
            
            btnPrev.disabled = currentCardIndex === 0;
            btnNext.disabled = currentCardIndex === electionData.flashcards.length - 1;
        }, 150);
    }

    flashcardEl.addEventListener('click', () => {
        flashcardEl.classList.toggle('flipped');
    });

    btnPrev.addEventListener('click', () => {
        if (currentCardIndex > 0) {
            currentCardIndex--;
            updateFlashcard();
        }
    });

    btnNext.addEventListener('click', () => {
        if (currentCardIndex < electionData.flashcards.length - 1) {
            currentCardIndex++;
            updateFlashcard();
        }
    });

    // Initialize first card
    updateFlashcard();


    // --- Quiz Logic ---
    const quizContainer = document.getElementById('quiz-container');
    const quizResult = document.getElementById('quiz-result');
    const qText = document.getElementById('quiz-q-text');
    const qOptions = document.getElementById('quiz-options');
    const btnNextQuestion = document.getElementById('next-question');
    const quizProgress = document.getElementById('quiz-progress');
    const progressFill = document.getElementById('progress-fill');
    const finalScoreEl = document.getElementById('final-score');
    const quizFeedback = document.getElementById('quiz-feedback');
    const btnRestart = document.getElementById('restart-quiz');

    let currentQIndex = 0;
    let score = 0;
    let selectedOption = null;

    function loadQuestion() {
        const qData = electionData.quiz[currentQIndex];
        qText.textContent = qData.question;
        qOptions.innerHTML = '';
        selectedOption = null;
        btnNextQuestion.classList.add('hidden');
        
        quizProgress.textContent = `Question ${currentQIndex + 1} of ${electionData.quiz.length}`;
        progressFill.style.width = `${((currentQIndex) / electionData.quiz.length) * 100}%`;

        qData.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML = `<span>${String.fromCharCode(65 + index)}. ${opt}</span> <i class="ph ph-circle"></i>`;
            btn.onclick = () => selectOption(btn, index, qData.answer);
            qOptions.appendChild(btn);
        });
    }

    function selectOption(btn, selectedIdx, correctIdx) {
        if (selectedOption !== null) return; // Already answered
        
        selectedOption = selectedIdx;
        const allBtns = qOptions.querySelectorAll('.option-btn');
        allBtns.forEach(b => b.disabled = true);

        if (selectedIdx === correctIdx) {
            btn.classList.add('correct');
            btn.querySelector('i').className = 'ph-fill ph-check-circle';
            score++;
        } else {
            btn.classList.add('wrong');
            btn.querySelector('i').className = 'ph-fill ph-x-circle';
            // Show correct one
            allBtns[correctIdx].classList.add('correct');
            allBtns[correctIdx].querySelector('i').className = 'ph-fill ph-check-circle';
        }

        btnNextQuestion.classList.remove('hidden');
        if (currentQIndex === electionData.quiz.length - 1) {
            btnNextQuestion.textContent = 'See Results';
        }
    }

    btnNextQuestion.addEventListener('click', () => {
        currentQIndex++;
        if (currentQIndex < electionData.quiz.length) {
            loadQuestion();
        } else {
            showResults();
        }
    });

    function showResults() {
        quizContainer.classList.add('hidden');
        quizResult.classList.remove('hidden');
        
        progressFill.style.width = '100%';
        finalScoreEl.textContent = `${score}/${electionData.quiz.length}`;
        
        let feedback = "";
        const percentage = score / electionData.quiz.length;
        if (percentage === 1) feedback = "Perfect! You're ready for the UPSC exams!";
        else if (percentage >= 0.6) feedback = "Great job! You have a solid understanding of the election system.";
        else feedback = "Good try! Review the Learn Concepts tab and try again.";
        
        quizFeedback.textContent = feedback;
    }

    btnRestart.addEventListener('click', () => {
        currentQIndex = 0;
        score = 0;
        quizContainer.classList.remove('hidden');
        quizResult.classList.add('hidden');
        btnNextQuestion.textContent = 'Next Question';
        loadQuestion();
    });

    // Initialize first question
    loadQuestion();

    // --- Floating Chatbot Logic ---
    const chatbotWidget = document.getElementById('chatbot-widget');
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const closeChatbotBtn = document.getElementById('close-chatbot');
    const widgetChatHistory = document.getElementById('widget-chat-history');
    const widgetChatOptions = document.getElementById('widget-chat-options');

    // Toggle Chatbot
        chatbotToggle.addEventListener('click', () => {
            chatbotWidget.classList.add('active');
            // Initialize if empty
            if (widgetChatHistory.children.length === 0 && electionData.chatFlow && electionData.chatFlow.start) {
                loadWidgetChatNode('start');
            }
        });

    if (closeChatbotBtn) {
        closeChatbotBtn.addEventListener('click', () => {
            chatbotWidget.classList.remove('active');
        });
    }

    function appendWidgetMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-message ${sender}`;
        msgDiv.innerHTML = text;
        widgetChatHistory.appendChild(msgDiv);
        widgetChatHistory.scrollTop = widgetChatHistory.scrollHeight;
    }

    function renderWidgetChatOptions(options) {
        widgetChatOptions.innerHTML = '';
        if (!options || options.length === 0) return;

        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'chat-option-btn';
            btn.textContent = opt.text;
            btn.onclick = () => {
                appendWidgetMessage(opt.text, 'user');
                widgetChatOptions.innerHTML = ''; // hide options while typing
                setTimeout(() => {
                    loadWidgetChatNode(opt.next);
                }, 600);
            };
            widgetChatOptions.appendChild(btn);
        });
    }

    function loadWidgetChatNode(nodeId) {
        const node = electionData.chatFlow[nodeId];
        if (node) {
            appendWidgetMessage(node.message, 'bot');
            renderWidgetChatOptions(node.options);
        }
    }

});
