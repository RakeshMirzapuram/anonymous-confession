import { useNavigate } from "react-router-dom";

function About() {
    const navgiate = useNavigate();
    const handleChange = ()=>{
        navgiate("/post")
    }
  return (
    <div className="container mx-auto p-6">
      {/* Title */}
      <h1 className="text-3xl font-bold text-center mb-[20px]">
        🙌 About This App 🙌
      </h1>

      {/* Intro */}
      <section className="mb-[20px]">
        <h2 className="text-xl font-semibold mb-2">🤔 What is this App?</h2>
        <p className="text-gray-700">
          This is an <strong>Anonymous College Confessions</strong> app 🎭
          where students can share their thoughts, secrets, and experiences
          freely without revealing their identity 🔐.
        </p>
      </section>

      {/* How it Works */}
      <section className="mb-[20px]">
        <h2 className="text-xl font-semibold mb-2">⚡ How it Works?</h2>
        <ul className="list-disc ml-6 text-gray-700">
          <li>📝 Post any confession or thought anonymously.</li>
          <li>👀 Read what other students are sharing.</li>
          <li>🙅 No personal details required.</li>
          <li>✅ Completely safe and secure.</li>
        </ul>
      </section>

      {/* Why Safe */}
      <section className="mb-[20px]">
        <h2 className="text-xl font-semibold mb-2">🛡️ Why is it Safe?</h2>
        <p className="text-gray-700">
          We do not collect or store your personal identity 🕵️. 
          Every post is anonymous, and our system ensures your privacy 
          is always protected 🔒.
        </p>
      </section>

      {/* Guidelines */}
      <section className="mb-[20px]">
        <h2 className="text-xl font-semibold mb-2">📌 Community Guidelines</h2>
        <ul className="list-disc ml-6 text-gray-700">
          <li>🤝 Respect others’ feelings.</li>
          <li>🚫 No hate speech, harassment, or offensive language.</li>
          <li>✨ Use the app responsibly and spread positivity.</li>
        </ul>
      </section>

      {/* CTA */}
      <section className="text-center mb-[20px]">
        <button className="bg-blue-600 text-black px-6 py-2 rounded-lg hover:bg-blue-700" onClick={handleChange}>
          🚀 Start Confessing Now!
        </button>
      </section>
    </div>
  );
}

export default About;
