"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail, Heart, Code2 } from "lucide-react";

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/RahulGrover12",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/rahul-grover-610832216/",
    label: "LinkedIn",
  },
  {
    icon: Twitter,
    href: "https://x.com/rahulgrows",
    label: "X (Twitter)",
  },
  {
    icon: Code2,
    href: "https://leetcode.com/RahulGrover12/",
    label: "LeetCode",
  },
  {
    icon: Mail,
    href: "mailto:groverrahul47@gmail.com",
    label: "Email",
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-muted flex items-center gap-1"
          >
            &copy; {currentYear} Rahul Grover. Built with
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
          </motion.p>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="p-2 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground text-muted transition-all"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
