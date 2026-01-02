"use client";

import { motion } from "framer-motion";
import { Quote, User } from "lucide-react";

interface Testimonial {
  id: string;
  content: string;
  author: string;
  role: string;
  placeholder: boolean;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    content:
      "An excellent developer who understands both the technical requirements and business context. Delivered clean, well-documented code that was easy to maintain and extend.",
    author: "Sample Reviewer",
    role: "Technical Lead",
    placeholder: true,
  },
  {
    id: "2",
    content:
      "Great at debugging complex issues and finding the root cause quickly. Very thorough in testing and validation before delivery. A reliable team member.",
    author: "Sample Reviewer",
    role: "Engineering Manager",
    placeholder: true,
  },
  {
    id: "3",
    content:
      "Strong backend skills with a good understanding of API design and database optimization. Communicates clearly and keeps stakeholders informed of progress.",
    author: "Sample Reviewer",
    role: "Product Manager",
    placeholder: true,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            What People <span className="gradient-text">Say</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Feedback from colleagues and collaborators on working together.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                className="h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 flex flex-col"
                whileHover={{ y: -4 }}
              >
                {/* Quote Icon */}
                <div className="mb-4">
                  <div className="inline-flex p-2 rounded-xl bg-primary/10 text-primary">
                    <Quote className="w-5 h-5" />
                  </div>
                </div>

                {/* Content */}
                <p className="text-muted flex-1 mb-6 leading-relaxed">
                  &quot;{testimonial.content}&quot;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                    <User className="w-5 h-5 text-muted" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground text-sm">
                      {testimonial.author}
                    </p>
                    <p className="text-xs text-muted">{testimonial.role}</p>
                  </div>
                </div>

                {/* Placeholder Badge */}
                {testimonial.placeholder && (
                  <div className="mt-4">
                    <span className="text-xs text-muted-foreground italic">
                      Sample testimonial (replace later)
                    </span>
                  </div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
