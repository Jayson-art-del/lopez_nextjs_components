import styles from './SkillsList.module.css';

export default function SkillsList() {
  const skills = ["Java", "C#", "Javascript"];

  return (
    <div className={styles.skillsContainer}>
      <h2 className={styles.skillsTitle}>Skills</h2>
      <ul className={styles.skillsList}>
        {skills.map((skill, index) => (
          <li key={index} className={styles.skillItem}>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}