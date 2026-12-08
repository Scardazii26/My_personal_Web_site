/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { content, ProjectModel } from './content.ts';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { InsightsSection } from './components/InsightsSection.tsx';
import { ProjectsSection } from './components/ProjectsSection.tsx';
import { ProjectCaseStudy } from './components/ProjectCaseStudy.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { Footer } from './components/Footer.tsx';
import { NotFound } from './components/NotFound.tsx';
import { PortfolioGuideChat } from './components/PortfolioGuideChat.tsx';

export default function App() {
  const [activeProject, setActiveProject] = useState<ProjectModel | null>(null);
  const [is404, setIs404] = useState<boolean>(false);

  // Analisa a URL (Hash Routing puro e estático, compatível com GitHub Pages)
  useEffect(() => {
    const handleHashRouting = () => {
      const hash = window.location.hash;

      if (hash.startsWith('#/projeto/')) {
        const slug = hash.replace('#/projeto/', '').split('?')[0];
        const found = content.projectsSection.items.find((p) => p.slug === slug);
        if (found) {
          setActiveProject(found);
          setIs404(false);
          const brand = content.hero.fullName.replace(/\[PREENCHER:\s*|\]/g, '').trim() || 'Operações & Logística';
          document.title = `${found.title.replace(/\[PREENCHER:\s*|\]/g, '')} | ${brand}`;
        } else {
          setActiveProject(null);
          setIs404(true);
          const brand = content.hero.fullName.replace(/\[PREENCHER:\s*|\]/g, '').trim() || 'Operações & Logística';
          document.title = `Página não encontrada | ${brand}`;
        }
      } else {
        setActiveProject(null);
        setIs404(false);
        document.title = content.meta.title.replace(/\[PREENCHER:\s*|\]/g, '');

        // Se for âncora da home (ex: #projetos, #sobre, #contato)
        if (hash && hash.length > 1 && !hash.startsWith('#/')) {
          const anchorElement = document.querySelector(hash);
          if (anchorElement) {
            anchorElement.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };

    handleHashRouting();
    window.addEventListener('hashchange', handleHashRouting);
    return () => window.removeEventListener('hashchange', handleHashRouting);
  }, []);

  const handleNavigateHome = (targetAnchor?: string) => {
    setActiveProject(null);
    setIs404(false);

    if (targetAnchor) {
      window.location.hash = targetAnchor;
      const targetEl = document.getElementById(targetAnchor);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.location.hash = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectProject = (project: ProjectModel) => {
    window.location.hash = `#/projeto/${project.slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentViewType = is404 ? '404' : activeProject ? 'project' : 'home';

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans">
      <Header
        currentView={currentViewType}
        onNavigateHome={handleNavigateHome}
      />

      <PortfolioGuideChat
        currentView={currentViewType}
        activeProject={activeProject}
        onNavigateHome={handleNavigateHome}
        onSelectProject={handleSelectProject}
      />

      <div className="flex-1 transition-opacity duration-300 ease-out">
        {is404 ? (
          <NotFound onGoHome={() => handleNavigateHome('inicio')} />
        ) : activeProject ? (
          <ProjectCaseStudy
            project={activeProject}
            onBack={() => handleNavigateHome('projetos')}
          />
        ) : (
          <main>
            {/* 1. Hero com fundo azul industrial */}
            <Hero onScrollToProjects={() => handleNavigateHome('projetos')} />

            {/* 2. Sobre (trajetória, visão operacional e competências) */}
            <AboutSection />

            {/* 3. Insights (publicações do LinkedIn) */}
            <InsightsSection />

            {/* 4. Projetos (grade de casos de estudo) */}
            <ProjectsSection onSelectProject={handleSelectProject} />

            {/* 4. Contato (links diretos sem formulário) */}
            <ContactSection />
          </main>
        )}
      </div>

      <Footer />
    </div>
  );
}
