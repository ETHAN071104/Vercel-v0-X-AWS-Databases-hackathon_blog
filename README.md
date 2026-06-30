🧠 PACE Blog — Hackathon Case Study Website

PACE is an AI-powered quiz platform built for the Vercel v0 x AWS Databases Hackathon.

This repository contains the public blog / case study webpage for PACE.
Instead of writing a long plain report, this blog was designed as a polished visual story to explain the product idea, features, technical flow, challenges, and lessons learned.

This piece of content was created for the purpose of entering the Vercel v0 x AWS Databases Hackathon.

🌐 Live Links

📖 Blog / Case Study
[https://vercel-v0-x-aws-databases-hackathon-ten.vercel.app/](https://vercel-v0-x-aws-databases-hackathon-ten.vercel.app)

🚀 Live App
[https://hackathon-six-wine-81.vercel.app/](https://vercel-v0-x-aws-databases-hackathon.vercel.app/)

🎥 Demo Video
[Add your YouTube link here](https://youtu.be/M5uyjg1bINo)

📸 Preview

<img width="1904" height="943" alt="Screenshot 2026-06-30 032853" src="https://github.com/user-attachments/assets/78351cde-ddec-41de-9b97-ce9047a8de01" />

<img width="425" height="281" alt="Screenshot 2026-06-30 033053" src="https://github.com/user-attachments/assets/2983f183-d70b-4e50-9b13-55d377112a5e" />

✨ What is PACE?

PACE is an AI-powered quiz platform designed to help teachers create quizzes faster and help students join classroom quizzes more easily.

The core product flow is simple:

PDF in. AI quiz out. Students join with code.

PACE helps teachers turn learning materials into AI-generated quizzes, verify users through Gmail, and let students join the correct quiz using a unique quiz code.

💡 Why We Built This Blog

For the hackathon submission, we wanted to create more than just a demo link.

This blog explains:

Why we built PACE
What classroom problem we wanted to solve
How the product flow works
How Vercel and AWS Databases were used
What challenges we faced during development
What we learned from building the MVP

The goal is to help hackathon judges, builders, students, and recruiters understand the project quickly.

🔑 Key Features
📄 AI PDF-to-Quiz

Teachers can use built-in AI to read PDF content and generate quiz questions.

✅ Gmail Verification

PACE includes valid Gmail checking and Gmail verification to make classroom access more trustworthy.

🍪 30-Day Login Session

Users can stay logged in for up to 30 days, reducing repeated password friction.

🔐 Unique Quiz Code

Each quiz generates a unique code so students can join the correct quiz easily.

👩‍🏫 Teacher and Student Roles

The product separates teacher and student flows to keep the classroom experience simple.

🧭 Classroom-Ready Flow

PACE focuses on one clear MVP flow: teacher materials go in, AI quiz comes out, and students join with a code.

🛠️ How We Used Vercel and AWS Databases

PACE was built around a web-first classroom experience.

Vercel was used to deploy the frontend experience and make the project easy to access publicly.

AWS Databases were used to support the core product data flow, including:

User accounts
Gmail verification state
Quiz data
Generated quiz questions
Unique quiz codes

The database layer connects the teacher flow and student flow:

Teacher creates quiz
        ↓
Quiz data is stored
        ↓
Unique quiz code is generated
        ↓
Student enters the code
        ↓
Correct quiz is retrieved

This keeps the classroom experience simple while still supporting the main product logic.

🧩 Blog Sections

The blog webpage includes:

Hero section
Product story
Problem and solution
Feature overview
How it works
Technical architecture
Hackathon challenges
Lessons learned
Future improvements
🖼️ Screenshots

<img width="1904" height="943" alt="Screenshot 2026-06-30 032853" src="https://github.com/user-attachments/assets/f5a18b60-30f0-49d6-8dc8-01b1359e5df0" />

<img width="1906" height="1016" alt="Screenshot 2026-06-30 011003" src="https://github.com/user-attachments/assets/f78f507b-8bf8-4726-8dd5-17a86461648e" />

<img width="1906" height="1051" alt="Screenshot 2026-06-30 022035" src="https://github.com/user-attachments/assets/7fe7a44b-da86-4b7b-a112-e8945e4b2467" />

<img width="1356" height="464" alt="Screenshot 2026-06-30 022059" src="https://github.com/user-attachments/assets/f7eb4ddf-03c7-4324-8794-97230edb868f" />

<img width="1904" height="706" alt="Screenshot 2026-06-30 032929" src="https://github.com/user-attachments/assets/c9d99640-d61b-4388-81c3-d3226f4554a2" />



💻 Main Project Repository
Add your app GitHub repository link here

🧠 What I Learned

Building PACE taught us that a useful education product is not just about adding more features.

A good MVP needs a clear flow.

For teachers, speed matters.
For students, simplicity matters.
For builders, focus matters.

The hardest part was not only building the features, but deciding what not to build.

PACE is not just a quiz app.
It is a small step toward faster quiz creation, simpler classroom access, and more thoughtful teaching.

🌱 Future Improvements

Possible future improvements include:

Editable AI-generated questions
Student performance analytics
Difficulty control
Weakness detection
Exportable teacher reports
Support for PPT and DOCX files
📌 Note

This repository is focused on the blog / case study webpage for PACE.
The main app repository can be linked above once available.

📄 License

This project was created for hackathon and learning purposes.              
