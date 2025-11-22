import Link from "next/link";
import { dataSections } from "@/lib/datasheet";

export default function HomePage() {
  return (
    <main className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Neptune Strategy Office</p>
          <h1>Neptune Business Plan – Piktochart Data Sheet</h1>
          <p className="lede">
            Structured datasets, chart recommendations, and color guidance designed for fast import into Piktochart or
            other visualization tools. Download the PDF-ready package or review the data sections below.
          </p>
        </div>
        <Link className="download" href="/api/neptune-datasheet">
          Download PDF
        </Link>
      </header>

      <div className="info-banner">
        <strong>How to use:</strong>
        <span>
          Copy tables directly or upload the PDF into Piktochart; apply the listed color palettes to maintain the
          Neptune brand system across charts.
        </span>
      </div>

      {dataSections.map((section) => (
        <section key={section.id} className="section-card">
          <header className="section-heading">
            <h2>{section.title}</h2>
            <div className="chart-meta">
              <span className="chart-type">{section.chartType}</span>
              <span className="color-coding">{section.colorCoding}</span>
            </div>
          </header>
          {section.description && <p className="description">{section.description}</p>}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  {section.columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.rows.map((row, index) => (
                  <tr key={`${section.id}-${index}`}>
                    {section.columns.map((column) => (
                      <td key={`${section.id}-${index}-${column}`}>{row[column] ?? "—"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {section.insights && section.insights.length > 0 && (
            <div className="insights">
              <h3>Chart-ready insights</h3>
              <ul>
                {section.insights.map((insight, index) => (
                  <li key={index}>{insight}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      ))}
    </main>
  );
}
