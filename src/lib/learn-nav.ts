import type { NavGroup } from '../components/layout/AppSidebar'

/**
 * Single source of truth for the learning app's sidebar navigation.
 * Used by LearnShell (every learner page) so the nav stays consistent.
 */
export const LEARN_NAV: NavGroup[] = [
  {
    // Jenjang belajar, urut dari paling dasar → paling dalam.
    heading: 'Jenjang belajar',
    items: [
      { href: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
      { href: '/kenalan', label: 'Basic', icon: 'hello', badge: 'Mulai' },
      { href: '/week', label: 'Fundamental', icon: 'roadmap' },
      { href: '/sesi', label: 'Course: Agentic AI', icon: 'course' },
    ],
  },
  {
    heading: 'Materi',
    items: [
      { href: '/tooling', label: 'Tooling Gratis', icon: 'skills', badge: 'Gratis' },
      { href: '/workshop', label: 'Workshop', icon: 'workshop' },
      { href: '/mentoring', label: 'Mentoring 1-on-1', icon: 'mentoring' },
      { href: '/artikel', label: 'Artikel', icon: 'article' },
      { href: '/kabar', label: 'Kabar AI', icon: 'article' },
      { href: '/skills', label: 'Skills', icon: 'skills' },
      { href: '/kenalan/skills', label: 'Skill Pack', icon: 'pack' },
      { href: '/playbook', label: 'Playbook', icon: 'playbook' },
    ],
  },
  {
    heading: 'Tools',
    items: [
      { href: '/aku', label: 'aku.md', icon: 'aku' },
      { href: '/agent', label: 'agent.md', icon: 'agent' },
    ],
  },
]
