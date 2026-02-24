import React, { useState } from 'react';

// Your data array (Fixed details for Passion/Attitude)
export const skillList = [
  {
    thing: 'Being on Time',
    detail: 'Many people have a habit of being late to meetings, work and appointments. For most people, time is money and they hate for their time to be wasted. Being on time takes zero talent and shows discipline. It gives a good first impression.',
    url: 'https://www.shutterstock.com/image-illustration/background-concept-wordcloud-illustration-punctuality-260nw-307867796.jpg',
    alt: 'Being on Time'
  }, 
  {
    thing: 'Work Ethic',
    detail: 'Cutting corners may seem like the easy way out but it always leads to dead-ends. Doing your work with honesty and dedication will take you to new heights. Take pride in the quality of the work you’re doing.',
    url: 'https://i0.wp.com/plopdo.com/wp-content/uploads/2020/02/Work-Ethics.jpg',
    alt: 'Work Ethic'
  }, 
  {
    thing: 'Effort',
    detail: 'Give your everything when you do something. You shouldn’t regret afterwards that you didn’t make enough effort to make things happen. Always do your best.',
    url: 'https://thumbs.dreamstime.com/z/hardwork-effort-word-cloud-collection-key-terms-related-to-perseverance-dedication-discipline-motivation-achieving-360534212.jpg',
    alt: 'Effort'
  }, 
  {
    thing: 'Body Language',
    detail: 'Your body language speaks volumes about you. Be aware of your body language and make sure it is saying the message you want to communicate.',
    url: 'https://www.shutterstock.com/image-illustration/body-language-word-cloud-concept-600w-589871540.jpg',
    alt: 'Body Language'
  }, 
  {
    thing: 'Energy',
    detail: 'There can be days in which our energy levels are low, we don’t feel motivated and we don’t want to get out bed. Never go by feelings. Stay focused. Focus on your goals.',
    url: 'https://st2.depositphotos.com/4428871/6687/v/950/depositphotos_66873491-stock-illustration-energy-word-cloud.jpg',
    alt: 'Energy'
  }, 
  {
    thing: 'Passion',
    detail: 'The enthusiasm you show when you are passionate about something is easily noticeable and can rub off on others. It gives you the ability to endure in times when things may not be going your way.',
    url: 'https://thumbs.dreamstime.com/b/word-cloud-passion-concept-332679466.jpg',
    alt: 'Passion'
  }, 
  {
    thing: 'Attitude',
    detail: 'A positive attitude is a choice. It affects how you respond to challenges and how others perceive your presence in a team environment.',
    url: 'https://c8.alamy.com/comp/K95HF8/positive-attitude-word-cloud-K95HF8.jpg',
    alt: 'Attitude'
  }, 
  {
    thing: 'Being Coachable',
    detail: 'Be always open to learning. You can never know everything. To increase your chances of success, you need to be a continuous learner.',
    url: 'https://c8.alamy.com/comp/K1F83D/training-word-cloud-concept-on-white-K1F83D.jpg',
    alt: 'Being Coachable'
  }, 
  {
    thing: 'Doing Extra',
    detail: 'Doing something extra will not cost you much but it will definitely add a lot to your character and make you stand above the crowd.',
    url: 'https://www.shutterstock.com/shutterstock/photos/369296624/display_1500/stock-vector-expectations-word-cloud-concept-vector-illustration-369296624.jpg',
    alt: 'Doing Extra'
  }, 
  {
    thing: 'Being Prepared',
    detail: '“Failing to plan is planning to fail”. Always be prepared, formulate a plan before you do something. Being prepared reduces significant amount of possibilities of failure.',
    url: 'https://www.shutterstock.com/image-illustration/be-prepared-word-cloud-concept-260nw-512209684.jpg',
    alt: 'Being Prepared'
  }
];

export default function App() {
  const [index, setIndex] = useState(0);

  // Logic to handle button clicks
  const handleNext = () => {
    if (index < skillList.length - 1) {
      setIndex(index + 1);
    } else {
      setIndex(0); // Reset to beginning if at the end
    }
  };

  const handleBack = () => {
    if (index > 0) {
      setIndex(index - 1);
    } else {
      setIndex(skillList.length - 1); // Go to end if at the beginning
    }
  };

  const skill = skillList[index];

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.header}>10 Things that Require Zero Talent</h1>
        <p style={styles.author}>by Juan Dela Cruz</p>
        
        <img 
          src={skill.url} 
          alt={skill.alt} 
          style={styles.image} 
        />

        <div style={styles.content}>
          <h2 style={styles.title}>{skill.thing}</h2>
          <p style={styles.detail}>{skill.detail}</p>
        </div>

        <div style={styles.buttonGroup}>
          <button onClick={handleBack} style={styles.button}>BACK</button>
          <button onClick={handleNext} style={styles.button}>NEXT</button>
        </div>
      </div>
    </div>
  );
}

// Inline CSS to match your image layout
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f0f2f5',
    padding: '20px'
  },
  card: {
    backgroundColor: '#fff',
    width: '100%',
    maxWidth: '600px',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif'
  },
  header: {
    fontSize: '24px',
    margin: '0',
    color: '#333'
  },
  author: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '20px'
  },
  image: {
    width: '100%',
    height: 'auto',
    borderRadius: '4px',
    marginBottom: '20px'
  },
  title: {
    fontSize: '22px',
    marginBottom: '10px'
  },
  detail: {
    fontSize: '16px',
    lineHeight: '1.5',
    color: '#555',
    marginBottom: '30px'
  },
  buttonGroup: {
    display: 'flex',
    gap: '15px'
  },
  button: {
    backgroundColor: '#1976d2',
    color: 'white',
    border: 'none',
    padding: '10px 25px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px'
  }
};