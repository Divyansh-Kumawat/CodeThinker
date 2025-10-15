import React from 'react';

const About = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-3">About CodeThinker</h2>
      <p className="mb-3 text-gray-400">
        CodeThinker is an AI-powered code reviewer and helper. Paste your code on the left,
        choose a language, and use the buttons to:
      </p>
      <ul className="list-disc pl-5 mb-3 text-gray-400">
        <li>Review code: get a deep review, suggestions and identified issues.</li>
        <li>Fix code: list errors and produce a corrected version of your code.</li>
        <li>Optimize code: propose an optimal approach and provide an efficient implementation.</li>
      </ul>
      <p className="text-gray-400">
        It also supports light/dark themes and a Monaco editor for an improved editing experience.
        Use the theme icon in the navbar to toggle appearance.
      </p>
    </div>
  );
};

export default About;
