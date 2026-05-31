        function handleTimelineClick(element) {
            // Wenn das Element noch NICHT gedreht ist, drehe es um (1. Klick)
            if (!element.classList.contains('is-flipped')) {
                element.classList.add('is-flipped');
            } 
            // Wenn es bereits gedreht ist, schiebe es weg (2. Klick)
            else {
                element.classList.add('zk-removed');
                checkIfAllTimelineItemsRemoved();
            }
        }

        function checkIfAllTimelineItemsRemoved() {
            const remainingItems = document.querySelectorAll('#zk-timeline-stack .zk-timeline-item:not(.zk-removed)');

            if (remainingItems.length === 0) {
                setTimeout(() => {
                    document.getElementById('zk-timeline-restart-container').style.display = 'block';
                }, 600);
            }
        }

        function resetTimeline() {
            const removedItems = document.querySelectorAll('#zk-timeline-stack .zk-timeline-item');

            removedItems.forEach(item => {
                // Entfernen der Klassen bringt die Karten zurück und dreht sie wieder auf die Vorderseite
                item.classList.remove('zk-removed');
                item.classList.remove('is-flipped');
            });

            document.getElementById('zk-timeline-restart-container').style.display = 'none';
        }

        const quizData = [
            { question: "In welchem Jahr wurde unsere Backstube gegründet?", options: ["1895", "1905", "1920"], answer: 1 },
            { question: "Welche dieser Zutaten gehört NICHT in unseren klassischen Brezelteig?", options: ["Mehl", "Hefe", "Backpulver"], answer: 2 },
            { question: "In welchem Jahrzehnt haben wir unser gemütliches Café eröffnet?", options: ["1960er", "1980er", "2000er"], answer: 1 },
            { question: "Wo befindet sich unsere traditionsreiche Backstube?", options: ["Köln", "Düsseldorf", "Bergheim"], answer: 2 },
            { question: "Wie nennt man das traditionelle Eintauchen der Brezel vor dem Backen?", options: ["Baden", "Belaugen", "Glasieren"], answer: 1 }
        ];

        let currentQuestion = 0;
        let score = 0;

        function loadQuiz() {
            const container = document.getElementById('quiz-container');
            if (!container) return;

            if (currentQuestion >= quizData.length) {
                showResult(container);
                return;
            }

            const q = quizData[currentQuestion];

            let html = `<div class="zk-quiz-progress">Frage ${currentQuestion + 1} von ${quizData.length}</div>`;
            html += `<div class="zk-quiz-question">${q.question}</div>`;
            html += `<div class="zk-quiz-options">`;

            q.options.forEach((opt, index) => {
                html += `<button class="zk-quiz-btn" onclick="checkAnswer(${index})">${opt}</button>`;
            });

            html += `</div>`;
            container.innerHTML = html;
        }

        function checkAnswer(selectedIndex) {
            if (selectedIndex === quizData[currentQuestion].answer) {
                score++;
            }

            currentQuestion++;
            loadQuiz();
        }

        function showResult(container) {
            if (score === quizData.length) {
                container.innerHTML = `
        <h3>🎉 Herzlichen Glückwunsch!</h3>
        <p>Du hast alle Fragen richtig beantwortet.</p>
        <p>Hier ist dein Gutschein-Code:</p>
        <div class="zk-voucher-box">
          <div class="zk-voucher-code">ZUCKERKRUEMEL-5EUR</div>
        </div>
        <p style="margin-top:15px; color:#555;">Einlösbar für Kaffee, Kuchen oder frische Backwaren.</p>
      `;
            } else {
                container.innerHTML = `
        <h3>Gut! ${score} von ${quizData.length}</h3>
        <p>Versuche es noch einmal und sichere dir mit voller Punktzahl deinen 5 € Gutschein.</p>
        <button class="zk-career-btn" onclick="resetQuiz()">Nochmal</button>
      `;
            }
        }

        function resetQuiz() {
            currentQuestion = 0;
            score = 0;
            loadQuiz();
        }

        document.addEventListener("DOMContentLoaded", loadQuiz);