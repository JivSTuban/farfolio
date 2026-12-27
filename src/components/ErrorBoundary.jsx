/* eslint-disable react/prop-types */
import { Component } from 'react';
import { person } from '../data/profile.js';

// If the page breaks, a visitor still gets the two things they came for: the resume and an address.
export default class ErrorBoundary extends Component {
  state = { broken: false };

  static getDerivedStateFromError() {
    return { broken: true };
  }

  render() {
    if (!this.state.broken) return this.props.children;
    return (
      <main className="wrap flex min-h-dvh flex-col justify-center py-20">
        <h1 className="display text-[clamp(3.25rem,9.6vw,9.5rem)]">This page broke.</h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="/" className="btn bg-ink text-white">Load it again</a>
          <a href="/resume/Jiv_Tuban_Resume.pdf" className="btn border-2 border-ink">Resume PDF</a>
          <a href={`mailto:${person.email}`} className="btn border-2 border-ink">Email me</a>
        </div>
      </main>
    );
  }
}
