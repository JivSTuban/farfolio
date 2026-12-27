# Jiv Tuban's Portfolio

Welcome to my portfolio! This project showcases my skills, projects, and experience as a web developer. The portfolio is built using modern web technologies and includes interactive elements to provide a dynamic user experience.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## Features

- **Work first:** real product screens and results on the first screen.
- **CV:** opens at `/resume`, with a PDF download.
- **Contact form:** sends an email through EmailJS.

## Technologies Used

React, Vite, Tailwind CSS and EmailJS. Design notes: `docs/design/DIRECTION.md`.

## Installation

To run this project locally, follow these steps:

1. **Clone the repository:**

   ```bash
   git clone https://github.com/JivSTuban/portfolio.git
   cd portfolio
    ```
2. **Install dependencies:**

    ```bash
    npm install
    ```

3. **Set up environment variables:**

    Create a .env file in the root directory and add your EmailJS credentials:
    ```bash
    VITE_APP_EMAILJS_SERVICE_ID=your_service_id
    VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
    VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
    ```
4. **Run the development server:**

    ```bash
    npm run dev
    ```
    The app will be available at http://localhost:5173.

## Usage
#### Navigate: 
Use the navigation bar to explore different sections of the portfolio.
#### View Projects: 
Click on "Check Project" to view more details about each project.
#### Contact: 
Use the contact form to send me a message.
#### Download CV: 
Click the "Download CV" button to download my CV.

## Project Structure
```
src/
├── Root.jsx        # "/" is the site, "/resume" is the CV dialog
├── App.jsx         # Section order
├── sections/       # Navbar, Hero, Work, Results, About, Contact, Footer
├── components/     # Receipt, CV and its dialog
├── constants/      # Navigation and work scenes
└── data/profile.js # Everything that comes from the resume
public/work/        # Captures of the live products
```

## Contributing
Contributions are welcome! If you have any suggestions or improvements, feel free to create an issue or submit a pull request.

## License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.