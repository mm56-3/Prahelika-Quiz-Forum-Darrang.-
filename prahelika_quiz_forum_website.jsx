import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Nav = ({ setPage }) => (
  <div className="w-full flex flex-wrap items-center justify-between p-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white">
    <div className="flex items-center gap-3">
      <img src="/logo.png" alt="Prahelika Logo" className="h-12 w-12 rounded-full bg-white p-1" />
      <span className="font-bold text-lg">Prahelika Quiz Forum Darrang</span>
    </div>
    <div className="flex flex-wrap gap-3 justify-center">
      {["Home","About","Gallery","Events","Executives","Daily Quiz","Dashboard","Admin","Contact"].map(p => (
        <button key={p} onClick={() => setPage(p)} className="hover:underline">{p}</button>
      ))}
    </div>
  </div>
);

const Section = ({ title, children }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold mb-4">{title}</h2>
    {children}
  </motion.div>
);

const Home = () => (
  <Section title="Prahelika Quiz Forum Darrang">
    <p>Welcome to the official website of Prahelika Quiz Forum Darrang. Conducting quizzes, nurturing curiosity, and promoting knowledge.</p>
  </Section>
);

const About = () => (
  <Section title="About Us">
    <p>Prahelika Quiz Forum Darrang is a knowledge-driven organization dedicated to organizing quizzes, competitions, and educational events.</p>
  </Section>
);

const Gallery = () => (
  <Section title="Gallery">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <img src="/gallery1.jpg" className="rounded-2xl shadow" alt="Event" />
      <div className="bg-gray-200 h-60 rounded-2xl flex items-center justify-center">Add More Photos</div>
      <div className="bg-gray-200 h-60 rounded-2xl flex items-center justify-center">Add More Photos</div>
    </div>
  </Section>
);

const Events = () => (
  <Section title="Events">
    <Card><CardContent className="p-4">Upcoming Quiz Competition - Updates will appear here.</CardContent></Card>
  </Section>
);

const Executives = () => (
  <Section title="Executive Members">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="rounded-2xl shadow">
        <CardContent className="p-4 text-center">
          <img src="/president.jpg" alt="President" className="w-40 h-40 mx-auto rounded-full object-cover mb-3" />
          <h3 className="text-xl font-bold">Mritunjoy Kumar Dev Sharma</h3>
          <p className="text-gray-600">President</p>
        </CardContent>
      </Card>
      <Card className="rounded-2xl shadow"><CardContent className="p-4 text-center">Add Executive Member</CardContent></Card>
      <Card className="rounded-2xl shadow"><CardContent className="p-4 text-center">Add Executive Member</CardContent></Card>
    </div>
  </Section>
);

