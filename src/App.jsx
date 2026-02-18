import React, { useState, useEffect } from 'react';
import {
    Search,
    FileText,
    CheckCircle2,
    Clock,
    AlertCircle,
    ArrowRight,
    LayoutDashboard,
    CreditCard,
    ShieldCheck,
    Zap,
    Building2,
    Briefcase,
    Waves,
    Car,
    Award,
    Upload,
    BrainCircuit,
    PieChart,
    FolderLock,
    Download,
    MoreVertical,
    File,
    Filter,
    Lock,
    EyeOff,
    MessageSquare,
    History,
    ShieldAlert,
    Fingerprint,
    Send,
    Users,
    Share2,
    Activity,
    BarChart3
} from 'lucide-react';

const SERVICES = [
    { id: 'business', name: 'Business Permit', icon: Briefcase, description: 'LLC, Corporation, and local business licenses.', docs: ['ID', 'Tax Return', 'Lease Agreement'] },
    { id: 'building', name: 'Building Permit', icon: Building2, description: 'Residential and commercial construction projects.', docs: ['Site Plan', 'Floor Plan', 'Structural Calcs'] },
    { id: 'fishing', name: 'Fishing/Hunting', icon: Waves, description: 'Seasonal and long-term wildlife permits.', docs: ['ID', 'Safety Cert'] },
    { id: 'vehicle', name: 'Vehicle Registration', icon: Car, description: 'Commercial and private vehicle licensing.', docs: ['Title', 'Insurance', 'Smog Check'] },
    { id: 'pro', name: 'Professional Certs', icon: Award, description: 'Medical, law, and engineering certifications.', docs: ['Degree', 'Exam Results', 'Experience Log'] },
];

const VAULT_DOCS = [
    { id: 1, name: 'Passport_Copy_2025.pdf', category: 'Personal', size: '2.4 MB', date: 'Oct 12, 2025', status: 'verified' },
    { id: 2, name: 'Tax_Return_FY24.pdf', category: 'Legal', size: '1.1 MB', date: 'Jan 05, 2026', status: 'verified' },
    { id: 3, name: 'Lease_Agreement_Signed.pdf', category: 'Business', size: '4.8 MB', date: 'Feb 01, 2026', status: 'verified' },
    { id: 4, name: 'Articles_of_Inc.pdf', category: 'Business', size: '840 KB', date: 'Feb 01, 2026', status: 'verified' },
    { id: 5, name: 'Smog_Check_Report.pdf', category: 'Vehicle', size: '320 KB', date: 'Feb 10, 2026', status: 'processing' },
];

const MESSAGES = [
    { id: 1, sender: 'Dept. of Commerce', subject: 'Business Permit #GP-88219 Update', preview: 'We have successfully verified your lease agreement. No further action is required.', time: '2h ago', unread: true },
    { id: 2, sender: 'Identity Engine', subject: 'Biometric Re-verification', preview: 'A new biometric hash was generated for your Digital ID at 10:42 AM.', time: '5h ago', unread: false },
];

const AUDIT_LOGS = [
    { id: 1, event: 'Vault Access', detail: 'AI Engine accessed Tax_Return_FY24.pdf for Business Permit', time: 'Feb 17, 14:15:22', type: 'access' },
    { id: 2, event: 'Identity Sync', detail: 'Cross-departmental record sync performed via Digital ID', time: 'Feb 17, 13:02:11', type: 'sync' },
    { id: 3, event: 'Security Alert', detail: 'New login detected from IP 192.168.1.45 (Authorized)', time: 'Feb 16, 09:44:55', type: 'alert' },
    { id: 4, event: 'Encryption Key Rotation', detail: 'Vault HSM keys rotated automatically', time: 'Feb 15, 00:00:01', type: 'security' },
];

