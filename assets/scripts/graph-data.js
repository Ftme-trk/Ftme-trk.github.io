const portfolio = {
  title: "mehrgan",
  image: "assets/images/mehrgan-avatar.png",
  description: "Explore my work in applied AI, research, and backend development.",
  children: [
    {
      title: "Contact",
      description: "Get in touch by email or Telegram, or find me on GitHub and LinkedIn.",
      children: [
        {
          title: "Email",
          image: "assets/icons/email-icon.svg",
          description: "mehrgan.torkamanii@gmail.com",
          url: "mailto:mehrgan.torkamanii@gmail.com",
          linkLabel: "Send an email",
        },
        {
          title: "Telegram",
          image: "assets/icons/telegram-icon.svg",
          description: "@MHRGN7",
          url: "https://t.me/MHRGN7",
          linkLabel: "Open Telegram",
        },
        {
          title: "GitHub",
          image: "assets/icons/github-icon.svg",
          description: "Find my repositories and projects on GitHub.",
          url: "https://github.com/mhrgn-trk",
          linkLabel: "View GitHub profile",
        },
        {
          title: "LinkedIn",
          image: "assets/icons/linkedin-icon.svg",
          description: "Connect with me on LinkedIn.",
          url: "https://www.linkedin.com/in/mehrgan-torkamani-a0900444a",
          linkLabel: "View LinkedIn profile",
        },
      ],
    },
    {
      title: "AI",
      description: "Applied AI projects in agents, machine learning, document retrieval, and computer vision.",
      children: [
        {
          title: "AI Agents",
          description: "AI assistants that use tools to answer questions with business data.",
          children: [
            {
              title: "CRM Agent",
              description: "Ask a question about company CRM data in plain language. The agent uses tool calling to select the appropriate API, retrieve data from the company database, and present the result to the user.",
            },
          ],
        },
        {
          title: "ML",
          description: "Machine learning projects for prediction and data analysis.",
          children: [
            {
              title: "House Price Prediction",
              description: "A machine learning project that estimates residential property prices.",
              // Twemoji by Twitter and other contributors, CC BY 4.0.
              image: "assets/icons/house-emoji.svg",
            },
          ],
        },
        {
          title: "Bachelor’s Final Project",
          image: "assets/images/hakim-sabzevari-university.png",
          description: "My undergraduate final project at Hakim Sabzevari University explores local document indexing and retrieval with SmartRAG.",
          subtitle: "",
          children: [
            {
              title: "SmartRAG",
              description: "A local document assistant built with Python, Streamlit, and ChromaDB for indexing documents and exploring their contents.",
              url: "https://github.com/mhrgn-trk/SmartRAG",
            },
          ],
        },
        {
          title: "Research",
          // Twemoji by Twitter and other contributors, CC BY 4.0.
          image: "assets/icons/research-books.svg",
          description: "Research projects and supporting documents, including work on orange ripeness detection.",
          children: [
            {
              title: "Orange Ripeness Detection",
              // Photo by freestock.ca: https://commons.wikimedia.org/wiki/File:Orange_Fruit_Close-up.jpg
              image: "assets/images/ripe-orange.jpg",
              description: "A research project focused on distinguishing ripe oranges from unripe ones.",
              url: "https://github.com/mhrgn-trk/orange-ripeness-classifier",
            },
            {
              title: "Research Documents",
              description: "Research documents will appear here once they are published.",
            },
          ],
        },
      ],
    },
    {
      title: "Backend",
      description: "Python backend projects focused on API design, authentication, and reporting.",
      children: [
        {
          title: "FastAPI",
          image: "assets/icons/fastapi-logo.svg",
          description: "The Python web framework used for the Transaction Management API.",
          children: [
            {
              title: "Transaction Management API",
              description: "A FastAPI backend for recording expenses and income, with JWT authentication and spending reports.",
              url: "https://github.com/mhrgn-trk/biling-management-api-service",
            },
          ],
        },
      ],
    },
  ],
};
