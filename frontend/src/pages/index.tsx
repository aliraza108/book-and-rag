import React from 'react';
import Layout from '@theme/Layout';
import ChatWidget from '../components/ChatWidget';

export default function Home() {
  return (
    <Layout
      title="Home"
      description="AI-Powered Physical AI & Humanoid Robotics Textbook">
      <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', background: '#ffffff' }}>
        {/* HERO SECTION */}
        <header style={{
          marginTop: '0', // Adjusted from 80px since docusaurus navbar is there
          background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a3e 50%, #0f0f23 100%)',
          color: 'white',
          padding: '8rem 2rem 10rem',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Animated Background Elements */}
          <div style={{
            position: 'absolute',
            top: '10%',
            left: '5%',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
            borderRadius: '50%',
            animation: 'float 8s ease-in-out infinite',
          }} />
          <div style={{
            position: 'absolute',
            top: '50%',
            right: '10%',
            width: '350px',
            height: '350px',
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
            borderRadius: '50%',
            animation: 'float 10s ease-in-out infinite',
            animationDelay: '2s',
          }} />
          <div style={{
            position: 'absolute',
            bottom: '15%',
            left: '15%',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(217, 70, 239, 0.15) 0%, transparent 70%)',
            borderRadius: '50%',
            animation: 'float 12s ease-in-out infinite',
            animationDelay: '4s',
          }} />

          <div style={{
            maxWidth: 1200,
            margin: '0 auto',
            textAlign: 'center',
            position: 'relative',
            zIndex: 1,
          }}>
            {/* Badge */}
            <div style={{
              animation: 'scaleIn 0.6s ease forwards',
              marginBottom: '2rem',
            }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(99, 102, 241, 0.2)',
                border: '1px solid rgba(99, 102, 241, 0.4)',
                color: '#a5b4fc',
                padding: '0.6rem 1.5rem',
                borderRadius: 999,
                fontSize: '0.9rem',
                fontWeight: 600,
              }}>
                <span style={{ fontSize: '1.2rem' }}>🤖</span>
                Interactive AI Learning Platform
              </span>
            </div>

            {/* Main Heading */}
            <h1 style={{
              fontSize: '4.5rem',
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: '1.5rem',
              animation: 'fadeInUp 0.8s ease forwards',
              animationDelay: '0.2s',
              opacity: 0,
            }}>
              Master AI Agent
              <br />
              <span style={{
                background: 'linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Skill Integration
              </span>
            </h1>

            {/* Subtitle */}
            <p style={{
              fontSize: '1.35rem',
              opacity: 0.9,
              maxWidth: 750,
              margin: '0 auto 3rem',
              lineHeight: 1.7,
              animation: 'fadeInUp 0.8s ease forwards',
              animationDelay: '0.4s',
              opacity: 0,
            }}>
              A comprehensive guide to building intelligent applications with reusable AI agent skills.
              Learn summarization, Q&A, translation, personalized learning, and more.
            </p>

            {/* CTA Buttons */}
            <div style={{
              display: 'flex',
              gap: '1.5rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              animation: 'fadeInUp 0.8s ease forwards',
              animationDelay: '0.6s',
              opacity: 0,
            }}>
              <a href="/docs/intro" className="btn-hover" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1.2rem 2.5rem',
                borderRadius: 12,
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: 'white',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '1.1rem',
                boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)',
              }}>
                📖 Start Reading
                <span style={{ fontSize: '1.3rem' }}>→</span>
              </a>

              <a href="#overview" className="btn-hover" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1.2rem 2.5rem',
                borderRadius: 12,
                border: '2px solid rgba(255, 255, 255, 0.3)',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                color: 'white',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '1.1rem',
              }}>
                🎯 Explore Features
              </a>
            </div>

            {/* Stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2rem',
              maxWidth: 900,
              margin: '5rem auto 0',
              animation: 'fadeInUp 0.8s ease forwards',
              animationDelay: '0.8s',
              opacity: 0,
            }}>
              {[
                { icon: '📚', label: 'Modules', value: '12+' },
                { icon: '🤖', label: 'AI Skills', value: '8+' },
                { icon: '💡', label: 'Examples', value: '50+' },
                { icon: '⚡', label: 'Quick Start', value: '30min' },
              ].map((stat, i) => (
                <div key={i} style={{
                  padding: '1.5rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: 16,
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.25rem' }}>{stat.value}</div>
                  <div style={{ fontSize: '0.95rem', opacity: 0.7 }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </header>

        {/* OVERVIEW SECTION */}
        <section id="overview" style={{
          padding: '8rem 2rem',
          background: 'white',
        }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{
              textAlign: 'center',
              marginBottom: '5rem',
              animation: 'fadeInUp 0.8s ease forwards',
            }}>
              <span style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg, #ede9fe, #ddd6fe)',
                color: '#6366f1',
                padding: '0.5rem 1.25rem',
                borderRadius: 999,
                fontSize: '0.9rem',
                fontWeight: 700,
                marginBottom: '1rem',
              }}>
                WHAT YOU'LL LEARN
              </span>
              <h2 style={{
                fontSize: '3.5rem',
                fontWeight: 800,
                color: '#0f172a',
                marginBottom: '1.5rem',
              }}>
                Comprehensive AI Agent Guide
              </h2>
              <p style={{
                fontSize: '1.25rem',
                color: '#64748b',
                maxWidth: 800,
                margin: '0 auto',
                lineHeight: 1.7,
              }}>
                Agent skills encapsulate intelligence into reusable API-driven components.
                This interactive book teaches you how to integrate these skills into applications,
                platforms, and intelligent tutoring systems with chatbot capabilities.
              </p>
            </div>

            {/* Feature Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem',
            }}>
              {[
                {
                  icon: '🎓',
                  title: 'Interactive Learning',
                  desc: 'Engage with AI-powered chatbot while reading. Ask questions and get instant answers about any concept.',
                  color: '#6366f1',
                },
                {
                  icon: '🔧',
                  title: 'Hands-on Integration',
                  desc: 'Learn to integrate real AI skills with step-by-step guides, code examples, and best practices.',
                  color: '#8b5cf6',
                },
                {
                  icon: '📊',
                  title: 'Real-world Examples',
                  desc: 'Explore practical use cases across education, business, healthcare, and more industries.',
                  color: '#d946ef',
                },
                {
                  icon: '⚡',
                  title: 'Quick Implementation',
                  desc: 'Start building in minutes with our simple API integration and comprehensive SDK support.',
                  color: '#06b6d4',
                },
              ].map((feature, i) => (
                <div key={i} className="card-hover" style={{
                  padding: '2.5rem',
                  background: 'white',
                  borderRadius: 20,
                  border: '2px solid #f1f5f9',
                  animation: 'fadeInUp 0.8s ease forwards',
                  animationDelay: `${i * 0.1}s`,
                  opacity: 0,
                }}>
                  <div style={{
                    width: '70px',
                    height: '70px',
                    background: `linear-gradient(135deg, ${feature.color}, ${feature.color}dd)`,
                    borderRadius: 16,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    marginBottom: '1.5rem',
                    boxShadow: `0 10px 30px ${feature.color}40`,
                  }}>
                    {feature.icon}
                  </div>
                  <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: '#0f172a',
                    marginBottom: '0.75rem',
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{
                    fontSize: '1.05rem',
                    color: '#64748b',
                    lineHeight: 1.6,
                  }}>
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" style={{
          padding: '8rem 2rem',
          background: 'linear-gradient(135deg, #0f0f23, #1a1a3e)',
          color: 'white',
        }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{
              textAlign: 'center',
              marginBottom: '5rem',
              animation: 'fadeInUp 0.8s ease forwards',
            }}>
              <span style={{
                display: 'inline-block',
                background: 'rgba(99, 102, 241, 0.2)',
                border: '1px solid rgba(99, 102, 241, 0.4)',
                color: '#a5b4fc',
                padding: '0.5rem 1.25rem',
                borderRadius: 999,
                fontSize: '0.9rem',
                fontWeight: 700,
                marginBottom: '1rem',
              }}>
                AI CAPABILITIES
              </span>
              <h2 style={{
                fontSize: '3.5rem',
                fontWeight: 800,
                marginBottom: '1.5rem',
              }}>
                Available Agent Skills
              </h2>
              <p style={{
                fontSize: '1.25rem',
                opacity: 0.8,
                maxWidth: 800,
                margin: '0 auto',
              }}>
                Pre-built AI capabilities ready to integrate into your applications
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem',
            }}>
              {[
                {
                  icon: '📝',
                  title: 'Content Summarizer',
                  desc: 'Condense long-form content into concise summaries with key insights and main points.',
                  gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                },
                {
                  icon: '💡',
                  title: 'Question Answering',
                  desc: 'Context-aware intelligent answers extracted from documents and knowledge bases.',
                  gradient: 'linear-gradient(135deg, #8b5cf6, #d946ef)',
                },
                {
                  icon: '🎯',
                  title: 'Personalized Learning',
                  desc: 'Adaptive learning paths tailored to individual student progress and preferences.',
                  gradient: 'linear-gradient(135deg, #d946ef, #ec4899)',
                },
                {
                  icon: '🌐',
                  title: 'Urdu Translator',
                  desc: 'High-quality English to Urdu translation with cultural context awareness.',
                  gradient: 'linear-gradient(135deg, #06b6d4, #0891b2)',
                },
                {
                  icon: '😊',
                  title: 'Sentiment Analysis',
                  desc: 'Understand emotional tone and sentiment in user feedback and content.',
                  gradient: 'linear-gradient(135deg, #10b981, #059669)',
                },
                {
                  icon: '💬',
                  title: 'Chatbot Integration',
                  desc: 'Interactive AI assistant that helps readers understand complex concepts in real-time.',
                  gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
                },
              ].map((skill, i) => (
                <div key={i} className="card-hover" style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 20,
                  padding: '2.5rem',
                  animation: 'fadeInUp 0.8s ease forwards',
                  animationDelay: `${i * 0.1}s`,
                  opacity: 0,
                }}>
                  <div style={{
                    width: '70px',
                    height: '70px',
                    background: skill.gradient,
                    borderRadius: 16,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    marginBottom: '1.5rem',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
                  }}>
                    {skill.icon}
                  </div>
                  <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    marginBottom: '0.75rem',
                  }}>
                    {skill.title}
                  </h3>
                  <p style={{
                    fontSize: '1.05rem',
                    opacity: 0.85,
                    lineHeight: 1.6,
                  }}>
                    {skill.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="features" style={{
          padding: '8rem 2rem',
          background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
        }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{
              textAlign: 'center',
              marginBottom: '5rem',
              animation: 'fadeInUp 0.8s ease forwards',
            }}>
              <h2 style={{
                fontSize: '3.5rem',
                fontWeight: 800,
                color: '#0f172a',
                marginBottom: '1.5rem',
              }}>
                How It Works
              </h2>
              <p style={{
                fontSize: '1.25rem',
                color: '#64748b',
                maxWidth: 700,
                margin: '0 auto',
              }}>
                Your journey from concept to implementation in three simple steps
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '3rem',
              position: 'relative',
            }}>
              {[
                {
                  step: '01',
                  title: 'Read & Learn',
                  desc: 'Navigate through interactive modules covering AI agent fundamentals, integration patterns, and best practices. Chat with AI to clarify concepts.',
                  icon: '📚',
                },
                {
                  step: '02',
                  title: 'Practice Integration',
                  desc: 'Follow step-by-step guides with real code examples. Test API calls and see instant results in our interactive playground.',
                  icon: '⚙️',
                },
                {
                  step: '03',
                  title: 'Build & Deploy',
                  desc: 'Apply your knowledge to build production-ready applications. Deploy AI-powered features with confidence and scale.',
                  icon: '🚀',
                },
              ].map((item, i) => (
                <div key={i} style={{
                  animation: 'scaleIn 0.8s ease forwards',
                  animationDelay: `${i * 0.2}s`,
                  opacity: 0,
                  position: 'relative',
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '-20px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    fontWeight: 900,
                    color: 'white',
                    boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)',
                  }}>
                    {item.step}
                  </div>

                  <div style={{
                    marginTop: '60px',
                    padding: '3rem 2rem 2rem',
                    background: 'white',
                    borderRadius: 20,
                    border: '2px solid #f1f5f9',
                    textAlign: 'center',
                    minHeight: '280px',
                  }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{item.icon}</div>
                    <h3 style={{
                      fontSize: '1.75rem',
                      fontWeight: 700,
                      color: '#0f172a',
                      marginBottom: '1rem',
                    }}>
                      {item.title}
                    </h3>
                    <p style={{
                      fontSize: '1.05rem',
                      color: '#64748b',
                      lineHeight: 1.6,
                    }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section style={{
          padding: '8rem 2rem',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #d946ef)',
          color: 'white',
          textAlign: 'center',
        }}>
          <div style={{
            maxWidth: 800,
            margin: '0 auto',
            animation: 'scaleIn 0.8s ease forwards',
          }}>
            <h2 style={{
              fontSize: '3.5rem',
              fontWeight: 900,
              marginBottom: '1.5rem',
              lineHeight: 1.2,
            }}>
              Ready to Master AI Agent Skills?
            </h2>
            <p style={{
              fontSize: '1.35rem',
              opacity: 0.95,
              marginBottom: '3rem',
              lineHeight: 1.7,
            }}>
              Start your journey into intelligent application development today.
              Access the full book with interactive modules, chatbot assistance, and real-world examples.
            </p>

            <div style={{
              display: 'flex',
              gap: '1.5rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}>
              <a href="/docs/intro" className="btn-hover" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1.3rem 3rem',
                borderRadius: 12,
                background: 'white',
                color: '#6366f1',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '1.15rem',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
              }}>
                📖 Start Reading Now
                <span style={{ fontSize: '1.5rem' }}>→</span>
              </a>

              <a href="/docs/agent_integration" className="btn-hover" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1.3rem 3rem',
                borderRadius: 12,
                border: '2px solid white',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                color: 'white',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '1.15rem',
              }}>
                💻 View Examples
              </a>
            </div>

            {/* Trust Indicators */}
            <div style={{
              marginTop: '4rem',
              display: 'flex',
              gap: '3rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              opacity: 0.9,
            }}>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 800 }}>1000+</div>
                <div style={{ fontSize: '0.95rem', opacity: 0.8 }}>Active Readers</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 800 }}>12+</div>
                <div style={{ fontSize: '0.95rem', opacity: 0.8 }}>Chapters</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 800 }}>4.9★</div>
                <div style={{ fontSize: '0.95rem', opacity: 0.8 }}>Rating</div>
              </div>
            </div>
          </div>
        </section>
        <ChatWidget />
      </div>
    </Layout>
  );
}
