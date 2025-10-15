import React, { useState, useEffect } from 'react'
import "./App.css"
import Navbar from './components/Navbar'
import About from './components/About'
import Editor from '@monaco-editor/react';
import Select from 'react-select';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown'
import RingLoader from "react-spinners/RingLoader";

const App = () => {
  const options = [
    { value: 'javascript', label: 'JavaScript' },
    { value: 'python', label: 'Python' },
    { value: 'java', label: 'Java' },
    { value: 'csharp', label: 'C#' },
    { value: 'cpp', label: 'C++' },
    { value: 'php', label: 'PHP' },
    { value: 'ruby', label: 'Ruby' },
    { value: 'go', label: 'Go' },
    { value: 'swift', label: 'Swift' },
    { value: 'kotlin', label: 'Kotlin' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'rust', label: 'Rust' },
    { value: 'dart', label: 'Dart' },
    { value: 'scala', label: 'Scala' },
    { value: 'perl', label: 'Perl' },
    { value: 'haskell', label: 'Haskell' },
    { value: 'elixir', label: 'Elixir' },
    { value: 'r', label: 'R' },
    { value: 'matlab', label: 'MATLAB' },
    { value: 'bash', label: 'Bash' }
  ];

  const [selectedOption, setSelectedOption] = useState(options[0]);

  const customStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: '#18181b', // dark background (similar to bg-zinc-900)
      borderColor: '#3f3f46',
      color: '#fff',
      width: "100%"
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: '#18181b', // dropdown bg
      color: '#fff',
      width: "100%"
    }),
    singleValue: (provided) => ({
      ...provided,
      color: '#fff',  // selected option text
      width: "100%"
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? '#27272a' : '#18181b',  // hover effect
      color: '#fff',
      cursor: 'pointer',
      // width: "30%"
    }),
    input: (provided) => ({
      ...provided,
      color: '#fff',
      width: "100%"
    }),
    placeholder: (provided) => ({
      ...provided,
      color: '#a1a1aa',  // placeholder text color
      width: "100%"
    }),
  };

  const [code, setCode] = useState("");

  // theme state (persisted)
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || 'dark' } catch { return 'dark' }
  });

  // simple client-side route: 'home' | 'about'
  const [route, setRoute] = useState('home');

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.classList.remove('light', 'dark');
      document.body.classList.add(theme);
    }
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme]);

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

  const ai = new GoogleGenAI({ apiKey: "AIzaSyBlzkt-jWEdihBIQLtjIlayvH5YEyf03fg" }); // replace "YOUR_API_KEY" with you api key
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  // Generate a detailed list of errors and a corrected version of the user's code.
  async function fixingCode() {
    // clear previous response and set loading
    setResponse("");
    setLoading(true);
    try {
      const aiResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are an expert software developer and code fixer.
First, analyze the following ${selectedOption.value} code and list all errors, bugs, and issues (syntax, runtime, logic, security, and style), using bullet points.
Second, provide a fully corrected and clean version of the code. Put only the corrected code inside a fenced code block with the language set to ${selectedOption.value}. After the code block, add a short (1-3 lines) summary explaining the main fixes.

Code:
\`\`\`
${code}
\`\`\`
`,
      });
      // place returned text into the response pane
      setResponse(aiResponse?.text ?? "No response from AI.");
    } catch (err) {
      console.error(err);
      setResponse("An error occurred while attempting to fix the code. See console for details.");
    } finally {
      setLoading(false);
    }
  }

  // Generate an optimal approach and a most-efficient implementation for the user's code.
  async function optimizeCode() {
    setResponse("");
    setLoading(true);
    try {
      const aiResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are an expert software engineer focused on algorithmic optimization and production-quality code.
First, read the ${selectedOption.value} code below and provide a concise high-level approach that is most appropriate for the problem (1-5 steps).
Second, produce the most optimal, production-ready implementation of the solution in a fenced code block using the language ${selectedOption.value}. The implementation should:
- optimize for time and memory,
- use idiomatic ${selectedOption.value} style and best practices,
- include brief comments for non-obvious parts,
- include time and space complexity analysis and any tradeoffs.
Do not include any extraneous text outside the requested sections.

Code:
\`\`\`
${code}
\`\`\`
`,
      });
      setResponse(aiResponse?.text ?? "No response from AI.");
    } catch (err) {
      console.error(err);
      setResponse("An error occurred while attempting to optimize the code. See console for details.");
    } finally {
      setLoading(false);
    }
  }

  async function reviewCode() {
    setResponse("")
    setLoading(true);
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are an expert-level software developer, skilled in writing efficient, clean, and advanced code.
I’m sharing a piece of code written in ${selectedOption.value}.
Your job is to deeply review this code and provide the following:

1️⃣ A quality rating: Better, Good, Normal, or Bad.
2️⃣ Detailed suggestions for improvement, including best practices and advanced alternatives.
3️⃣ A clear explanation of what the code does, step by step.
4️⃣ A list of any potential bugs or logical errors, if found.
5️⃣ Identification of syntax errors or runtime errors, if present.
6️⃣ Solutions and recommendations on how to fix each identified issue.

Analyze it like a senior developer reviewing a pull request.

Code: ${code}
`,
    });
    setResponse(response.text)
    setLoading(false);
  }


  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} route={route} setRoute={setRoute} />
      <div className="main flex justify-between" style={{ height: "calc(100vh - 90px)" }}>
        <div className="left h-[87.5%] w-[50%]">
          <div className="tabs !mt-5 !px-5 !mb-3 w-[90%] flex items-center gap-[10px]">
            <Select
              value={selectedOption}
              onChange={(e) => { setSelectedOption(e) }}
              options={options}
              styles={customStyles}
            />
            <button onClick={() => {
              if (code === "") {
                alert("Please enter code first")
              }
              else {
                reviewCode()
              }
            }} className="btnNormal bg-zinc-900 min-w-[120px] transition-all hover:bg-zinc-800">Review</button>
            <button onClick={() => {
              if (code === "") {
                alert("Please enter code first")
              }
              else {
                fixingCode()
              }
            }}
             className="btnNormal bg-zinc-900 min-w-[120px] transition-all hover:bg-zinc-800">Fix Code</button>
              <button onClick={() => {
              if (code === "") {
                alert("Please enter code first")
              }
              else {
                optimizeCode()
              }
            }}
             className="btnNormal bg-zinc-900 min-w-[140px] transition-all hover:bg-zinc-800">Optimize Code</button>
            
          </div>

          {/* editor wrapper lets us style container background for light/dark */}
          <div className="editorWrapper h-full">
            <Editor
              height="100%"
              theme={theme === 'dark' ? 'vs-dark' : 'vs-light'}
              language={selectedOption.value}
              value={code}
              onChange={(e) => { setCode(e) }}
            />
          </div>
         </div>
  
        <div className="right overflow-scroll !p-[10px] bg-zinc-900 w-[50%] h-[101%]">
           <div className="topTab border-b-[1px] border-t-[1px] border-[#27272a] flex items-center justif-between h-[60px]">
             <p className='font-[700] text-[17px]'>{route === 'about' ? 'About' : 'Response'}</p>
           </div>
           {/* render About component when route is 'about', otherwise existing response */}
           {route === 'about' ? (
             <About />
           ) : (
             <>
               {loading && <RingLoader color='#9333ea'/>}
               <Markdown>{response}</Markdown>
             </>
           )}
         </div>
       </div>
     </>
   )
 }

 export default App