const DailyQuiz = () => {
  const [mobile, setMobile] = useState(localStorage.getItem("pqf_mobile") || "");
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("pqf_mobile"));
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  const stored = JSON.parse(localStorage.getItem("pqf_quiz") || "null");
  const questions = stored?.questions || [];
  const duration = stored?.duration || 60;

  React.useEffect(()=>{
    if(loggedIn && questions.length){
      setTimeLeft(duration);
    }
  },[loggedIn]);

  React.useEffect(()=>{
    if(timeLeft<=0||submitted) return;
    const t=setTimeout(()=>setTimeLeft(timeLeft-1),1000);
    return ()=>clearTimeout(t);
  },[timeLeft,submitted]);

  const login = () => {
    if (mobile.length === 10) {
      localStorage.setItem("pqf_mobile", mobile);
      setLoggedIn(true);
    } else alert("Enter valid 10-digit mobile number");
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const score = questions.reduce((acc,q,i)=>acc+(answers[i]===q.answer?1:0),0);
    const results = JSON.parse(localStorage.getItem("pqf_results")||"[]");
    results.push({mobile,score});
    localStorage.setItem("pqf_results",JSON.stringify(results));
  };

  const score = questions.reduce((acc,q,i)=>acc+(answers[i]===q.answer?1:0),0);

  if (!loggedIn) {
    return (
      <Section title="Daily Quiz Login">
        <input placeholder="Enter Mobile Number" className="border p-2 w-full mb-3" value={mobile} onChange={e=>setMobile(e.target.value)} />
        <Button onClick={login}>Login</Button>
      </Section>
    );
  }

  if (!questions.length) {
    return <Section title="Daily Quiz"><p>Quiz not published yet.</p></Section>;
  }

  if(timeLeft===0 && !submitted) handleSubmit();

  return (
    <Section title={stored.title || "Daily Quiz"}>
      <p className="font-bold mb-4">Time Left: {timeLeft}s</p>
      {!submitted ? (
        <div className="space-y-6">
          {questions.map((q,i)=>(
            <div key={i}>
              <p className="font-semibold">{i+1}. {q.q}</p>
              {["A","B","C","D"].map(opt=>(
                <label key={opt} className="block">
                  <input type="radio" name={`q${i}`} onChange={()=>setAnswers({...answers,[i]:opt})}/> {opt}. {q[opt]}
                </label>
              ))}
            </div>
          ))}
          <Button onClick={handleSubmit}>Submit</Button>
        </div>
      ) : (
        <div>
          <p>Your Score: {score}/{questions.length}</p>
          <Certificate mobile={mobile} score={score} title={stored.title} />
        </div>
      )}
      <Leaderboard />
    </Section>
  );
};

  const handleSubmit = () => setSubmitted(true);

  const score = questions.reduce((acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0), 0);

  if (!loggedIn) {
    return (
      <Section title="Daily Quiz Login">
        <p className="mb-3">Login using your Mobile Number to participate</p>
        <input placeholder="Enter Mobile Number" className="border p-2 w-full mb-3" value={mobile} onChange={e=>setMobile(e.target.value)} />
        <Button onClick={login}>Login</Button>
      </Section>
    );
  }

  if (!questions.length) {
    return <Section title="Daily Quiz"><p>Quiz not published yet.</p></Section>;
  }

  return (
    <Section title={stored.title || "Daily Quiz"}>
      {!submitted ? (
        <div className="space-y-6">
          {questions.map((q, i) => (
            <div key={i}>
              <p className="font-semibold mb-2">{i+1}. {q.q}</p>
              {["A","B","C","D"].map(opt => (
                <label key={opt} className="block">
                  <input type="radio" name={`q${i}`} onChange={()=>setAnswers({...answers,[i]:opt})} /> {opt}. {q[opt]}
                </label>
              ))}
            </div>
          ))}
          <Button onClick={handleSubmit}>Submit</Button>
        </div>
      ) : (
        <div>
          <p className="font-bold">Mobile: {mobile}</p>
          <p>Your Score: {score} / {questions.length}</p>
          {questions.map((q,i)=>(
            <p key={i}>{i+1}. Correct: {q.answer} | Your: {answers[i] || "-"}</p>
          ))}
        </div>
      )}
    </Section>
  );
};

  const handleSubmit = () => setSubmitted(true);

  const score = questions.reduce((acc, q, i) => acc + (answers[i] === q.a ? 1 : 0), 0);

  if (!loggedIn) {
    return (
      <Section title="Daily Quiz Login">
        <p className="mb-3">Login using your Mobile Number to participate in Daily Quiz</p>
        <input
          placeholder="Enter Mobile Number"
          className="border p-2 w-full mb-3"
          value={mobile}
          onChange={e => setMobile(e.target.value)}
        />
        <Button onClick={login}>Login</Button>
      </Section>
    );
  }

  return (
    <Section title="Daily Quiz">
      {!submitted ? (
        <div className="space-y-4">
          {questions.map((q, i) => (
            <div key={i}>
              <p>{q.q}</p>
              <input
                className="border p-2 w-full"
                onChange={e => setAnswers({ ...answers, [i]: e.target.value })}
              />
            </div>
          ))}
          <Button onClick={handleSubmit}>Submit</Button>
        </div>
      ) : (
        <div>
          <p className="font-bold">Mobile: {mobile}</p>
          <p>Your Score: {score} / {questions.length}</p>
          {questions.map((q, i) => (
            <p key={i}>{q.q} — Your Answer: {answers[i]} | Correct: {q.a}</p>
          ))}
        </div>
      )}
    </Section>
  );
};

