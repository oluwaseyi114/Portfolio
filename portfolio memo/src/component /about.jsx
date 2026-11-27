import React from 'react';

const About = () => {
  const skills = ['JavaScript', 'React', 'HTML/CSS', 'Node.js', 'Git'];

  return (
    <section id="about" >
      <div >
        <h2 >About Me & My Code</h2>
        
        <p >
          Hi! Im oluwaseyi passionate developer focused on building clean, responsive, and user-friendly web applications. I enjoy turning complex problems into simple, efficient code.
        </p>

        <p >
          Whether Im crafting interactive user interfaces or structuring backend logic, my goal is to write maintainable software that delivers a great experience.
        </p>

        <h3 style={styles.subheading}>Tech Stack</h3>
        <ul style={styles.skillList}>
          {skills.map((skill, index) => (
            <li key={index} style={styles.skillBadge}>
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
