import { useEffect } from 'react';
import { matchPath, useLocation } from 'react-router-dom';

const ROUTE_METADATA = [
  {
    pattern: '/',
    title: 'Eduvia — Peer-to-Peer Skill Exchange & Learning Platform',
    description: 'Eduvia is a credit-based peer-to-peer learning platform. Teach courses, share skills, earn credits, and learn from peers worldwide.',
  },
  {
    pattern: '/login',
    title: 'Login | Eduvia',
    description: 'Sign in to your Eduvia account to access your courses, learning credits, messages, and scheduled sessions.',
  },
  {
    pattern: '/signup',
    title: 'Create Account | Eduvia',
    description: 'Join Eduvia for free and start exchanging skills, teaching courses, and learning with peers using credits.',
  },
  {
    pattern: '/register',
    title: 'Create Account | Eduvia',
    description: 'Join Eduvia for free and start exchanging skills, teaching courses, and learning with peers using credits.',
  },
  {
    pattern: '/forgot-password',
    title: 'Forgot Password | Eduvia',
    description: 'Request a recovery PIN code to reset your Eduvia account password.',
  },
  {
    pattern: '/reset-password',
    title: 'Reset Password | Eduvia',
    description: 'Set a new password for your Eduvia account using your recovery PIN code.',
  },
  {
    pattern: '/search',
    title: 'Explore Courses & Skills | Eduvia',
    description: 'Browse peer-taught courses and skills across technology, design, languages, business, and more on Eduvia.',
  },
  {
    pattern: '/skills',
    title: 'Explore Courses & Skills | Eduvia',
    description: 'Browse peer-taught courses and skills across technology, design, languages, business, and more on Eduvia.',
  },
  {
    pattern: '/courses/:id/learn',
    title: 'Course Player | Eduvia',
    description: 'Watch course lessons, track your progress, and book doubt sessions on Eduvia.',
  },
  {
    pattern: '/courses/:id',
    title: 'Course Details | Eduvia',
    description: 'View course curriculum, instructor profile, student reviews, and credit enrollment details on Eduvia.',
  },
  {
    pattern: '/dashboard',
    title: 'Dashboard | Eduvia',
    description: 'Track your active courses, upcoming peer sessions, credit balance, and personalized recommendations on Eduvia.',
  },
  {
    pattern: '/my-courses',
    title: 'My Courses | Eduvia',
    description: 'Continue learning from your enrolled courses and track completion progress on Eduvia.',
  },
  {
    pattern: '/teacher/studio/courses/new',
    title: 'Create Course — Teacher Studio | Eduvia',
    description: 'Publish a new peer-taught course and share your expertise with learners on Eduvia.',
  },
  {
    pattern: '/teacher/studio/courses/:id/edit',
    title: 'Edit Course — Teacher Studio | Eduvia',
    description: 'Update your course details, lessons, and publishing status in the Eduvia Teacher Studio.',
  },
  {
    pattern: '/teacher/studio',
    title: 'Teacher Studio | Eduvia',
    description: 'Manage your published courses, video lessons, student enrollments, and doubt sessions on Eduvia.',
  },
  {
    pattern: '/profile',
    title: 'Profile Settings | Eduvia',
    description: 'Customize your Eduvia profile, avatar, bio, skills, and portfolio links.',
  },
  {
    pattern: '/profile-setup',
    title: 'Profile Settings | Eduvia',
    description: 'Customize your Eduvia profile, avatar, bio, skills, and portfolio links.',
  },
  {
    pattern: '/bookings',
    title: 'My Schedule & Sessions | Eduvia',
    description: 'View and manage your upcoming 1-on-1 peer learning sessions and reviews on Eduvia.',
  },
  {
    pattern: '/wallet',
    title: 'Credits & Wallet | Eduvia',
    description: 'Check your Eduvia credit balance and transaction history for teaching and learning.',
  },
  {
    pattern: '/credits',
    title: 'Credits & Wallet | Eduvia',
    description: 'Check your Eduvia credit balance and transaction history for teaching and learning.',
  },
  {
    pattern: '/messages',
    title: 'Messages | Eduvia',
    description: 'Chat directly with instructors and fellow learners on Eduvia.',
  },
  {
    pattern: '/achievements',
    title: 'Achievements | Eduvia',
    description: 'View your learning milestones, teaching badges, and progress achievements on Eduvia.',
  },
  {
    pattern: '/admin',
    title: 'Admin Panel | Eduvia',
    description: 'Manage members, courses, moderation reports, and platform settings on Eduvia.',
  },
  {
    pattern: '/u/:username',
    title: 'Member Profile | Eduvia',
    description: 'View member skills, courses, portfolio projects, and peer reviews on Eduvia.',
  },
  {
    pattern: '/about',
    title: 'About Us | Eduvia',
    description: 'Learn how Eduvia democratizes education through credit-based peer-to-peer skill exchange.',
  },
  {
    pattern: '/contact',
    title: 'Contact Support | Eduvia',
    description: 'Get in touch with the Eduvia support team for help with your account, courses, or credits.',
  },
  {
    pattern: '/faq',
    title: 'Frequently Asked Questions | Eduvia',
    description: 'Find answers to common questions about earning credits, booking sessions, and teaching on Eduvia.',
  },
  {
    pattern: '/privacy',
    title: 'Privacy Policy | Eduvia',
    description: 'Read how Eduvia collects, protects, and handles your account and learning data.',
  },
  {
    pattern: '/terms',
    title: 'Terms of Service | Eduvia',
    description: 'Review the community guidelines and terms of service for using Eduvia.',
  },
];

const NOT_FOUND_METADATA = {
  title: '404 - Page Not Found | Eduvia',
  description: 'The page you requested could not be found on Eduvia. Explore courses or return to the homepage.',
};

export const PageMetadata = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const matched = ROUTE_METADATA.find((route) =>
      matchPath({ path: route.pattern, end: true }, pathname)
    );
    const { title, description } = matched || NOT_FOUND_METADATA;

    document.title = title;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);
  }, [pathname]);

  return null;
};

export default PageMetadata;