const Admin = () => {
  const [mode, setMode] = useState("username");
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [logged, setLogged] = useState(false);

  const login = () => {
    if (mode === "password" && pass === "admin123") setLogged(true);
    if (mode === "username" && user === "admin" && pass === "admin123") setLogged(true);
    if (mode === "otp" && mobile.length === 10 && otp === "1234") setLogged(true);
  };

  if (logged) {
    return (
      <Section title="Admin Dashboard">
        <p className="mb-4">Welcome Admin — manage quizzes here.</p>
        <MCQAdmin />
      </Section>
    );
  }

  return (
    <Section title="Admin Login">
      <div className="flex gap-2 mb-4">
        <Button onClick={() => setMode("username")}>Username & Password</Button>
        <Button onClick={() => setMode("password")}>Password Only</Button>
        <Button onClick={() => setMode("otp")}>Mobile + OTP</Button>
      </div>

      {mode === "username" && (
        <div className="space-y-2">
          <input placeholder="Username" className="border p-2 w-full" onChange={e=>setUser(e.target.value)} />
          <input placeholder="Password" type="password" className="border p-2 w-full" onChange={e=>setPass(e.target.value)} />
        </div>
      )}

      {mode === "password" && (
        <input placeholder="Admin Password" type="password" className="border p-2 w-full" onChange={e=>setPass(e.target.value)} />
      )}

      {mode === "otp" && (
        <div className="space-y-2">
          <input placeholder="Mobile Number" className="border p-2 w-full" onChange={e=>setMobile(e.target.value)} />
          <input placeholder="Enter OTP (demo: 1234)" className="border p-2 w-full" onChange={e=>setOtp(e.target.value)} />
        </div>
      )}

      <Button className="mt-4" onClick={login}>Login</Button>
    </Section>
  );
};

const MCQAdmin = () => {
  const [title,setTitle]=useState("");
  const [duration,setDuration]=useState(60);
  const [q,setQ]=useState("");
  const [A,setA]=useState("");
  const [B,setB]=useState("");
  const [C,setC]=useState("");
  const [D,setD]=useState("");
  const [ans,setAns]=useState("A");
  const [list,setList]=useState([]);

  const add=()=>{
    if(!q||!A||!B||!C||!D) return alert("Fill all fields");
    setList([...list,{q,A,B,C,D,answer:ans}]);
    setQ("");setA("");setB("");setC("");setD("");
  };

  const publish=()=>{
    localStorage.setItem("pqf_quiz",JSON.stringify({title,questions:list,duration}));
    localStorage.removeItem("pqf_results");
    alert("Quiz Published");
  };

  return (
    <div className="space-y-3">
      <input placeholder="Quiz Title" className="border p-2 w-full" onChange={e=>setTitle(e.target.value)} />
      <input type="number" placeholder="Duration (seconds)" className="border p-2 w-full" onChange={e=>setDuration(Number(e.target.value))} />
      <input placeholder="Question" className="border p-2 w-full" value={q} onChange={e=>setQ(e.target.value)} />
      <input placeholder="Option A" className="border p-2 w-full" value={A} onChange={e=>setA(e.target.value)} />
      <input placeholder="Option B" className="border p-2 w-full" value={B} onChange={e=>setB(e.target.value)} />
      <input placeholder="Option C" className="border p-2 w-full" value={C} onChange={e=>setC(e.target.value)} />
      <input placeholder="Option D" className="border p-2 w-full" value={D} onChange={e=>setD(e.target.value)} />
      <select className="border p-2 w-full" onChange={e=>setAns(e.target.value)}>
        <option value="A">Correct: A</option>
        <option value="B">Correct: B</option>
        <option value="C">Correct: C</option>
        <option value="D">Correct: D</option>
      </select>
      <Button onClick={add}>Add Question</Button>
      <Button onClick={publish}>Publish Quiz</Button>
      <p>Total Questions: {list.length}</p>
    </div>
  );
};

  const publish=()=>{
    localStorage.setItem("pqf_quiz",JSON.stringify({title,questions:list}));
    alert("Quiz Published");
  };

  return (
    <div className="space-y-3">
      <input placeholder="Quiz Title" className="border p-2 w-full" onChange={e=>setTitle(e.target.value)} />
      <input placeholder="Question" className="border p-2 w-full" value={q} onChange={e=>setQ(e.target.value)} />
      <input placeholder="Option A" className="border p-2 w-full" value={A} onChange={e=>setA(e.target.value)} />
      <input placeholder="Option B" className="border p-2 w-full" value={B} onChange={e=>setB(e.target.value)} />
      <input placeholder="Option C" className="border p-2 w-full" value={C} onChange={e=>setC(e.target.value)} />
      <input placeholder="Option D" className="border p-2 w-full" value={D} onChange={e=>setD(e.target.value)} />
      <select className="border p-2 w-full" onChange={e=>setAns(e.target.value)}>
        <option value="A">Correct: A</option>
        <option value="B">Correct: B</option>
        <option value="C">Correct: C</option>
        <option value="D">Correct: D</option>
      </select>
      <Button onClick={add}>Add Question</Button>
      <Button onClick={publish}>Publish Quiz</Button>
      <p>Total Questions: {list.length}</p>
    </div>
  );
};

