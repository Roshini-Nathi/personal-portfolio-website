const projects = [
  {
    title: "Team Availability Tracker",
    description: "Track employee availability in real time.",
    tech: "HTML, CSS, JavaScript, Node.js",
    github: "https://github.com/yourusername/team-availability-tracker"
  },
  {
    title: "Quote Generator",
    description: "Random quote generator application.",
    tech: "HTML, CSS, JavaScript",
    github: "https://github.com/yourusername/quote-generator"
  },
  {
    title: "Coffee Rating App",
    description: "Vote and rate coffee types.",
    tech: "React, Node.js",
    github: "https://github.com/yourusername/coffee-rating-app"
  },
  {
    title: "Smart Energy Saving System",
    description: "AI-powered energy monitoring and prediction.",
    tech: "Python, Streamlit, AI",
    github: "https://github.com/yourusername/smart-energy"
  }
];

const projectList = document.getElementById("projectList");

projects.forEach(project => {
  projectList.innerHTML += `
    <div class="card">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <p><strong>Tech:</strong> ${project.tech}</p>
      <a href="${project.github}" target="_blank">GitHub</a>
    </div>
  `;
});

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  document.getElementById("result").innerText =
    "Message sent successfully!";

  this.reset();
});