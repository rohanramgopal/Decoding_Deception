<div align="center">
  <img src="./public/poster.png" alt="Decoding Deception Poster" width="800"/>

  # 🧠 Decoding Deception
  **Enterprise NLP Fake Review Intelligence Dashboard**

  [![React](https://img.shields.io/badge/React-18.x-blue.svg?style=for-the-badge&logo=react)](https://reactjs.org/)
  [![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688.svg?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC.svg?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
  [![Python](https://img.shields.io/badge/Python-3.9+-FFD43B.svg?style=for-the-badge&logo=python&logoColor=blue)](https://python.org/)
  [![Recharts](https://img.shields.io/badge/Recharts-Data_Viz-FF647F.svg?style=for-the-badge)](https://recharts.org/)

  <p align="center">
    A fully deployable, full-stack machine learning web application designed to detect, analyze, and visualize deceptive reviews across multiple languages (English & Hindi) in real-time.
  </p>
</div>

---

## ✨ Premium Features

- **🔴 Live NLP Analysis Engine**: Real-time text processing using Python-based heuristic scoring (sentiment polarity, subjectivity, structure analysis).
- **🌐 Multilingual Support**: Automatically detects and processes English and Hindi text using zero-shot language detection.
- **📊 Enterprise Data Visualization**: Features highly interactive, glowing charts built with Recharts, including timeline anomaly detection and Donut ratio analysis.
- **💅 Glassmorphism UI/UX**: A dark-mode-first, Apple-level sleek interface featuring deep mesh gradients and frosted glass panels.
- **⚡ Full-Stack Concurrency**: Runs the React Vite frontend and FastAPI Python backend concurrently for seamless development and deployment.

## 🏗️ Architecture

```mermaid
graph LR
    A[React Dashboard] -->|POST /analyze| B(FastAPI Backend)
    B --> C{Language Detection}
    C -->|English / Hindi| D[TextBlob / NLTK Pipeline]
    D --> E[Sentiment Polarity]
    D --> F[Subjectivity Scoring]
    E & F --> G[Deception Confidence Score]
    G -->|JSON Response| A
```

## 🚀 Quick Start Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/decoding-deception.git
   cd "decoding-deception"
   ```

2. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   pip install -r requirements.txt
   cd ..
   ```

4. **Launch the Full Stack System**
   Starts both the Vite Frontend and the Uvicorn/FastAPI backend concurrently.
   ```bash
   npm run dev:all
   ```

## 💻 Tech Stack Highlights
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Recharts, Lucide Icons.
- **Backend**: Python, FastAPI, Uvicorn, NLTK, TextBlob, LangDetect.

## 🛡️ Security & Performance
- Stateless NLP processing ensures zero data-leakage during analysis.
- Built-in CORS middleware configured for secure cross-origin dashboard requests.
- Optimized CSS Grid layouts ensure 60fps rendering even with heavy interactive chart animations.

---
<div align="center">
  <i>Developed to showcase production-grade AI integration and premium web aesthetics.</i>
</div>
