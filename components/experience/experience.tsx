import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/animations/reveal";

const experience = [
  {
    period: "2025 — Present",
    role: "Quality Assurance Analyst (Compliance & Governance)",
    company: "Royal Mail Group",
    description: [
      "Managed supplier compliance workflows, ensuring timely resolution of operational issues and governance requirements. ",
      "Produced monthly compliance and supplier performance reports that supported service review meetings and operational decision-making. ",
      "Performed financial reconciliations, compliance checks, and variance analysis across ordering and invoicing processes. ",
      "Maintained accurate CRM records and ensured high standards of data quality and operational integrity. ",
      "Identified process improvement opportunities by analysing supplier feedback and implementing corrective actions. ",
      "Supported nationwide operational compliance through data analysis, reporting, and governance activities."
    ],
  },
  {
    period: "2023 — 2025",
    role: "Data & Compliance Analyst",
    company: "Soccernity Ltd",
    description: [
      "Collected, cleansed, and analysed large datasets to support compliance monitoring and business decision-making. ",
      "Designed dashboards to monitor compliance KPIs, supplier performance, and operational risks. ", 
      "Conducted data quality reviews, compliance audits, and GDPR checks. ",
      "Collaborated with Finance, Operations, and IT teams to strengthen governance controls. ",
      "Supported investigations and risk assessments by producing evidence-based reports."
      ],
  },
  {
    period: "2021 — 2023",
    role: "Compliance & Governance Officer",
    company: "GotoHub",
    description: [
      "Developed governance frameworks aligned with organisational policies and regulatory requirements. ",
      "Conducted compliance audits and risk assessments to improve operational controls. ",
      "Produced executive dashboards and compliance reports highlighting trends and mitigation strategies. ",
      "Supported internal investigations and delivered compliance awareness training. ",
      "Collaborated across teams to embed governance into business processes."
      ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-32">
      <Reveal direction="left">
        <Container>
          <SectionHeading
            eyebrow="Experience"
            title="A career built around data, governance and technology."
          />
  
          <div className="mt-20 space-y-8">
            {experience.map((job) => (
              <div
                key={job.role}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition hover:border-violet-500/40"
              >
                <p className="text-sm text-violet-400">{job.period}</p>
            
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  {job.role}
                </h3>
            
                <p className="mt-1 text-slate-400">{job.company}</p>
            
                <p className="mt-6 leading-8 text-slate-300">
                  {job.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}