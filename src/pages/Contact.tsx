import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [result, setResult] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult('Please wait...');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'YOUR_ACCESS_KEY', // Replace with your Web3Forms access key
          ...formData,
        }),
      });

      const json = await response.json();
      if (response.status === 200) {
        setResult(json.message);
      } else {
        setResult(json.message);
      }
    } catch (error) {
      console.log(error);
      setResult('Something went wrong!');
    } finally {
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => {
        setResult('');
      }, 5000);
    }
  };

  return (
    <div>
      <div className="cs-height_150 cs-height_lg_80"></div>
      <div className="container">
        <h1>Contact Us</h1>
        <form id="cs-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <textarea
            placeholder="Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            required
          ></textarea>
          <button type="submit">Submit</button>
        </form>
        {result && <div id="cs-result">{result}</div>}
      </div>
    </div>
  );
};

export default Contact;

