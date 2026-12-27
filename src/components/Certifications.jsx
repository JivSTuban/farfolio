import { ScrollText } from 'lucide-react';

const certifications = [
    {
        title: "Oracle Cloud Infrastructure 2026 Certified Foundations Associate",
        company: "Oracle",
    },
    {
        title: "Google Ads Measurement Certification",
        company: "Google Skillshop",
        url: "https://skillshop.credential.net/c7d0d3fe-329e-467c-adab-a15ecf0c8bcb"
    },
    {
        title: "Digital Marketing",
        company: "HubSpot Academy",
    },
    {
        title: "Social Media Marketing",
        company: "HubSpot Academy",
    },
    {
        title: "Server-side Tagging",
        company: "Stape Academy",
    },
    {
        title: "AWS Knowledge: Serverless",
        company: "AWS Training and Certification",
        url: "https://www.credly.com/badges/0ddfff3f-15f2-40ff-b837-f19c1d9f9e08"
    },
    {
        title: "LFD121: Developing Secure Software",
        company: "The Linux Foundation",
        url: "https://www.credly.com/badges/5767f5be-1911-4536-b9bd-582cc9956689"
    },
    {
        title: "LFEL1012: Secure AI/ML-Driven Software Development",
        company: "The Linux Foundation",
        url: "https://www.credly.com/badges/9ede04ca-af45-4646-8894-0f800dc32e5c"
    },
    {
        title: "OWASP API Security Top 10 and Beyond",
        company: "APIsec University",
        url: "https://www.credly.com/badges/74120d85-7566-4e91-81e2-e585f38e7c45"
    },
    {
        title: "API Security Fundamentals",
        company: "APIsec University",
        url: "https://www.credly.com/badges/7cfcd342-f914-4763-8567-afc8a36336d3"
    },
    {
        title: "Artificial Intelligence Fundamentals",
        company: "IBM SkillsBuild",
        url: "https://www.credly.com/badges/2d2af987-eb1b-4131-9632-2ce7f2ea1289"
    },
    {
        title: "AWS Knowledge: AI-Driven Development Lifecycle Foundations",
        company: "AWS Training and Certification",
        url: "https://www.credly.com/badges/4dce5ee8-c6fa-4e0e-be81-3eaad5355d46"
    },
    {
        title: "AWS Knowledge: Cloud Essentials",
        company: "AWS Training and Certification",
        url: "https://www.credly.com/badges/3473f7e5-cf91-480b-a039-74731d190a5b"
    },
    {
        title: "AWS Knowledge: Compute",
        company: "AWS Training and Certification",
        url: "https://www.credly.com/badges/f5f1a375-063c-44a2-b477-4f0a23aeb96a"
    },
    {
        title: "Claude Code in Action, Building with the Claude API, Model Context Protocol (Intro and Advanced), Agent Skills, Subagents (18 certificates, Jun 2026)",
        company: "Anthropic Academy",
    },
    {
        title: "AWS Academy Graduate - Cloud Architecting",
        company: "AWS Academy",
        url: "https://www.credly.com/badges/6083d1f9-dc58-4b00-862b-1aa30d1776d6/public_url"
    },
    {
        title: "AWS Academy Graduate - Cloud Foundations",
        company: "AWS Academy",
        url: "https://www.credly.com/badges/1ea99f04-5769-4b9a-b8c2-a1561d48a3f9/linked_in_profile"
    },
    {
        title: "Foundational C# with Microsoft",
        company: "freeCodeCamp",
        url: "https://www.freecodecamp.org/certification/fcc85b5b5e9-022c-432e-83b0-35818759be8a/foundational-c-sharp-with-microsoft"
    },
    {
        title: "Java Object Oriented Programming Certification 2024",
        company: "Codechum",
        url: "https://github.com/JivSTuban/farfolio/blob/main/public/certificates/Tuban_OOP_CertificationExam"
    },
    {
        title: "Digital Skills: User Experience",
        company: "Accenture",
        url: "https://github.com/JivSTuban/farfolio/blob/main/public/certificates/Tuban_UXUI_Cert.pdf"
    },
    {
        title: "Python and Django Full Stack Web Developer Bootcamp",
        company: "Udemy",
        url: "https://github.com/JivSTuban/farfolio/blob/main/public/certificates/Tuban_Django_Cert.pdf"
    },
    {
        title: "The Complete 2023 PHP Full Stack Web Developer Bootcamp",
        company: "Udemy",
        url: "https://github.com/JivSTuban/farfolio/blob/main/public/certificates/Tuban_PHP_cert.pdf"
    },
    {
        title: "Complete Guide to Web API in .NET 8: Master API Development",
        company: "Udemy",
        url: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-c58b53d0-8d58-4548-8446-b773102b99f6.pdf"
    },
    {
        title: "Angular - The Complete Guide (2025 Edition)",
        company: "Udemy",
        url: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-a487006a-637e-4e7b-b781-8df5bbdf932a.pdf"
    },
];

const Certifications = () => (
  <section>
    <h2 className="mb-4 flex items-center gap-2 text-2xl sm:text-3xl font-bold text-zinc-800">
      <ScrollText className="h-7 w-7 sm:h-8 sm:w-8" /> Certifications
    </h2>
    <ul className="list-inside list-disc space-y-2 text-sm sm:text-base text-gray-600">
      {certifications.map((cert, index) => (
        <li key={index}>
          {cert.url ? (
            <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
              {cert.title}
            </a>
          ) : (
            cert.title
          )} - {cert.company}
        </li>
      ))}
    </ul>
  </section>
);

export default Certifications;
