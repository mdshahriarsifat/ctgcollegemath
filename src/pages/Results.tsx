
import type { FormEvent } from 'react';
import { useState } from 'react';
import { Search, ShieldCheck, FileText } from 'lucide-react';
import { supabase } from '../lib/supabase';

type SubjectResult = {
  code: string;
  title: string;
  grade?: string;
  marks?: number;
};

type StudentResult = {
  student_name: string;
  roll_number: string;
  registration_number: string;
  programme: string;
  year_level: string;
  exam_name: string;
  session: string;
  gpa?: string | number;
  result_status: string;
  subjects?: SubjectResult[];
};

export default function Results() {
  const [roll, setRoll] = useState('');
  const [reg, setReg] = useState('');
  const [session, setSession] = useState('');
  const [exam, setExam] = useState('');
  const [result, setResult] = useState<StudentResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function lookup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setResult(null);

    if (!supabase) {
      setError(
        'The results service has not been configured yet. Please contact the department office.'
      );
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke(
        'student-result-lookup',
        {
          body: {
            roll_number: roll.trim(),
            registration_number: reg.trim(),
            session,
            exam_name: exam,
          },
        }
      );

      if (error) throw error;

      if (!data?.result) {
        throw new Error(
          'No published result matched those details. Please check your entries and try again.'
        );
      }

      setResult(data.result as StudentResult);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to retrieve the result. Please try again later.'
      );
    } finally {
      setLoading(false);
    }
  }

  const subjects = result?.subjects ?? [];

  return (
    <main className="results-page">
      <div className="inner-hero">
        <div className="wrap">
          <div className="eyebrow light">STUDENT SERVICES</div>
          <h1>Examination Results</h1>
          <p>Department of Mathematics · Chittagong College</p>
        </div>
      </div>

      <div className="wrap result-layout">
        <section className="result-search">
          <div className="eyebrow">STUDENT RESULT PORTAL</div>
          <h2>Find your examination result</h2>
          <p>
            Enter your examination details and both identification numbers
            to view your published result.
          </p>

          <form onSubmit={lookup} className="result-form">
            <label>
              Academic session
              <input
                required
                value={session}
                onChange={(e) => setSession(e.target.value)}
                placeholder="e.g. 2024-25"
                autoComplete="off"
              />
            </label>

            <label>
              Examination
              <input
                required
                value={exam}
                onChange={(e) => setExam(e.target.value)}
                placeholder="e.g. 2nd Year Examination"
                autoComplete="off"
              />
            </label>

            <label>
              Roll number
              <input
                required
                value={roll}
                onChange={(e) => setRoll(e.target.value)}
                placeholder="Enter your roll number"
                autoComplete="off"
              />
            </label>

            <label>
              Registration number
              <input
                required
                value={reg}
                onChange={(e) => setReg(e.target.value)}
                placeholder="Enter your registration number"
                autoComplete="off"
              />
            </label>

            <button
              className="btn btn-dark submit-result"
              disabled={loading}
              type="submit"
            >
              {loading ? (
                'Searching…'
              ) : (
                <>
                  <Search size={16} /> Check result
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          <div className="privacy-note">
            <ShieldCheck />
            <span>
              Your details are used only to retrieve the matching published
              result. The portal will not display the full class result list.
            </span>
          </div>
        </section>

        <aside className="result-aside">
          <div className="aside-icon">
            <FileText />
          </div>
          <h3>About the results portal</h3>
          <p>
            Results are uploaded by authorized departmental staff and
            published only after verification.
          </p>

          <div className="aside-rule" />

          <h4>Need assistance?</h4>
          <p>
            Contact the Department of Mathematics office if your result is
            missing or your details do not match.
          </p>
        </aside>
      </div>

      {result && (
        <div className="wrap">
          <section className="result-card">
            <div className="result-card-head">
              <div>
                <div className="eyebrow">OFFICIAL RESULT RECORD</div>
                <h2>{result.student_name}</h2>
                <p>
                  {result.exam_name} · {result.session}
                </p>
              </div>

              <span className="result-status">
                {result.result_status}
              </span>
            </div>

            <div className="result-facts">
              <div>
                <small>Roll number</small>
                <strong>{result.roll_number}</strong>
              </div>

              <div>
                <small>Registration</small>
                <strong>{result.registration_number}</strong>
              </div>

              <div>
                <small>Programme</small>
                <strong>{result.programme}</strong>
              </div>

              <div>
                <small>Year</small>
                <strong>{result.year_level}</strong>
              </div>

              <div>
                <small>GPA / CGPA</small>
                <strong>{result.gpa ?? '—'}</strong>
              </div>
            </div>

            {subjects.length > 0 && (
              <table className="marks-table">
                <thead>
                  <tr>
                    <th>Course code</th>
                    <th>Course title</th>
                    <th>Marks</th>
                    <th>Grade</th>
                  </tr>
                </thead>

                <tbody>
                  {subjects.map((subject, index) => (
                    <tr key={`${subject.code}-${index}`}>
                      <td>{subject.code}</td>
                      <td>{subject.title}</td>
                      <td>{subject.marks ?? '—'}</td>
                      <td>{subject.grade ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            <p className="result-footnote">
              This result is displayed from the department's published
              digital record. Contact the office for official verification.
            </p>
          </section>
        </div>
      )}
    </main>
  );
}
