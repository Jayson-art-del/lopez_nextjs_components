import styles from './ProfileCard.module.css';

export default function ProfileCard() {
  return (
    <div className={styles.card}>
      <img 
        src="profile_picture.jfif" 
        alt="Profile" 
        className={styles.image}
      />
      <div className={styles.content}>
        <h2 className={styles.name}>Jayson Lopez</h2>
        <p className={styles.age}>Age: 21</p>
        <p className={styles.description}>
          Hi, I’m Jayson S. Lopez. I’m studying Information Technology and I’m interested in web development.
          I know the basics of HTML, CSS, and JavaScript, and I’m also learning Next.js to create modern web applications.
          My goal is to improve my skills and become a good web developer.
        </p>
      </div>
    </div>
  );
}