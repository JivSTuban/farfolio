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
      <main className="c-space mx-auto flex min-h-dvh max-w-3xl flex-col items-center justify-center text-center">
        <h1 className="head-text">This page broke.</h1>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/" className="btn m-0 bg-white font-medium text-black">Load it again</a>
          <a href="/resume/Jiv_Tuban_Resume.pdf" className="btn m-0">Resume PDF</a>
          <a href={`mailto:${person.email}`} className="btn m-0">Email me</a>
        </div>
      </main>
    );
  }
}
