import React, { useState, useEffect, useRef } from 'react';
import { Github, Mail, ExternalLink, Star, GitFork, Code2, Sparkles, Terminal, Cpu, Zap, TrendingUp, Calendar, Globe, Check, X } from 'lucide-react';
import './index.css';

// ---------- Particle Background ----------
const ParticleBackground = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null, radius: 150 };
    let animationFrameId;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.baseX = this.x;
        this.baseY = this.y;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.density = Math.random() * 30 + 1;
      }
      update() {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        let forceDirectionX = dx / distance || 0;
        let forceDirectionY = dy / distance || 0;
        let maxDistance = mouse.radius;
        let force = (maxDistance - distance) / maxDistance;
        let directionX = forceDirectionX * force * this.density;
        let directionY = forceDirectionY * force * this.density;
        
        if (distance < mouse.radius) {
          this.x -= directionX;
          this.y -= directionY;
        } else {
          this.x += (this.baseX - this.x) / 10;
          this.y += (this.baseY - this.y) / 10;
        }
        this.x += this.speedX;
        this.y += this.speedY;
        this.baseX += this.speedX;
        this.baseY += this.speedY;
        if (this.baseX > canvas.width) this.baseX = 0;
        if (this.baseX < 0) this.baseX = canvas.width;
        if (this.baseY > canvas.height) this.baseY = 0;
        if (this.baseY < 0) this.baseY = canvas.height;
      }
      draw() {
        ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    const init = () => {
      particles = [];
      for (let i = 0; i < 150; i++) {
        particles.push(new Particle());
      }
    };
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      particles.forEach((a,i) => {
        particles.slice(i+1).forEach(b => {
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx*dx + dy*dy);
          if (distance < 100) {
            ctx.strokeStyle = `rgba(99,102,241,${0.15*(1-distance/100)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        });
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    
    const handleMouseMove = e => { mouse.x = e.x; mouse.y = e.y; };
    const handleMouseLeave = () => { mouse.x = null; mouse.y = null; };
    const handleResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; init(); };

    init();
    animate();
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

// ---------- Typing Effect ----------
const TypingEffect = ({ text, speed = 50 }) => {
  const [displayed, setDisplayed] = useState('');
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if(index < text.length){
      const t = setTimeout(()=>{
        setDisplayed(prev=>prev+text[index]);
        setIndex(prev=>prev+1);
      }, speed);
      return ()=>clearTimeout(t);
    }
  }, [index, text, speed]);
  return <span>{displayed}<span className="animate-pulse">|</span></span>;
};

// ---------- Skills Orbit ----------
const SkillsOrbit = () => {
  const skills = [
    { name:'MongoDB', color:'from-green-400 to-emerald-500', icon:'🍃'},
    { name:'Express', color:'from-gray-400 to-gray-600', icon:'⚡'},
    { name:'React', color:'from-cyan-400 to-blue-500', icon:'⚛️'},
    { name:'Node.js', color:'from-green-500 to-green-700', icon:'🟢'},
    { name:'MySQL', color:'from-blue-400 to-blue-600', icon:'🐬'},
    { name:'HTML/CSS', color:'from-orange-400 to-orange-600', icon:'🎨'},
    { name:'JavaScript', color:'from-yellow-400 to-yellow-600', icon:'📜'},
    { name:'C++', color:'from-blue-500 to-purple-600', icon:'⚙️'},
    { name:'CMD', color:'from-slate-400 to-slate-600', icon:'💻'},
  ];
  
  return (
    <div className="relative w-96 h-96 mx-auto">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-indigo-500/50 animate-pulse">
          <Code2 className="w-14 h-14 text-white"/>
        </div>
      </div>
      {skills.map((skill,i)=>{
        const angle = (i/skills.length)*2*Math.PI;
        const radius = 140;
        const x = Math.cos(angle)*radius;
        const y = Math.sin(angle)*radius;
        return (
          <div key={skill.name} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            style={{animation:`orbit 25s linear infinite`, animationDelay:`-${i*0.5}s`}}>
            <div className="absolute" style={{transform:`translate(${x}px,${y}px)`}}>
              <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${skill.color} text-white font-semibold text-sm shadow-lg hover:scale-125 transition-all duration-300 cursor-pointer whitespace-nowrap flex items-center gap-2`}>
                <span className="text-lg">{skill.icon}</span>{skill.name}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- Stats Card ----------
const StatsCard = ({icon: Icon,value,label,gradient})=>{
  const [count,setCount] = useState(0);
  useEffect(()=>{
    let start = 0;
    const end = parseInt(value) || 0;
    const duration = 2000;
    const increment = end/(duration/16);
    const timer = setInterval(()=>{
      start += increment;
      if(start>=end){setCount(end);clearInterval(timer);}
      else setCount(Math.floor(start));
    },16);
    return ()=>clearInterval(timer);
  },[value]);
  
  return (
    <div className={`bg-gradient-to-br ${gradient} p-6 rounded-2xl shadow-xl transform hover:scale-110 hover:rotate-3 transition-all duration-300 hover:shadow-2xl cursor-pointer`}>
      <Icon className="w-10 h-10 text-white mb-3 animate-bounce"/>
      <div className="text-4xl font-bold text-white mb-1">{count}</div>
      <div className="text-white/80 font-medium">{label}</div>
    </div>
  );
};

// ---------- Contact Modal ----------
const ContactModal = ({onClose})=>{
  const [form,setForm] = useState({name:'',email:'',message:''});
  const [sent,setSent] = useState(false);
  const handleSubmit = (e)=>{
    e.preventDefault();
    setSent(true);
    setTimeout(()=>onClose(),2000);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-slate-900 rounded-2xl p-8 max-w-md w-full border border-indigo-500/30 shadow-2xl transform animate-fadeIn" onClick={e=>e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-indigo-300">Get In Touch</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X className="w-6 h-6"/></button>
        </div>
        {sent?(
          <div className="text-center py-8">
            <Check className="w-16 h-16 text-green-400 mx-auto mb-4 animate-bounce"/>
            <p className="text-xl text-green-400">Message Sent Successfully!</p>
          </div>
        ):(
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-slate-300 mb-2">Name</label>
              <input required type="text" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full px-4 py-2 bg-slate-800 border border-indigo-500/30 rounded-lg text-white focus:border-indigo-400 focus:outline-none"/>
            </div>
            <div>
              <label className="block text-slate-300 mb-2">Email</label>
              <input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="w-full px-4 py-2 bg-slate-800 border border-indigo-500/30 rounded-lg text-white focus:border-indigo-400 focus:outline-none"/>
            </div>
            <div>
              <label className="block text-slate-300 mb-2">Message</label>
              <textarea required value={form.message} onChange={e=>setForm({...form,message:e.target.value})} className="w-full px-4 py-2 bg-slate-800 border border-indigo-500/30 rounded-lg text-white focus:border-indigo-400 focus:outline-none"/>
            </div>
            <button type="submit" className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all">Send</button>
          </form>
        )}
      </div>
    </div>
  );
};

// ---------- Project Modal ----------
const ProjectModal = ({project,onClose})=>{
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-slate-900 rounded-2xl p-8 max-w-lg w-full border border-indigo-500/30 shadow-2xl transform animate-fadeIn" onClick={e=>e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-indigo-300">{project.title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X className="w-6 h-6"/></button>
        </div>
        <img src={project.image} alt={project.title} className="w-full h-48 object-cover rounded-lg mb-4"/>
        <p className="text-slate-300 mb-4">{project.description}</p>
        <div className="flex gap-4">
          <a href={project.github} target="_blank" rel="noreferrer" className="bg-indigo-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition-all"><Github className="w-4 h-4"/> GitHub</a>
          {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="bg-purple-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-purple-700 transition-all"><ExternalLink className="w-4 h-4"/> Live</a>}
        </div>
      </div>
    </div>
  );
};

// ---------- Portfolio Main Component ----------
const Portfolio = () => {
  const [contactOpen,setContactOpen] = useState(false);
  const [projectOpen,setProjectOpen] = useState(null);
  const [githubStats,setGithubStats] = useState({stars:0,forks:0,repos:0,followers:0,following:0});
  
  const projects = [
    {title:'kenya-tourism', description:'Interactive tourism showcase with particles and animations.', github:'https://github.com/Shadow-Walker360/kenya-tourism', live:null, image:'/projects/kenya-tourism.png'},
    {title:'Task Reminder App', description:'Modern task management app with charts and dashboard.', github:'https://github.com/Shadow-Walker360/task-reminder', live:null, image:'/projects/task-reminder.png'},
    {title:'FundiNow App', description:'Full MERN stack booking platform with AI quote generation.', github:'https://github.com/Shadow-Walker360/fundi-now', live:null, image:'/projects/fundi-now.png'}
  ];

  useEffect(()=>{
    const fetchGitHubStats = async ()=>{
      const username = 'Shadow-Walker360';
      try{
        const res = await fetch(`https://api.github.com/users/${username}`);
        const data = await res.json();
        const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`);
        const reposData = await reposRes.json();
        let stars=0,forks=0;
        reposData.forEach(r=>{stars+=r.stargazers_count; forks+=r.forks_count;});
        setGithubStats({
          stars,
          forks,
          repos: data.public_repos,
          followers: data.followers,
          following: data.following
        });
      }catch(e){
        console.error('GitHub API fetch error',e);
      }
    };
    fetchGitHubStats();
  },[]);

  const stats = [
    { icon: Star, value: githubStats.stars, label: 'GitHub Stars', gradient: 'from-yellow-400 to-orange-500' },
    { icon: GitFork, value: githubStats.forks, label: 'GitHub Forks', gradient: 'from-green-400 to-emerald-500' },
    { icon: Code2, value: githubStats.repos, label: 'Public Repos', gradient: 'from-indigo-400 to-purple-500' },
    { icon: TrendingUp, value: githubStats.followers, label: 'Followers', gradient: 'from-pink-400 to-red-500' },
  ];

  return (
    <div className="text-white relative min-h-screen">
      <ParticleBackground />

      {/* Header / About */}
      <header className="text-center pt-16 px-4">
        <img src="/passport.jpg" alt="Profile" className="w-36 h-36 rounded-full mx-auto border-4 border-indigo-500 shadow-2xl mb-6"/>
        <h1 className="text-5xl font-bold mb-2"><TypingEffect text="Hello, I'm Collins Joshua" /></h1>
        <p className="text-xl text-slate-300 mb-4">Full-stack Developer & Digital Explorer</p>
        <button onClick={()=>setContactOpen(true)} className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full font-semibold hover:from-indigo-600 hover:to-purple-700 transform hover:scale-105 transition-all">Contact Me</button>
      </header>

      {/* Skills Orbit */}
      <section className="mt-24">
        <h2 className="text-center text-3xl font-bold mb-12">Tech Skills</h2>
        <SkillsOrbit />
      </section>

      {/* Stats */}
      <section className="mt-24 px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {stats.map((stat,i)=><StatsCard key={i} {...stat}/>)}
      </section>

      {/* Projects */}
      <section className="mt-32 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj,i)=>(
            <div key={i} className="bg-slate-800 rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all cursor-pointer"
              onClick={()=>setProjectOpen(proj)}>
              <img src={proj.image} alt={proj.title} className="w-full h-48 object-cover"/>
              <div className="p-4">
                <h3 className="text-xl font-bold mb-2">{proj.title}</h3>
                <p className="text-slate-300 mb-3">{proj.description}</p>
                <div className="flex gap-3">
                  <a href={proj.github} target="_blank" rel="noreferrer" className="bg-indigo-600 px-3 py-1 rounded-lg flex items-center gap-1 hover:bg-indigo-700 transition-all"><Github className="w-4 h-4"/> GitHub</a>
                  {proj.live && <a href={proj.live} target="_blank" rel="noreferrer" className="bg-purple-600 px-3 py-1 rounded-lg flex items-center gap-1 hover:bg-purple-700 transition-all"><ExternalLink className="w-4 h-4"/> Live</a>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-32 mb-16 text-center text-slate-400">
        &copy; {new Date().getFullYear()} Collins Joshua. Built with ❤️ & React.
      </footer>

      {/* Modals */}
      {contactOpen && <ContactModal onClose={()=>setContactOpen(false)}/>}
      {projectOpen && <ProjectModal project={projectOpen} onClose={()=>setProjectOpen(null)}/>}
    </div>
  );
};

export default Portfolio;
