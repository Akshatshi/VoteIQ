# VoteIQ 🗳️

**VoteIQ** is a highly interactive, responsive web application designed as an educational tutor for the Indian Election System. It transforms complex civics topics into engaging, digestible content using modern web technologies.

## 🚀 Live Demo
**URL:** [https://voteiq-753688558608.us-central1.run.app](https://voteiq-753688558608.us-central1.run.app)

---

## ✨ Features

- **📊 Dashboard**: Real-time stats and high-level overview of the Indian electoral landscape.
- **📚 Learn Concepts**: Structured lessons on the pillars of democracy, ECI, and voting technology.
- **🗂️ Flashcards**: 3D-flip cards for quick revision of important articles and facts.
- **⏳ Process Timeline**: A visual, step-by-step walkthrough of the election cycle.
- **📝 Mock Test**: Instant feedback quiz to test your knowledge.
- **🤖 Floating Chat Assistant**: A responsive AI-style guide that explains the election process conversationally.

---

## 🛠️ Tech Stack

- **Frontend**: Vanilla HTML5, CSS3 (with custom animations), and JavaScript.
- **Icons**: [Phosphor Icons](https://phosphoricons.com/).
- **Deployment**: Google Cloud Run (Containerized with Nginx).
- **Design**: Mobile-first, vibrant light theme with premium micro-interactions.

---

## 📐 Architecture Diagram

```mermaid
graph TD
    A[User Browser] --> B{Navigation}
    B --> C[Dashboard]
    B --> D[Learn Concepts]
    B --> E[Flashcards]
    B --> F[Timeline]
    B --> G[Mock Test]
    
    A --> H[Floating Chat Widget]
    H --> I[Election Process Flow]
    
    subgraph "Deployment"
    J[Dockerfile] --> K[Google Cloud Build]
    K --> L[Artifact Registry]
    L --> M[Google Cloud Run]
    end
```

---

## 🚦 How to Run Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Akshatshi/VoteIQ.git
   cd VoteIQ
   ```

2. **Open in Browser**:
   Simply open `index.html` in any modern web browser.

---

## 🐳 Running with Docker

1. **Build the image**:
   ```bash
   docker build -t voteiq .
   ```

2. **Run the container**:
   ```bash
   docker run -p 8080:8080 voteiq
   ```
   The app will be available at `http://localhost:8080`.

---

## 📜 License
This project is for educational purposes and covers topics related to the Indian Constitution and Election Commission of India.
