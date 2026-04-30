const electionData = {
    lessons: [
        {
            title: "Structure of Indian Democracy",
            icon: "ph-bank",
            content: `
                <h4>The Three Pillars</h4>
                <p>India is a Parliamentary Democracy with three main pillars: Legislature (makes laws), Executive (implements laws), and Judiciary (interprets laws).</p>
                <ul>
                    <li><strong>Lok Sabha (Lower House):</strong> Members are directly elected by the people. Total 543 seats.</li>
                    <li><strong>Rajya Sabha (Upper House):</strong> Members are elected by state legislative assemblies. Represents states.</li>
                </ul>
                <div class="booster-box">
                    <h5><i class="ph-fill ph-lightning"></i> Exam Booster</h5>
                    <p>Lok Sabha is more powerful in money matters. The Prime Minister must have a majority in the Lok Sabha.</p>
                </div>
            `
        },
        {
            title: "Election Commission of India (ECI)",
            icon: "ph-scales",
            content: `
                <h4>The Guardians of Democracy</h4>
                <p>The ECI is an autonomous constitutional authority responsible for administering election processes in India at national, state, and district levels.</p>
                <ul>
                    <li>Article 324 of the Constitution grants the ECI its powers.</li>
                    <li>Consists of a Chief Election Commissioner and two Election Commissioners.</li>
                </ul>
                <div class="booster-box">
                    <h5><i class="ph-fill ph-lightning"></i> Exam Booster</h5>
                    <p>ECI conducts elections for Lok Sabha, Rajya Sabha, State Assemblies, President, and Vice-President. <strong>NOT</strong> Panchayat elections (done by State Election Commissions).</p>
                </div>
            `
        },
        {
            title: "EVM & VVPAT",
            icon: "ph-desktop-tower",
            content: `
                <h4>Modern Voting Tech</h4>
                <p>Electronic Voting Machines (EVMs) replaced paper ballots to stop booth capturing and speed up counting.</p>
                <ul>
                    <li><strong>EVM:</strong> Consists of a Control Unit (with the polling officer) and a Balloting Unit (inside the voting compartment).</li>
                    <li><strong>VVPAT (Voter Verifiable Paper Audit Trail):</strong> Allows voters to verify that their vote was cast correctly. It prints a slip visible for 7 seconds.</li>
                </ul>
                <div class="booster-box">
                    <h5><i class="ph-fill ph-lightning"></i> Exam Booster</h5>
                    <p>First used entirely in the 2004 General Elections. VVPAT ensures transparency and resolves disputes.</p>
                </div>
            `
        }
    ],
    flashcards: [
        {
            q: "What is the minimum age to be a voter in India?",
            a: "18 Years (reduced from 21 years by the 61st Amendment Act, 1988)."
        },
        {
            q: "Which Article gives power to the Election Commission?",
            a: "Article 324 of the Indian Constitution."
        },
        {
            q: "What does VVPAT stand for?",
            a: "Voter Verifiable Paper Audit Trail."
        },
        {
            q: "Who conducts Panchayat and Municipal elections?",
            a: "State Election Commission (Not the ECI)."
        },
        {
            q: "What is the Model Code of Conduct (MCC)?",
            a: "A set of guidelines issued by ECI for political parties and candidates to ensure free and fair elections."
        },
        {
            q: "What is the Delimitation Commission?",
            a: "A body appointed by the President to redraw the boundaries of assembly and Lok Sabha constituencies based on a recent census."
        },
        {
            q: "What is the Anti-Defection Law (10th Schedule)?",
            a: "A law designed to prevent elected MLAs and MPs from changing their political parties after the election, ensuring stability."
        },
        {
            q: "What is NOTA?",
            a: "None Of The Above. It allows a voter to register a vote of rejection for all candidates in the election."
        }
    ],
    quiz: [
        {
            question: "Which body conducts the elections to the Lok Sabha?",
            options: [
                "Parliament of India",
                "Supreme Court",
                "Election Commission of India",
                "State Election Commissions"
            ],
            answer: 2
        },
        {
            question: "According to the Indian Constitution, what is the maximum gap allowed between two sessions of Parliament?",
            options: ["3 months", "6 months", "9 months", "1 year"],
            answer: 1
        },
        {
            question: "By which Constitutional Amendment was the voting age reduced from 21 to 18 years?",
            options: ["42nd Amendment", "44th Amendment", "61st Amendment", "73rd Amendment"],
            answer: 2
        },
        {
            question: "EVMs were first used across all polling stations in which General Election?",
            options: ["1999", "2004", "2009", "2014"],
            answer: 1
        },
        {
            question: "Who appoints the Chief Election Commissioner of India?",
            options: [
                "Chief Justice of India",
                "Prime Minister",
                "President of India",
                "Parliament"
            ],
            answer: 2
        },
        {
            question: "What is the purpose of the Delimitation Commission?",
            options: [
                "To appoint the Election Commissioners",
                "To redraw the boundaries of electoral constituencies",
                "To count the votes after polling",
                "To draft the Model Code of Conduct"
            ],
            answer: 1
        },
        {
            question: "Which schedule of the Indian Constitution contains the Anti-Defection Law?",
            options: [
                "8th Schedule",
                "9th Schedule",
                "10th Schedule",
                "11th Schedule"
            ],
            answer: 2
        },
        {
            question: "What is the minimum age requirement to become a member of the Lok Sabha?",
            options: [
                "18 years",
                "21 years",
                "25 years",
                "30 years"
            ],
            answer: 2
        }
    ],
    chatFlow: {
        start: {
            message: "Hello! I'm your Election Guide. I can walk you through the complete process of how an election happens in India, from start to finish. Ready to learn?",
            options: [
                { text: "Yes, let's start!", next: "notification" },
                { text: "Just give me a quick summary.", next: "summary" }
            ]
        },
        notification: {
            message: "Great! Step 1: **Notification of Election**.<br>The process begins when the President (for Lok Sabha) or Governor (for State Assembly) issues a notification calling upon voters to elect members. The ECI announces the schedule. What happens next?",
            options: [
                { text: "Candidates file nominations?", next: "nomination" },
                { text: "Voting starts immediately?", next: "wrong_nomination" }
            ]
        },
        wrong_nomination: {
            message: "Not quite! We need candidates first. Let's move to the next step.",
            options: [
                { text: "Okay, what's next?", next: "nomination" }
            ]
        },
        nomination: {
            message: "Step 2: **Filing Nominations**.<br>Candidates submit their nomination papers to the Returning Officer along with a security deposit. They must also declare their assets, criminal background, and educational qualifications (an affidavit).",
            options: [
                { text: "Who checks these papers?", next: "scrutiny" }
            ]
        },
        scrutiny: {
            message: "Step 3: **Scrutiny of Nominations**.<br>The Returning Officer checks the papers. If they are incomplete or fake, the nomination is rejected. Candidates are also given a few days to withdraw their names if they change their minds.",
            options: [
                { text: "Then the campaign begins?", next: "campaign" }
            ]
        },
        campaign: {
            message: "Step 4: **Election Campaign**.<br>Parties get about 2 weeks to campaign. The **Model Code of Conduct (MCC)** is in force, meaning the ruling party cannot misuse government machinery. Campaigning must stop 48 hours before polling begins.",
            options: [
                { text: "What happens on Polling Day?", next: "polling" }
            ]
        },
        polling: {
            message: "Step 5: **Polling Day**.<br>Voters go to the polling booth, show their ID (like Voter ID card), and press the button on the **EVM**. The **VVPAT** prints a slip to verify the vote. Indelible ink is applied to the finger.",
            options: [
                { text: "And then we count the votes!", next: "counting" }
            ]
        },
        counting: {
            message: "Step 6: **Counting of Votes & Declaration**.<br>On counting day, EVMs are opened under heavy security. The Returning Officer declares the winner. The party with the majority of seats forms the government!",
            options: [
                { text: "Thanks, I understand it now!", next: "end" },
                { text: "Can we review from the start?", next: "start" }
            ]
        },
        summary: {
            message: "Here is the quick flow: Notification → Filing Nominations → Scrutiny & Withdrawal → Campaigning → Polling Day → Counting & Results.",
            options: [
                { text: "Got it! Go to detailed steps.", next: "notification" },
                { text: "I'm good, thanks.", next: "end" }
            ]
        },
        end: {
            message: "Awesome! You are now an expert on the Indian election process. Feel free to explore the other tabs to test your knowledge.",
            options: []
        }
    }
};
