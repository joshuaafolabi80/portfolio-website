import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const ProjectDetail = () => {
  const { slug } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);

  const projects = {
    "exceptional-reader": {
      title: "The Exceptional Reader",
      subtitle: "Smart Study & Audio Learning App",
      date: "October 2026",
      category: "EdTech / Smart Study App",
      images: [
        "/images/exceptional-reader-gallery.png",
        "/images/exceptional-reader-detail.png"
      ],
      fullDescription: `
        Maximize your study time with our new smart app. The Exceptional Reader is designed to make learning easier and more accessible.

        • Listen & Learn: Paste any text or upload a PDF/DOCX and the app will read it aloud to you with a professional audio player.
        • Smart Portfolio: Submit your assignments and let the app instantly analyze your work to generate a beautiful portfolio of your key lessons and takeaways.
        • Never Lose Work: Automatically archives all your materials so you can pick up exactly where you left off.
      `,
      technologies: [
        "React",
        "JavaScript",
        "HTML5 / CSS3",
        "Web Speech / Audio Playback APIs",
        "PDF & DOCX Parsing",
        "Progressive Web App (PWA)",
        "Vercel (Deployment)"
      ],
      liveUrl: "https://exceptional-reader.vercel.app",
      note: "A download prompt should pop up automatically. If it doesn't, just tap the 3 dots in the top right corner of your browser, select 'Install and create shortcut', and you are good to go!",
      challenge: "Students struggle to balance reading heavy assignments with time management, and often lose track of key takeaways from their coursework.",
      solution: "Built an installable smart web app that reads any text or document aloud, automatically analyzes assignments into a lesson portfolio, and archives everything for continuity.",
      impact: "Allows students to study on the go by listening, saves hours of manual note-taking, and ensures no academic work is ever lost."
    },
    "aquaguess": {
      title: "AquaGuess 3D Adventure Game",
      subtitle: "Interactive 3D Guessing Game (PWA)",
      date: "December 2026",
      category: "3D Web Game / PWA",
      images: [
        "/images/aquaguess-gallery.jpg",
        "/images/aquaguess-detail.jpg"
      ],
      fullDescription: `
        This Yuletide, catch fun with your friends, children, and loved ones! Play AQUAGUESS – a 3D Adventure Game.

        • Over 200+ items in the catalogue.
        • Favorite background music to choose from.
        • Fun | Interactive | Educative | Rewarding.
        • Try out rounds 6 and 7 for special thrilling challenges.
        • Comes up perfectly in portrait or more beautifully in landscape.
        • Works perfectly offline after download.
      `,
      technologies: [
        "TypeScript",
        "Vite",
        "Babylon Game Engine",
        "3D Scene Engine (scene.ts, objectLoader.ts)",
        "Firebase (Firestore & Auth)",
        "Vercel Serverless API / Webhooks",
        "Paystack Payment Integration",
        "Offline PWA / Download (offlineDownload.ts)",
        "GitHub Actions"
      ],
      liveUrl: "https://aqua-guess.vercel.app/",
      note: "On Mobile: Tap the link, open it in your browser, and select 'Add to Home Screen' to install it like a real app. On PC: Just click the link and play right in your browser!",
      challenge: "Creating a rich, multi-round 3D educational game that works smoothly on both mobile and PC without requiring app store downloads, while also supporting offline play.",
      solution: "Developed a 3D Progressive Web App using TypeScript/Vite and Firebase with over 200 items, custom music management, bonus rounds, and full offline caching.",
      impact: "Delivers a seamless, installable 3D family-friendly game with rewarding gameplay, zero app-store friction, and offline accessibility."
    }
  };

  const project = projects[slug];

  if (!project) {
    return (
      <div className="container py-5 mt-5 text-center">
        <h2>Project not found</h2>
        <Link to="/works" className="btn btn-primary mt-3">Back to Works</Link>
      </div>
    );
  }

  return (
    <div className="container py-5 mt-5">
      <Link to="/works" className="btn btn-outline-primary mb-4">
        ← Back to All Works
      </Link>

      <div className="row">
        <div className="col-lg-8 mx-auto">
          {/* Title */}
          <h1 className="mb-3" style={{ color: 'var(--primary-blue)' }}>{project.title}</h1>
          <div className="d-flex gap-3 mb-4 flex-wrap">
            <span className="badge" style={{ backgroundColor: 'var(--accent-purple)', padding: '8px 16px' }}>
              {project.category}
            </span>
            <span className="badge bg-secondary" style={{ padding: '8px 16px' }}>
              Completed {project.date}
            </span>
          </div>

          {/* Image Gallery - shows 2 images */}
          <div className="mb-5">
            <div className="main-image mb-3">
              <img 
                src={project.images[selectedImage]} 
                alt={`${project.title} screenshot ${selectedImage + 1}`}
                className="img-fluid rounded shadow-sm"
                style={{ width: '100%', maxHeight: '500px', objectFit: 'cover' }}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/800x500/2c3e50/ffffff?text=Project+Visuals";
                }}
              />
            </div>
            <div className="thumbnail-gallery d-flex gap-2 flex-wrap">
              {project.images.map((img, idx) => (
                <img 
                  key={idx}
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  onClick={() => setSelectedImage(idx)}
                  className="rounded"
                  style={{
                    width: '80px',
                    height: '60px',
                    objectFit: 'cover',
                    cursor: 'pointer',
                    border: selectedImage === idx ? '3px solid var(--accent-orange)' : '1px solid #ddd',
                    opacity: selectedImage === idx ? 1 : 0.6
                  }}
                />
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="card shadow-sm mb-4 border-0">
            <div className="card-body p-4">
              <h3 className="mb-3" style={{ color: 'var(--accent-orange)' }}>Project Overview</h3>
              <p className="lead" style={{ whiteSpace: 'pre-line', lineHeight: '1.8' }}>
                {project.fullDescription}
              </p>
            </div>
          </div>

          {/* Technologies Used */}
          <div className="card shadow-sm mb-4 border-0">
            <div className="card-body p-4">
              <h3 className="mb-3" style={{ color: 'var(--accent-orange)' }}>Tools & Technologies Used</h3>
              <div className="d-flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="badge" style={{ 
                    backgroundColor: 'var(--secondary-blue)', 
                    color: 'white',
                    padding: '8px 16px',
                    fontSize: '0.9rem'
                  }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Challenge & Solution */}
          <div className="row mb-4">
            <div className="col-md-6 mb-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <h4 className="mb-3" style={{ color: 'var(--accent-purple)' }}>Challenge</h4>
                  <p>{project.challenge}</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                  <h4 className="mb-3" style={{ color: 'var(--accent-purple)' }}>Solution</h4>
                  <p>{project.solution}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Impact */}
          <div className="card shadow-sm mb-4 border-0" style={{ backgroundColor: 'var(--light-bg)' }}>
            <div className="card-body p-4">
              <h3 className="mb-3" style={{ color: 'var(--accent-orange)' }}>Impact</h3>
              <p className="mb-0">{project.impact}</p>
            </div>
          </div>

          {/* Installation Note */}
          <div className="alert alert-info mb-4">
            <strong>Note:</strong> {project.note}
          </div>

          {/* Live Link */}
          <div className="d-flex justify-content-center mb-5">
            <a 
              href={project.liveUrl} 
              className="btn btn-custom btn-lg" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Launch App →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;