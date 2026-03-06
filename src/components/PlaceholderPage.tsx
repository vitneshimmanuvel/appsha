import React, { useMemo, useState } from 'react';
import { ArrowLeft, Clock, CheckCircle, UserCheck, DollarSign, FileText, UserPlus } from 'lucide-react';
import { useNavigate, useParams, useLocation, Link } from 'react-router-dom';
import BottomNav from './BottomNav';
import { MOCK_WORKERS } from '../lib/mockData';
import { toast } from 'react-toastify';

interface PlaceholderPageProps {
  title: string;
  showNav?: boolean;
}

const sampleJobs = [
  {
    id: 'j1',
    title: 'Full-time Maid (Adyar)',
    type: 'Maid',
    salary: '₹8,500/mo',
    distance: '2.4 km',
    when: 'Starts 2026-03-10',
  },
  {
    id: 'j2',
    title: 'Part-time Cook (T. Nagar)',
    type: 'Cook',
    salary: '₹1,000/day',
    distance: '4.0 km',
    when: 'Starts 2026-03-12',
  },
  {
    id: 'j3',
    title: 'Babysitter (Nungambakkam)',
    type: 'Babysitter',
    salary: '₹10,000/mo',
    distance: '3.1 km',
    when: 'Starts 2026-03-15',
  },
];

const samplePlacements = [
  { id: 'p1', worker: 'Lakshmi S.', employer: 'Priya R.', start: '2025-11-01', commission: '₹500' },
  { id: 'p2', worker: 'Murugan K.', employer: 'Ramesh T.', start: '2026-01-05', commission: '₹800' },
];

const sampleComplaints = [
  { id: 'c1', type: 'Worker absence', worker: 'Priya R.', status: 'Open' },
  { id: 'c2', type: 'Salary dispute', worker: 'Ramesh T.', status: 'Resolved' },
];