const Dashboard = () => {
  const mobile = localStorage.getItem("pqf_mobile");
  const results = JSON.parse(localStorage.getItem("pqf_results")||"[]").filter(r=>r.mobile===mobile);
  return (
    <Section title="Participant Dashboard">
      <p className="mb-3">Mobile: {mobile}</p>
      {results.map((r,i)=>(
        <Card key={i} className="mb-2"><CardContent className="p-3">Attempt {i+1} — Score: {r.score}</CardContent></Card>
      ))}
    </Section>
  );
};

const Certificate = ({mobile,score,title}) => {
  const printCert = () => window.print();
  return (
    <div className="mt-6 border p-6 rounded-2xl bg-white">
      <h3 className="text-2xl font-bold text-center">Certificate of Participation</h3>
      <p className="text-center mt-3">Awarded to</p>
      <p className="text-center font-bold">{mobile}</p>
      <p className="text-center">for participating in</p>
      <p className="text-center font-semibold">{title}</p>
      <p className="text-center mt-2">Score: {score}</p>
      <div className="text-center mt-4"><Button onClick={printCert}>Download / Print Certificate</Button></div>
    </div>
  );
};

const Leaderboard = () => {
  const results = JSON.parse(localStorage.getItem("pqf_results")||"[]");
  const sorted = [...results].sort((a,b)=>b.score-a.score).slice(0,5);
  return (
    <div className="mt-6">
      <h3 className="text-xl font-bold">Leaderboard</h3>
      {sorted.map((r,i)=>(
        <p key={i}>{i+1}. {r.mobile} — {r.score}</p>
      ))}
    </div>
  );
};

const Contact = () => (
  <Section title="Contact Us">
    <input placeholder="Name" className="border p-2 block mb-2 w-full" />
    <input placeholder="Email" className="border p-2 block mb-2 w-full" />
    <textarea placeholder="Message" className="border p-2 block mb-2 w-full" />
    <Button>Send</Button>
  </Section>
);

export default function App() {
  const [page, setPage] = useState("Home");

  const render = () => {
    switch(page) {
      case "About": return <About/>;
      case "Gallery": return <Gallery/>;
      case "Events": return <Events/>;
      case "Executives": return <Executives/>;
      case "Daily Quiz": return <DailyQuiz/>;
      case "Dashboard": return <Dashboard/>;
      case "Admin": return <Admin/>;
      case "Contact": return <Contact/>;
      default: return <Home/>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100">
      <Nav setPage={setPage} />
      {render()}
      <footer className="text-center p-4">© Prahelika Quiz Forum Darrang</footer>
    </div>
  );
}
