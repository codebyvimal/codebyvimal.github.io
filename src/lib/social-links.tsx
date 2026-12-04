import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { Mail } from 'lucide-react';
import { email, github } from './data';

export const socialLinks = [
  { name: 'X', url: 'https://x.com/codebyvimal', icon: <FaXTwitter /> },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/codebyvimal', icon: <FaLinkedin /> },
  { name: 'GitHub', url: github, icon: <FaGithub /> },
  { name: 'LeetCode', url: 'https://leetcode.com/u/code_by_vimal/', icon: <SiLeetcode /> },
  { name: 'Email', url: 'mailto:' + email, icon: <Mail size={14} /> },
];