const PlaceholderPage = ({ title, showNav = true }: PlaceholderPageProps) => {
  const navigate = useNavigate();
  const params = useParams();
  const location = useLocation();

  const pageKey = useMemo(() => {
    if (location.pathname.startsWith('/worker/')) return 'worker-profile';
    if (location.pathname.startsWith('/worker-app')) return 'worker-app';
    if (location.pathname.startsWith('/agent-app')) return 'agent-app';
    if (location.pathname.startsWith('/admin-dashboard')) return 'admin';
    if (location.pathname === '/jobs') return 'jobs';
    if (location.pathname === '/profile') return 'profile';
    return 'coming-soon';
  }, [location.pathname]);

  // Simple local state for agent worker registration demo
  const [regData, setRegData] = useState({
    name: '',
    age: '',
    category: '',
    experience: '',
    languages: '',
    salary: '',
  });

  function handleRegisterSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!regData.name || !regData.category) {
      toast.error('Please fill name and category');
      return;
    }
    toast.success(`Worker ${regData.name} registered (demo)`);
    setRegData({ name: '', age: '', category: '', experience: '', languages: '', salary: '' });
  }

  function handleApprove(item: string) {
    toast.success(`${item} approved (demo)`);
  }

  function handleReplaceEmergency() {
    toast.info('Emergency replacement requested — showing nearest replacement (demo).');
  }

  const worker = params.id ? MOCK_WORKERS.find((w) => w.id === params.id) : undefined;

  return (
    <div className="flex flex-col h-full bg-background relative">
      <header className="px-6 py-4 border-b border-border flex items-center bg-background/90 backdrop-blur-md z-10 sticky top-0">
        <button onClick={() => navigate(-1)} className="mr-4 p-2 -ml-2 hover:bg-muted rounded-full transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-semibold">{title}</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        {pageKey === 'coming-soon' && (
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-6">
              <Clock className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Coming Soon</h2>
            <p className="text-muted-foreground text-sm max-w-[320px]">
              This module ({title}) is a structural demo. Use Meku to generate the full content and interactive flows for this page or choose another demo module.
            </p>
          </div>
        )}

        {pageKey === 'worker-app' && (
          <section className="space-y-5">
            <h2 className="text-lg font-semibold">Worker Dashboard (Demo)</h2>

            <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
              <h3 className="font-medium">Available Jobs Near You</h3>
              <div className="space-y-3">
                {sampleJobs.map((j) => (
                  <div key={j.id} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                    <div>
                      <div className="font-semibold">{j.title}</div>
                      <div className="text-xs text-muted-foreground">{j.type} • {j.distance}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{j.salary}</div>
                      <button
                        onClick={() => toast.success('Applied to job (demo)')}
                        className="mt-2 text-xs bg-primary text-primary-foreground px-3 py-1 rounded-lg"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-4">
              <h3 className="font-medium mb-3">Interview Requests</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                  <div>
                    <div className="font-semibold">Interview with Priya R.</div>
                    <div className="text-xs text-muted-foreground">Tomorrow • 10:00 AM</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => toast.success('Accepted interview (demo)')} className="px-3 py-1 rounded-lg bg-secondary text-secondary-foreground text-xs">Accept</button>
                    <button onClick={() => toast.info('Rejected interview (demo)')} className="px-3 py-1 rounded-lg bg-muted text-xs">Reject</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-4">
              <h3 className="font-medium">Current Employer</h3>
              <div className="mt-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center text-sm font-semibold">PR</div>
                  <div>
                    <div className="font-semibold">Priya R.</div>
                    <div className="text-xs text-muted-foreground">Adyar, Chennai • ₹8,000/mo</div>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button onClick={() => toast.success('Marked attendance (demo)')} className="px-3 py-2 rounded-lg bg-primary text-primary-foreground text-sm">Mark Present</button>
                  <button onClick={handleReplaceEmergency} className="px-3 py-2 rounded-lg bg-accent text-accent-foreground text-sm">Emergency Replace</button>
                </div>
              </div>
            </div>
          </section>
        )}

        {pageKey === 'agent-app' && (
          <section className="space-y-5">
            <h2 className="text-lg font-semibold">Agent Dashboard (Demo)</h2>

            <div className="bg-card border border-border rounded-2xl p-4">
              <h3 className="font-medium mb-3 flex items-center gap-2"><UserPlus /> Register Worker</h3>
              <form onSubmit={handleRegisterSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <input value={regData.name} onChange={(e) => setRegData({ ...regData, name: e.target.value })} placeholder="Name" className="p-2 bg-background border border-border rounded-md text-sm w-full" />
                  <input value={regData.age} onChange={(e) => setRegData({ ...regData, age: e.target.value })} placeholder="Age" className="p-2 bg-background border border-border rounded-md text-sm w-full" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input value={regData.category} onChange={(e) => setRegData({ ...regData, category: e.target.value })} placeholder="Category (Maid/Cook)" className="p-2 bg-background border border-border rounded-md text-sm w-full" />
                  <input value={regData.experience} onChange={(e) => setRegData({ ...regData, experience: e.target.value })} placeholder="Experience (yrs)" className="p-2 bg-background border border-border rounded-md text-sm w-full" />
                </div>
                <input value={regData.languages} onChange={(e) => setRegData({ ...regData, languages: e.target.value })} placeholder="Languages" className="p-2 bg-background border border-border rounded-md text-sm w-full" />
                <div className="flex justify-between items-center">
                  <button type="submit" className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm">Register (demo)</button>
                  <button onClick={() => toast.info('Bulk upload (demo)')} className="px-3 py-2 bg-muted rounded-lg text-sm">Bulk Upload</button>
                </div>
              </form>
            </div>

            <div className="bg-card border border-border rounded-2xl p-4">
              <h3 className="font-medium">Placement History</h3>
              <div className="mt-3 space-y-2">
                {samplePlacements.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                    <div>
                      <div className="font-semibold">{p.worker}</div>
                      <div className="text-xs text-muted-foreground">{p.employer} • {p.start}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{p.commission}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-4">
              <h3 className="font-medium">Commission Report</h3>
              <div className="mt-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">Total earnings (month)</div>
                  <div className="font-semibold">₹5,600</div>
                </div>
                <div className="mt-3 text-xs text-muted-foreground">Detailed CSV export and monthly breakdown are available in the full agent module (demo).</div>
              </div>
            </div>
          </section>
        )}

        {pageKey === 'admin' && (
          <section className="space-y-5">
            <h2 className="text-lg font-semibold">Admin Dashboard (Demo)</h2>

            <div className="grid grid-cols-1 gap-4">
              <div className="bg-card border border-border rounded-2xl p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium">Worker Database</h3>
                    <div className="text-xs text-muted-foreground">{MOCK_WORKERS.length} workers in demo</div>
                  </div>
                  <button onClick={() => toast.success('Exported workers (demo)')} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm">Export</button>
                </div>

                <div className="mt-3 space-y-2">
                  {MOCK_WORKERS.map((w) => (
                    <div key={w.id} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                      <div>
                        <div className="font-semibold">{w.name}</div>
                        <div className="text-xs text-muted-foreground">{w.role} • {w.experience}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {!w.verified ? (
                          <button onClick={() => handleApprove(w.name)} className="px-3 py-1 rounded-lg bg-secondary text-secondary-foreground text-sm">Verify</button>
                        ) : (
                          <div className="flex items-center gap-1 text-sm text-muted-foreground"><CheckCircle className="w-4 h-4 text-secondary" /> Verified</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium">Complaints</h3>
                    <div className="text-xs text-muted-foreground">{sampleComplaints.length} demo records</div>
                  </div>
                  <button onClick={() => toast.success('Filtered complaints (demo)')} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm">Filter</button>
                </div>

                <div className="mt-3 space-y-2">
                  {sampleComplaints.map((c) => (
                    <div key={c.id} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                      <div>
                        <div className="font-semibold">{c.type}</div>
                        <div className="text-xs text-muted-foreground">{c.worker}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-xs text-muted-foreground">{c.status}</div>
                        {c.status !== 'Resolved' && (
                          <button onClick={() => toast.success('Marked resolved (demo)')} className="px-3 py-1 rounded-lg bg-secondary text-secondary-foreground text-sm">Resolve</button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-4">
                <h3 className="font-medium mb-2">Quick Actions</h3>
                <div className="flex gap-2">
                  <button onClick={() => toast.success('Assigned worker (demo)')} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg flex items-center gap-2"><UserCheck /> Assign</button>
                  <button onClick={() => toast.success('Suspended account (demo)')} className="px-3 py-2 bg-destructive text-destructive-foreground rounded-lg flex items-center gap-2"><FileText /> Suspend</button>
                </div>
              </div>
            </div>
          </section>
        )}

        {pageKey === 'jobs' && (
          <section className="space-y-5">
            <h2 className="text-lg font-semibold">Jobs (Demo)</h2>

            <div className="flex gap-2">
              <button onClick={() => toast.info('Post Job dialog (demo)')} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg">Post Job</button>
              <button onClick={() => toast.info('Filter jobs (demo)')} className="px-4 py-2 bg-muted rounded-lg">Filters</button>
            </div>

            <div className="space-y-3">
              {sampleJobs.map((j) => (
                <div key={j.id} className="bg-card border border-border p-4 rounded-2xl">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-semibold">{j.title}</div>
                      <div className="text-xs text-muted-foreground">{j.type} • {j.when}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{j.salary}</div>
                      <div className="text-xs text-muted-foreground">{j.distance}</div>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => toast.success('Request sent to worker (demo)')} className="px-3 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm">Invite</button>
                    <button onClick={() => toast.info('Shared job link (demo)')} className="px-3 py-2 bg-muted rounded-lg text-sm">Share</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {pageKey === 'profile' && (
          <section className="space-y-5">
            <h2 className="text-lg font-semibold">Your Profile (Demo)</h2>
            <div className="bg-card border border-border rounded-2xl p-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center font-semibold">PR</div>
                <div>
                  <div className="font-semibold">Priya R.</div>
                  <div className="text-xs text-muted-foreground">Adyar, Chennai</div>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <div>Subscription</div>
                  <div className="font-medium">Premium • ₹399/mo</div>
                </div>

                <div className="flex justify-between text-sm text-muted-foreground">
                  <div>Current Workers</div>
                  <div className="font-medium">2</div>
                </div>

                <div className="mt-3 flex gap-2">
                  <button onClick={() => toast.info('Edit profile (demo)')} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg">Edit</button>
                  <button onClick={() => toast.warn('Logged out (demo)')} className="px-3 py-2 bg-muted rounded-lg">Logout</button>
                </div>
              </div>
            </div>
          </section>
        )}

        {pageKey === 'worker-profile' && (
          <section>
            {!worker ? (
              <div className="text-center py-10">
                <div className="mb-3 text-muted-foreground">Worker not found in demo data</div>
                <Link to="/search" className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-lg">Back to Search</Link>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-card border border-border rounded-2xl p-4 flex gap-4">
                  <img src={worker.image} alt={worker.name} className="w-24 h-24 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{worker.name}</h3>
                        <div className="text-sm text-muted-foreground">{worker.role}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold">{worker.salary}</div>
                        <div className="text-xs text-muted-foreground">{worker.distance}</div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                      <div>{worker.experience} exp</div>
                      <div>•</div>
                      <div>{worker.reviews} reviews</div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button onClick={() => toast.success('Hired (demo)')} className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg">Hire</button>
                      <button onClick={() => toast.info('Interview scheduled (demo)')} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg">Schedule</button>
                      <button onClick={() => toast.warn('Reported (demo)')} className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg">Report</button>
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-2xl p-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium">About</h4>
                    <div className="text-xs text-muted-foreground">Speaks Tamil, English</div>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">Reliable worker with experience in household work. Demo profile content to showcase layout and interactions.</p>
                </div>

                <div className="bg-card border border-border rounded-2xl p-4">
                  <h4 className="font-medium">Work History</h4>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    <li>Household help - Priya R. (2023 - Present) • ₹8,000/mo</li>
                    <li>Cook - Private family (2020 - 2023) • ₹9,000/mo</li>
                  </ul>
                </div>

                <div className="bg-card border border-border rounded-2xl p-4">
                  <h4 className="font-medium">Reviews</h4>
                  <div className="mt-3 space-y-3">
                    <div className="p-3 bg-background rounded-lg border border-border">
                      <div className="flex justify-between items-start">
                        <div className="font-semibold text-sm">Priya R.</div>
                        <div className="text-sm text-muted-foreground">4.8</div>
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">Punctual and thorough. Highly recommended (demo).</div>
                    </div>
                    <div className="p-3 bg-background rounded-lg border border-border">
                      <div className="flex justify-between items-start">
                        <div className="font-semibold text-sm">Ramesh T.</div>
                        <div className="text-sm text-muted-foreground">4.6</div>
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">Good work quality (demo).</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {showNav && <BottomNav />}
    </div>
  );
};

export default PlaceholderPage;