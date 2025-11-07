import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div>
      <div className="cs-height_150 cs-height_lg_80"></div>
      <div className="container">
        <h1>About Us</h1>
        <p>About page content will be added here...</p>
        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
};

export default About;