const App = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [selectedService, setSelectedService] = useState(null);
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [loadingText, setLoadingText] = useState('Analyzing Profile...');
    const [prediction, setPrediction] = useState(null);
    const [vaultCategory, setVaultCategory] = useState('All');

    const simulateAI = () => {
        setLoading(true);
        setLoadingText('Cross-referencing Vault Documents...');
        // Stage 1: Identity & Record Sync
        setTimeout(() => {
            setLoadingText('Finalizing Secure Submission...');
            // Stage 2: Cross-referencing Vault Documents
            setTimeout(() => {
                setLoading(false);
                setPrediction({
                    eligibility: 98,
                    time: '3-5 business days',
                    department: 'Dept. of Commerce & Licensing',
                    missing: []
                });
                setStep(3);
            }, 1500);
        }, 1500);
    };

    const getVaultDocForRequirement = (req) => {
        const docMap = {
            'ID': 'Passport_Copy_2025.pdf',
            'Tax Return': 'Tax_Return_FY24.pdf',
            'Lease Agreement': 'Lease_Agreement_Signed.pdf',
            'Site Plan': null,
            'Title': null,
            'Degree': null
        };
        return docMap[req] || null;
    };

    const handleContinue = () => {
        setLoading(true);
        setLoadingText('Scanning Global Records...');
        setStep(2);
        setTimeout(() => {
            setLoading(false);
        }, 1800);
    };

    const filteredDocs = vaultCategory === 'All'
        ? VAULT_DOCS
        : VAULT_DOCS.filter(d => d.category === vaultCategory);

    return (
        <div className="app-container gradient-bg">
            {/* Navigation */}
            <nav className="glass" style={{
                display: 'flex',
                alignItems: 'center',
                padding: '1rem 2rem',
                position: 'sticky',
                top: 0,
                zIndex: 100,
                borderBottom: '1px solid var(--border)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                        padding: '0.5rem',
                        borderRadius: '8px'
                    }}>
                        <BrainCircuit size={24} color="white" />
                    </div>
                    <span style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
                        GovEngine <span className="gradient-text">AI</span>
                    </span>
                </div>

                <div style={{ marginLeft: 'auto', display: 'flex', gap: '2rem' }}>
                    <button onClick={() => setActiveTab('dashboard')} className={`btn ${activeTab === 'dashboard' ? 'text' : 'text-muted'}`} style={{ background: 'transparent', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><LayoutDashboard size={18} />Dashboard</button>
                    <button onClick={() => setActiveTab('apply')} className={`btn ${activeTab === 'apply' ? 'text' : 'text-muted'}`} style={{ background: 'transparent', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Zap size={18} />Apply</button>
                    <button onClick={() => setActiveTab('vault')} className={`btn ${activeTab === 'vault' ? 'text' : 'text-muted'}`} style={{ background: 'transparent', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FolderLock size={18} />Vault</button>
                    <button onClick={() => setActiveTab('inbox')} className={`btn ${activeTab === 'inbox' ? 'text' : 'text-muted'}`} style={{ background: 'transparent', display: 'flex', alignItems: 'center', gap: '0.5rem', position: 'relative' }}>
                        <MessageSquare size={18} />Inbox
                        {MESSAGES.some(m => m.unread) && <span style={{ position: 'absolute', top: -4, right: -4, width: 8, height: 8, background: 'var(--accent)', borderRadius: '50%' }}></span>}
                    </button>
                    <button onClick={() => setActiveTab('identity')} className={`btn ${activeTab === 'identity' ? 'text' : 'text-muted'}`} style={{ background: 'transparent', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Fingerprint size={18} />Identity</button>
                    <button onClick={() => setActiveTab('activity')} className={`btn ${activeTab === 'activity' ? 'text' : 'text-muted'}`} style={{ background: 'transparent', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><History size={18} />Logs</button>
                </div>

                <div style={{ marginLeft: '2rem' }}>
                    <img src="https://ui-avatars.com/api/?name=User&background=2563eb&color=fff" style={{ width: 40, height: 40, borderRadius: '50%' }} alt="User" />
                </div>
            </nav>

            <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%', flex: 1 }}>

                {activeTab === 'inbox' && (
                    <div className="animate-fade-in">
                        <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Secure <span className="gradient-text">Messaging</span></h1>
                                <p style={{ color: 'var(--text-muted)' }}>End-to-end encrypted communication with government officials.</p>
                            </div>
                            <div className="badge badge-success" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <ShieldCheck size={14} /> Encrypted Session
                            </div>
                        </header>

                        <div className="card glass" style={{ padding: 0, overflow: 'hidden' }}>
                            {MESSAGES.map(msg => (
                                <div key={msg.id} style={{
                                    padding: '1.5rem',
                                    borderBottom: '1px solid var(--border)',
                                    cursor: 'pointer',
                                    background: msg.unread ? 'rgba(37, 99, 235, 0.05)' : 'transparent',
                                    transition: 'all 0.2s',
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: '1.5rem'
                                }}>
                                    <div style={{ padding: '0.75rem', background: 'var(--surface-lighter)', borderRadius: '12px', color: 'var(--primary)' }}>
                                        <MessageSquare size={20} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                            <span style={{ fontWeight: 700, fontSize: '1rem' }}>{msg.sender}</span>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{msg.time}</span>
                                        </div>
                                        <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9375rem' }}>{msg.subject}</h4>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>{msg.preview}</p>
                                    </div>
                                    {msg.unread && <div style={{ width: 10, height: 10, background: 'var(--accent)', borderRadius: '50%', marginTop: '0.5rem' }}></div>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'activity' && (
                    <div className="animate-fade-in">
                        <header style={{ marginBottom: '2rem' }}>
                            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Audit <span className="gradient-text">Logs</span></h1>
                            <p style={{ color: 'var(--text-muted)' }}>Immutable ledger of every data access and security event on your account.</p>
                        </header>

                        <div className="card glass" style={{ padding: '1.5rem' }}>
                            <div className="file-list">
                                {AUDIT_LOGS.map(log => (
                                    <div key={log.id} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '1rem',
                                        padding: '1rem',
                                        borderBottom: '1px solid var(--border)',
                                        fontSize: '0.875rem'
                                    }}>
                                        <div style={{
                                            padding: '0.5rem',
                                            background: log.type === 'alert' ? 'rgba(239, 68, 68, 0.1)' : 'var(--surface-lighter)',
                                            borderRadius: '8px',
                                            color: log.type === 'alert' ? 'var(--error)' : 'var(--primary)'
                                        }}>
                                            {log.type === 'alert' ? <ShieldAlert size={18} /> : (log.type === 'sync' ? <Fingerprint size={18} /> : <History size={18} />)}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: 600, marginBottom: '0.125rem' }}>{log.event}</div>
                                            <div className="text-muted" style={{ fontSize: '0.8125rem' }}>{log.detail}</div>
                                        </div>
                                        <div className="text-muted" style={{ fontSize: '0.75rem' }}>{log.time}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'identity' && (
                    <div className="animate-fade-in">
                        <header style={{ marginBottom: '2.5rem' }}>
                            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Mobile <span className="gradient-text">Identity Key</span></h1>
                            <p style={{ color: 'var(--text-muted)' }}>Hardware-backed biometric authentication for instant government services.</p>
                        </header>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
                            <div className="card glass" style={{ padding: '2rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
                                    <div style={{
                                        width: '64px',
                                        height: '64px',
                                        background: 'rgba(37, 99, 235, 0.1)',
                                        borderRadius: '16px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--primary)'
                                    }}>
                                        <Fingerprint size={32} />
                                    </div>
                                    <div>
                                        <h3 style={{ margin: 0 }}>iPhone 15 Pro - "Laura's Key"</h3>
                                        <p style={{ margin: 0, color: 'var(--success)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                            <span style={{ width: 8, height: 8, background: 'var(--success)', borderRadius: '50%' }}></span>
                                            Active & Secure In Secure Enclave
                                        </p>
                                    </div>
                                    <button className="btn btn-secondary" style={{ marginLeft: 'auto' }}>Re-Sync</button>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <div className="card" style={{ background: 'var(--surface-lighter)', border: 'none' }}>
                                        <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', marginBottom: '1rem' }}>
                                            <ShieldCheck size={16} className="text-primary" /> Security Features
                                        </h4>
                                        <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                                            <li style={{ marginBottom: '0.5rem' }}>• Hardware-Backed AES-256</li>
                                            <li style={{ marginBottom: '0.5rem' }}>• Biometric-Only Activation</li>
                                            <li>• Zero-Knowledge Auth</li>
                                        </ul>
                                    </div>
                                    <div className="card" style={{ background: 'var(--surface-lighter)', border: 'none' }}>
                                        <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', marginBottom: '1rem' }}>
                                            <Zap size={16} className="text-accent" /> Rapid Scans
                                        </h4>
                                        <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                                            <li style={{ marginBottom: '0.5rem' }}>• QR One-Touch Login</li>
                                            <li style={{ marginBottom: '0.5rem' }}>• NFC Offline Proofs</li>
                                            <li>• Multi-Agency Sync</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="card glass" style={{ padding: '1.5rem' }}>
                                <h4 style={{ marginBottom: '1.5rem' }}>Identity Settings</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {[
                                        { label: 'Require Biometrics', desc: 'Ask for FaceID on every auth', default: true },
                                        { label: 'Cloud Backup', desc: 'Encrypted shard in Vault', default: true },
                                        { label: 'Offline Mode', desc: 'Secure proof via Bluetooth', default: false },
                                    ].map((item, i) => (
                                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div>
                                                <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>{item.label}</div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                                            </div>
                                            <div style={{
                                                width: '40px',
                                                height: '20px',
                                                background: item.default ? 'var(--primary)' : 'var(--border)',
                                                borderRadius: '10px',
                                                position: 'relative'
                                            }}>
                                                <div style={{
                                                    width: '16px',
                                                    height: '16px',
                                                    background: 'white',
                                                    borderRadius: '50%',
                                                    position: 'absolute',
                                                    top: '2px',
                                                    left: item.default ? '22px' : '2px',
                                                    transition: 'all 0.2s'
                                                }}></div>
                                            </div>
                                        </div>
                                    ))}
                                    <button className="btn btn-secondary" style={{ marginTop: '1.5rem', color: 'var(--error)', borderColor: 'rgba(239, 68, 68, 0.2)', width: '100%' }}>
                                        <ShieldAlert size={16} /> Revoke All Access
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="card glass" style={{ marginTop: '2rem' }}>
                            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <Clock size={20} className="text-primary" /> Recent Identity Auth
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                {[
                                    { app: 'GovEngine Dashboard', action: 'NFC Pair', time: '10 mins ago', status: 'Success' },
                                    { app: 'Dept. of Commerce', action: 'Vault Unlock', time: '2 hours ago', status: 'Success' },
                                    { app: 'Airport Checkpoint-B', action: 'Identity Proof', time: 'Yesterday', status: 'Success' }
                                ].map((auth, i) => (
                                    <div key={i} style={{
                                        padding: '1rem 0',
                                        borderBottom: i === 2 ? 'none' : '1px solid var(--border)',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}>
                                        <div>
                                            <div style={{ fontWeight: 600 }}>{auth.app}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{auth.action} • {auth.time}</div>
                                        </div>
                                        <div className="badge badge-success">{auth.status}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'dashboard' && (
                    <div className="animate-fade-in">
                        <header style={{ marginBottom: '2rem' }}>
                            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome back, <span className="gradient-text">Laura</span>.</h1>
                            <p style={{ color: 'var(--text-muted)' }}>You have 2 active applications and 1 requirement update pending.</p>
                        </header>

                        <div className="card glass" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '0.75rem', borderRadius: '12px' }}>
                                    <Share2 size={24} className="text-primary" />
                                </div>
                                <div>
                                    <h3 style={{ margin: 0 }}>Cross-Departmental Collaboration</h3>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>Active multi-agency review for Business Permit #GP-88219</p>
                                </div>
                                <div className="badge badge-primary" style={{ marginLeft: 'auto' }}>3 Agencies Active</div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                                {[
                                    { dept: 'Commerce', status: 'Approved', icon: Briefcase, color: 'var(--success)' },
                                    { dept: 'Taxation', status: 'Verifying', icon: FileText, color: 'var(--warning)' },
                                    { dept: 'Legal', status: 'Pending', icon: ShieldCheck, color: 'var(--text-muted)' }
                                ].map((agency, i) => (
                                    <div key={i} style={{
                                        minWidth: '200px',
                                        padding: '1rem',
                                        background: 'var(--surface-lighter)',
                                        borderRadius: '12px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem'
                                    }}>
                                        <div style={{ color: agency.color }}><agency.icon size={20} /></div>
                                        <div>
                                            <div style={{ fontSize: '0.8125rem', fontWeight: 600 }}>{agency.dept}</div>
                                            <div style={{ fontSize: '0.75rem', color: agency.color }}>{agency.status}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="dashboard-grid">
                            <div className="card glass">
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <div className="badge badge-warning">Processing</div>
                                    <Clock size={18} className="text-muted" />
                                </div>
                                <h3>Business Permit (LLC)</h3>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: '0.5rem 0 1.5rem 0' }}>Application ID: #GP-88219</p>
                                <div style={{ height: '6px', background: 'var(--border)', borderRadius: '3px', marginBottom: '1rem' }}>
                                    <div style={{ width: '65%', height: '100%', background: 'var(--primary)', borderRadius: '3px' }}></div>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                                    <span className="text-muted">Status: Security Review</span>
                                    <span style={{ color: 'var(--primary)' }}>65%</span>
                                </div>
                            </div>

                            <div className="card glass">
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <div className="badge badge-success">Approved</div>
                                    <CheckCircle2 size={18} className="text-success" />
                                </div>
                                <h3>Fishing License (Regional)</h3>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: '0.5rem 0 1.5rem 0' }}>Application ID: #GP-77102</p>
                                <div style={{ height: '6px', background: 'var(--success)', borderRadius: '3px', marginBottom: '1rem', opacity: 0.3 }}>
                                    <div style={{ width: '100%', height: '100%', background: 'var(--success)', borderRadius: '3px' }}></div>
                                </div>
                                <button className="btn btn-secondary" style={{ width: '100%', padding: '0.5rem' }}>Download Permit</button>
                            </div>

                            <div className="card glass" style={{ border: '1px dashed var(--border)', background: 'transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                                <div style={{ background: 'var(--surface)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
                                    <Zap size={24} className="gradient-text" />
                                </div>
                                <p style={{ fontWeight: 600 }}>Start New Request</p>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>AI-powered unified engine</p>
                                <button onClick={() => setActiveTab('apply')} className="btn btn-primary" style={{ marginTop: '1rem' }}>Get Started</button>
                            </div>
                        </div>

                        <div style={{ marginTop: '3rem' }}>
                            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <BrainCircuit className="text-primary" /> AI Insights Preview
                            </h2>
                            <div className="card glass" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', padding: '2rem' }}>
                                <div>
                                    <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>Avg. Approval Time</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>4.2 Days</p>
                                    <p className="text-success" style={{ fontSize: '0.75rem' }}>↓ 15% from last month</p>
                                </div>
                                <div>
                                    <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>Auto-Verification Rate</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>92%</p>
                                    <p className="text-primary" style={{ fontSize: '0.75rem' }}>↑ 3% improvements</p>
                                </div>
                                <div>
                                    <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>Forms Pre-filled</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>1.2M</p>
                                    <p className="text-muted" style={{ fontSize: '0.75rem' }}>Across all depts</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '3rem' }}>
                            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <ShieldCheck className="text-primary" /> Security & Privacy Infrastructure
                            </h2>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                                <div className="card glass" style={{ padding: '1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                        <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '0.75rem', borderRadius: '10px' }}>
                                            <Lock size={20} className="text-primary" />
                                        </div>
                                        <h4 style={{ margin: 0 }}>End-to-End Vault Encryption</h4>
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                                        All documents in your Vault are encrypted using AES-256 GCM. Private keys are stored in a distributed hardware security module (HSM).
                                    </p>
                                </div>

                                <div className="card glass" style={{ padding: '1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                        <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.75rem', borderRadius: '10px' }}>
                                            <EyeOff size={20} className="text-success" />
                                        </div>
                                        <h4 style={{ margin: 0 }}>Zero-Knowledge Verification</h4>
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                                        AI uses Zero-Knowledge Proofs (ZKP) to verify eligibility requirements (like age) without ever seeing the raw file content after processing.
                                    </p>
                                </div>

                                <div className="card glass" style={{ padding: '1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                        <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '0.75rem', borderRadius: '10px' }}>
                                            <BrainCircuit size={20} className="text-warning" />
                                        </div>
                                        <h4 style={{ margin: 0 }}>AI Fraud Detection</h4>
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                                        Real-time scanning for document tampering. Every upload is checked against global digital identity hashes to prevent identity theft.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'vault' && (
                    <div className="animate-fade-in vault-container">
                        <header className="vault-header">
                            <div>
                                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Document <span className="gradient-text">Vault</span></h1>
                                <p style={{ color: 'var(--text-muted)' }}>Secure, AI-verified storage for all your government documentation.</p>
                            </div>
                            <button className="btn btn-primary"><Upload size={18} /> Upload New Document</button>
                        </header>

                        <div style={{ display: 'flex', gap: '1.5rem' }}>
                            <div style={{ width: '250px' }}>
                                <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Categories</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    {['All', 'Personal', 'Legal', 'Business', 'Vehicle'].map(cat => (
                                        <button
                                            key={cat}
                                            onClick={() => setVaultCategory(cat)}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.75rem',
                                                padding: '0.75rem',
                                                borderRadius: '8px',
                                                border: 'none',
                                                background: vaultCategory === cat ? 'var(--surface-lighter)' : 'transparent',
                                                color: vaultCategory === cat ? 'var(--primary)' : 'var(--text-muted)',
                                                cursor: 'pointer',
                                                textAlign: 'left',
                                                fontWeight: vaultCategory === cat ? 600 : 400,
                                                transition: 'all 0.2s'
                                            }}
                                        >
                                            <FolderLock size={16} /> {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div style={{ flex: 1 }}>
                                <div className="tab-group" style={{ marginBottom: '1.5rem' }}>
                                    <button className="tab-btn active">All Files</button>
                                    <button className="tab-btn">Verified</button>
                                    <button className="tab-btn">Recent</button>
                                </div>

                                <div className="file-list">
                                    {filteredDocs.map(doc => (
                                        <div key={doc.id} className="file-item">
                                            <div className="file-icon">
                                                <FileText size={20} />
                                            </div>
                                            <div className="file-info">
                                                <span className="file-name">{doc.name}</span>
                                                <span className="file-meta">{doc.category} • {doc.size} • Uploaded {doc.date}</span>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                <div className={`badge ${doc.status === 'verified' ? 'badge-success' : 'badge-warning'}`}>
                                                    {doc.status}
                                                </div>
                                                <button className="btn text-muted" style={{ padding: '0.5rem', background: 'transparent' }}><Download size={18} /></button>
                                                <button className="btn text-muted" style={{ padding: '0.5rem', background: 'transparent' }}><MoreVertical size={18} /></button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="upload-zone" style={{ marginTop: '2rem' }}>
                                    <div style={{ display: 'inline-flex', padding: '1rem', background: 'var(--surface-lighter)', borderRadius: '50%', marginBottom: '1rem' }}>
                                        <Upload size={32} className="text-primary" />
                                    </div>
                                    <h3>Drop files here to verify</h3>
                                    <p className="text-muted" style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>AI will automatically scan, classify, and verify authenticity.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'apply' && (
                    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <button onClick={() => { setActiveTab('dashboard'); setSelectedService(null); setStep(1); }} className="btn text-muted" style={{ padding: 0, marginBottom: '2rem' }}>
                            ← Back to Dashboard
                        </button>

                        {step === 1 && (
                            <>
                                <h1 style={{ marginBottom: '1rem' }}>What do you need to <span className="gradient-text">apply for?</span></h1>
                                <p className="text-muted" style={{ marginBottom: '2.5rem' }}>GovEngine AI unifies dozens of systems. Select a category to begin the intelligent routing process.</p>

                                <div style={{ display: 'grid', gap: '1rem' }}>
                                    {SERVICES.map((s) => (
                                        <div
                                            key={s.id}
                                            className={`card glass ${selectedService?.id === s.id ? 'active' : ''}`}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '1.5rem',
                                                cursor: 'pointer',
                                                borderColor: selectedService?.id === s.id ? 'var(--primary)' : 'var(--border)'
                                            }}
                                            onClick={() => setSelectedService(s)}
                                        >
                                            <div style={{ background: 'var(--surface-lighter)', padding: '1rem', borderRadius: '12px' }}>
                                                <s.icon size={24} color={selectedService?.id === s.id ? 'var(--primary)' : 'white'} />
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <h4 style={{ marginBottom: '0.25rem' }}>{s.name}</h4>
                                                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{s.description}</p>
                                            </div>
                                            <ArrowRight size={20} className="text-muted" />
                                        </div>
                                    ))}
                                </div>

                                <div style={{ marginTop: '2.5rem', textAlign: 'right' }}>
                                    <button
                                        disabled={!selectedService}
                                        className="btn btn-primary"
                                        onClick={handleContinue}
                                        style={{ opacity: selectedService ? 1 : 0.5, cursor: selectedService ? 'pointer' : 'not-allowed' }}
                                    >
                                        Continue to AI Scan
                                    </button>
                                </div>
                            </>
                        )}

                        {step === 2 && (
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ marginBottom: '2rem' }}>
                                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>AI <span className="gradient-text">Eligibility Verification</span></h2>
                                    <p className="text-muted">We're pre-filling your {selectedService.name} form based on your existing government records and scanning for missing requirements.</p>
                                </div>

                                <div className="card glass" style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}>
                                    {loading ? (
                                        <div>
                                            <div className="loader" style={{
                                                width: '48px',
                                                height: '48px',
                                                border: '5px solid var(--border)',
                                                borderTopColor: 'var(--primary)',
                                                borderRadius: '50%',
                                                display: 'inline-block',
                                                animation: 'spin 1s linear infinite',
                                                marginBottom: '1rem'
                                            }}></div>
                                            <p style={{ fontWeight: 600 }}>{loadingText}</p>
                                            <p className="text-muted" style={{ fontSize: '0.875rem' }}>Checking cross-departmental records</p>
                                        </div>
                                    ) : (
                                        <div style={{ textAlign: 'left' }}>
                                            <div style={{ display: 'flex', gap: '2rem' }}>
                                                <div style={{ flex: 1 }}>
                                                    <label className="input-label">Identity Status & Record Sync</label>
                                                    <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '12px', marginBottom: '1.5rem' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--success)', marginBottom: '0.75rem' }}>
                                                            <ShieldCheck size={20} /> <span style={{ fontWeight: 600 }}>Digital ID Verified</span>
                                                        </div>
                                                        <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                                            <span>Full Name: Laura Cruz</span>
                                                            <span>DOB: 05/12/1992</span>
                                                            <span>Tax ID: XXX-XX-8821</span>
                                                            <span>Resident Status: Verified</span>
                                                        </div>
                                                    </div>

                                                    <div className="input-group">
                                                        <label className="input-label">Auto-Parsed Documents (Vault Match)</label>
                                                        {selectedService.docs.map(req => {
                                                            const matchedDoc = getVaultDocForRequirement(req);
                                                            return (
                                                                <div key={req} style={{
                                                                    padding: '0.75rem',
                                                                    marginBottom: '0.5rem',
                                                                    background: matchedDoc ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)',
                                                                    border: matchedDoc ? '1px solid rgba(16, 185, 129, 0.2)' : '1px dashed rgba(239, 68, 68, 0.3)',
                                                                    borderRadius: '8px',
                                                                    display: 'flex',
                                                                    justifyContent: 'space-between',
                                                                    alignItems: 'center'
                                                                }}>
                                                                    <div>
                                                                        <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{req}</span>
                                                                        {matchedDoc && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Source: {matchedDoc}</p>}
                                                                    </div>
                                                                    {matchedDoc ? (
                                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', fontSize: '0.75rem', fontWeight: 600 }}>
                                                                            <CheckCircle2 size={16} /> AUTO-FILLED
                                                                        </div>
                                                                    ) : (
                                                                        <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>Upload</button>
                                                                    )}
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                </div>

                                                <div style={{ width: '300px', padding: '1.5rem', background: 'var(--surface-lighter)', borderRadius: '12px' }}>
                                                    <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                        <BrainCircuit size={18} className="text-primary" /> AI Insights
                                                    </h4>
                                                    <div style={{ marginBottom: '1rem' }}>
                                                        <p className="text-muted" style={{ fontSize: '0.75rem' }}>Eligibilty Score</p>
                                                        <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>98%</div>
                                                    </div>
                                                    <div style={{ marginBottom: '1rem' }}>
                                                        <p className="text-muted" style={{ fontSize: '0.75rem' }}>Predicted Approval</p>
                                                        <div style={{ fontSize: '1rem', fontWeight: 600 }}>3-5 Days</div>
                                                    </div>
                                                    <div>
                                                        <p className="text-muted" style={{ fontSize: '0.75rem' }}>Routed To</p>
                                                        <div style={{ fontSize: '0.875rem' }}>Dept. of Commerce</div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                                                <button className="btn btn-secondary" onClick={() => setStep(1)}>Back</button>
                                                <button className="btn btn-primary" style={{ flex: 1 }} onClick={simulateAI}>Submit Unified Application</button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div style={{ textAlign: 'center', padding: '4rem 0' }} className="animate-fade-in">
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    background: 'rgba(16, 185, 129, 0.1)',
                                    color: 'var(--success)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 2rem auto'
                                }}>
                                    <CheckCircle2 size={40} />
                                </div>
                                <h1 style={{ marginBottom: '1rem' }}>Application Submitted!</h1>
                                <p className="text-muted" style={{ marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem auto' }}>
                                    Your unified application for <strong>{selectedService.name}</strong> has been routed to the correct department.
                                </p>

                                <div className="card glass" style={{ maxWidth: '600px', margin: '0 auto 2.5rem auto', textAlign: 'left', padding: '1.5rem' }}>
                                    <h4 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Activity size={18} className="text-primary" /> Predictive Approval Breakdown
                                    </h4>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                        <div style={{ padding: '1rem', background: 'var(--surface-lighter)', borderRadius: '12px' }}>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Likelihood Factor</div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <div style={{ flex: 1, height: '8px', background: 'var(--border)', borderRadius: '4px' }}>
                                                    <div style={{ width: '95%', height: '100%', background: 'var(--success)', borderRadius: '4px' }}></div>
                                                </div>
                                                <span style={{ fontSize: '0.875rem', fontWeight: 700 }}>95%</span>
                                            </div>
                                            <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>Historical Data Match</p>
                                        </div>
                                        <div style={{ padding: '1rem', background: 'var(--surface-lighter)', borderRadius: '12px' }}>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Risk Assessment</div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <div style={{ flex: 1, height: '8px', background: 'var(--border)', borderRadius: '4px' }}>
                                                    <div style={{ width: '5%', height: '100%', background: 'var(--primary)', borderRadius: '4px' }}></div>
                                                </div>
                                                <span style={{ fontSize: '0.875rem', fontWeight: 700 }}>Low</span>
                                            </div>
                                            <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>Zero-Knowledge Verified</p>
                                        </div>
                                    </div>
                                    <div style={{ marginTop: '1.5rem', padding: '1rem', borderTop: '1px solid var(--border)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                                                <BarChart3 size={18} className="text-primary" />
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>AI Performance Insight</div>
                                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Unified submission reduced verification time by 72 hours.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                                    <button className="btn btn-primary" onClick={() => setActiveTab('dashboard')}>View Dashboard</button>
                                    <button className="btn btn-secondary">Download Receipt</button>
                                </div>
                            </div>
                        )}
                    </div>
                )
                }
            </main >

            <footer className="glass" style={{ padding: '2rem', textAlign: 'center', borderTop: '1px solid var(--border)', marginTop: 'auto' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    &copy; 2026 GovEngine AI. Secure, Unified, Intelligent.
                </p>
            </footer>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .active {
          border-color: var(--primary) !important;
          background: rgba(37, 99, 235, 0.05) !important;
        }
      ` }} />
        </div >
    );
};

export default App;
