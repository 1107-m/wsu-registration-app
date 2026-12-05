import { useMemo, useState } from 'react'

type View = 'dashboard' | 'search' | 'details' | 'review' | 'confirmation' | 'classes' | 'help'
type IconName =
  | 'arrow'
  | 'book'
  | 'calendar'
  | 'check'
  | 'chevron'
  | 'clock'
  | 'help'
  | 'home'
  | 'info'
  | 'menu'
  | 'search'
  | 'trash'
  | 'user'
  | 'warning'
  | 'x'

type Course = {
  id: string
  code: string
  title: string
  subject: string
  level: string
  section: string
  instructor: string
  days: string
  time: string
  location: string
  seats: number
  capacity: number
  credits: number
  description: string
  prerequisite: string
  prerequisiteMet: boolean
}

const courses: Course[] = [
  {
    id: 'comm-1020',
    code: 'COMM 1020',
    title: 'Principles of Public Speaking',
    subject: 'Communication',
    level: '1000',
    section: 'Section 21452 · 001',
    instructor: 'Dr. Maya Patel',
    days: 'Mon, Wed',
    time: '10:30–11:45 AM',
    location: 'Elizabeth Hall 229',
    seats: 8,
    capacity: 28,
    credits: 3,
    description:
      'Develop practical skills in audience analysis, research, organization, delivery, and critical listening through a variety of speaking assignments.',
    prerequisite: 'No prerequisites',
    prerequisiteMet: true,
  },
  {
    id: 'math-1050',
    code: 'MATH 1050',
    title: 'College Algebra',
    subject: 'Mathematics',
    level: '1000',
    section: 'Section 20781 · 003',
    instructor: 'Prof. Liam Hernandez',
    days: 'Tue, Thu',
    time: '9:00–10:15 AM',
    location: 'Tracy Hall Science Center 120',
    seats: 3,
    capacity: 30,
    credits: 4,
    description:
      'Functions, graphs, polynomial and rational expressions, exponential and logarithmic functions, and systems of equations.',
    prerequisite: 'Math placement score of 3 or higher, or MATH 1010 with C or better',
    prerequisiteMet: true,
  },
  {
    id: 'cs-2550',
    code: 'CS 2550',
    title: 'Introduction to Database Design',
    subject: 'Computer Science',
    level: '2000',
    section: 'Section 22016 · 002',
    instructor: 'Dr. Sara Kim',
    days: 'Mon, Wed',
    time: '1:30–2:45 PM',
    location: 'Noorda Engineering 318',
    seats: 12,
    capacity: 24,
    credits: 3,
    description:
      'An introduction to relational database design, data modeling, SQL, normalization, and application-level database integration.',
    prerequisite: 'CS 1410 with a grade of C or better',
    prerequisiteMet: false,
  },
  {
    id: 'hist-1700',
    code: 'HIST 1700',
    title: 'American Civilization',
    subject: 'History',
    level: '1000',
    section: 'Section 21908 · 090',
    instructor: 'Prof. James Okafor',
    days: 'Online',
    time: 'Asynchronous',
    location: 'Online',
    seats: 19,
    capacity: 35,
    credits: 3,
    description:
      'A broad survey of American political, social, and cultural development from the colonial period to the present.',
    prerequisite: 'No prerequisites',
    prerequisiteMet: true,
  },
]

const initiallySelected = [courses[0]]

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
    calendar: <><path d="M8 2v4M16 2v4M3 10h18" /><rect x="3" y="4" width="18" height="18" rx="2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    help: <><circle cx="12" cy="12" r="9" /><path d="M9.6 9a2.5 2.5 0 1 1 3.8 2.1c-1 .6-1.4 1.1-1.4 2.2M12 17h.01" /></>,
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7h.01" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    trash: <><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14" /><path d="M10 11v6M14 11v6" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    warning: <><path d="M10.3 3.8 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.8a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></>,
    x: <><path d="m6 6 12 12M18 6 6 18" /></>,
  }
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

function StatusPill({ children, tone = 'success' }: { children: React.ReactNode; tone?: 'success' | 'warning' | 'neutral' }) {
  return (
    <span className={`status-pill ${tone}`}>
      {tone === 'success' && <Icon name="check" size={14} />}
      {tone === 'warning' && <Icon name="warning" size={14} />}
      {children}
    </span>
  )
}

function App() {
  const [view, setView] = useState<View>('dashboard')
  const [selected, setSelected] = useState<Course[]>(initiallySelected)
  const [registered, setRegistered] = useState<Course[]>([])
  const [detailCourse, setDetailCourse] = useState<Course>(courses[0])
  const [query, setQuery] = useState('')
  const [subject, setSubject] = useState('All subjects')
  const [level, setLevel] = useState('All levels')
  const [openSeats, setOpenSeats] = useState(true)
  const [mobileNav, setMobileNav] = useState(false)
  const [notice, setNotice] = useState('')
  const [registrationError, setRegistrationError] = useState<Course | null>(null)

  const totalCredits = selected.reduce((sum, course) => sum + course.credits, 0)
  const filteredCourses = useMemo(() => {
    const text = query.trim().toLowerCase()
    return courses.filter(
      (course) =>
        (!text || `${course.code} ${course.title} ${course.instructor}`.toLowerCase().includes(text)) &&
        (subject === 'All subjects' || course.subject === subject) &&
        (level === 'All levels' || course.level === level) &&
        (!openSeats || course.seats > 0),
    )
  }, [query, subject, level, openSeats])

  function navigate(next: View) {
    setView(next)
    setMobileNav(false)
    setNotice('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function addCourse(course: Course) {
    if (selected.some((item) => item.id === course.id)) return
    setSelected((current) => [...current, course])
    setNotice(`${course.code} was added to your selected courses. You are not registered yet.`)
  }

  function removeCourse(id: string) {
    const removed = selected.find((course) => course.id === id)
    setSelected((current) => current.filter((course) => course.id !== id))
    setNotice(removed ? `${removed.code} was removed from your selected courses.` : '')
  }

  function openDetails(course: Course) {
    setDetailCourse(course)
    navigate('details')
  }

  function submitRegistration() {
    const blocked = selected.find((course) => !course.prerequisiteMet)
    if (blocked) {
      setRegistrationError(blocked)
      navigate('help')
      return
    }
    setRegistered(selected)
    setRegistrationError(null)
    navigate('confirmation')
  }

  const primaryNav = [
    { label: 'Register for Classes', target: 'dashboard' as View },
    { label: 'My Classes', target: 'classes' as View },
    { label: 'Help & Support', target: 'help' as View },
  ]

  const registerActive = ['dashboard', 'search', 'details', 'review', 'confirmation'].includes(view)

  return (
    <div className="min-h-screen bg-white text-[#4a494d]">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <header className="site-header">
        <div className="utility-bar">
          <div className="page-shell utility-inner">
            <nav aria-label="University resources">
              <a href="https://www.weber.edu/azindex/" target="_blank" rel="noreferrer">A–Z Index</a>
              <a href="https://apps.weber.edu/calendars/" target="_blank" rel="noreferrer">Calendar</a>
              <a href="https://weber.instructure.com/" target="_blank" rel="noreferrer">Canvas</a>
              <a href="https://portalapps.weber.edu/directory/" target="_blank" rel="noreferrer">Employee Directory</a>
              <a href="https://www.weber.edu/map" target="_blank" rel="noreferrer">Maps</a>
              <a href="https://www.weber.edu/wsuonline/" target="_blank" rel="noreferrer">Online Degrees</a>
            </nav>
            <a className="eweber-link" href="https://portalapps.weber.edu/eweber/" target="_blank" rel="noreferrer">eWeber</a>
          </div>
        </div>
        <div className="university-header">
          <div className="page-shell brand-bar">
            <button className="brand" onClick={() => navigate('dashboard')} aria-label="Weber State University registration home">
              <img src="/assets/wsu-logo.svg" alt="Weber State University" />
            </button>
            <div className="app-name">Register for Classes</div>
            <div className="profile">
              <span className="profile-icon"><Icon name="user" size={18} /></span>
              <span><small>STUDENT</small><b>Jordan Lee</b></span>
            </div>
            <button className="mobile-menu" onClick={() => setMobileNav(!mobileNav)} aria-expanded={mobileNav} aria-label="Toggle primary navigation">
              <Icon name={mobileNav ? 'x' : 'menu'} />
            </button>
          </div>
        </div>
        <nav className={`primary-nav ${mobileNav ? 'open' : ''}`} aria-label="Primary navigation">
          <div className="page-shell">
            {primaryNav.map((item) => {
              const active = item.target === 'dashboard' ? registerActive : view === item.target
              return <button key={item.label} className={active ? 'active' : ''} onClick={() => navigate(item.target)} aria-current={active ? 'page' : undefined}>{item.label}</button>
            })}
          </div>
        </nav>
      </header>

      <main id="main-content">
        {notice && (
          <div className="toast" role="status">
            <span><Icon name="check" size={18} /></span>
            <p>{notice}</p>
            <button onClick={() => setNotice('')} aria-label="Dismiss notification"><Icon name="x" size={18} /></button>
          </div>
        )}

        {view === 'dashboard' && (
          <>
            <section className="hero">
              <div className="page-shell hero-inner">
                <div>
                  <p className="eyebrow purple">STUDENT REGISTRATION</p>
                  <h1>Register for Classes</h1>
                  <p><b>Welcome, Jordan.</b> Build your schedule, review your choices, and register with confidence.</p>
                  <button className="button primary" onClick={() => navigate('search')}><Icon name="search" size={18} />Find classes</button>
                </div>
                <div className="term-card">
                  <div className="term-icon"><Icon name="calendar" size={25} /></div>
                  <div><small>CURRENT TERM</small><h2>Spring 2026</h2><p>January 12 – April 24</p></div>
                  <button aria-label="Change academic term"><Icon name="chevron" size={20} /></button>
                </div>
              </div>
            </section>
            <div className="page-shell dashboard-grid">
              <section className="main-column" aria-labelledby="reg-overview">
                <div className="section-heading">
                  <div><p className="eyebrow purple">REGISTRATION OVERVIEW</p><h2 id="reg-overview">Your registration</h2></div>
                  <StatusPill>Registration open</StatusPill>
                </div>
                <div className="step-card">
                  <div className="step-progress" aria-label="Registration progress, step 1 of 3">
                    <div className="progress-item current"><span>1</span><b>Select courses</b></div>
                    <div className="progress-line" />
                    <div className="progress-item"><span>2</span><b>Review</b></div>
                    <div className="progress-line" />
                    <div className="progress-item"><span>3</span><b>Submit</b></div>
                  </div>
                  <div className="step-content">
                    <span className="round-icon"><Icon name="book" size={22} /></span>
                    <div><h3>Choose classes for your schedule</h3><p>Search the Spring 2026 catalog and add courses to your selected list.</p></div>
                    <button className="text-link" onClick={() => navigate('search')}>Search courses <Icon name="arrow" size={17} /></button>
                  </div>
                </div>
                <div className="notice-card">
                  <Icon name="info" size={22} />
                  <div><h3>Priority registration reminder</h3><p>Your registration window is open through January 16. Register early for the best course availability.</p></div>
                </div>
              </section>
              <aside className="selected-summary" aria-labelledby="selected-heading">
                <div className="summary-title"><div><p className="eyebrow purple">YOUR SCHEDULE</p><h2 id="selected-heading">Selected courses</h2></div><span>{selected.length}</span></div>
                {selected.length ? (
                  <div className="mini-course-list">
                    {selected.map((course) => (
                      <div className="mini-course" key={course.id}>
                        <div><b>{course.code}</b><span>{course.title}</span><small><Icon name="clock" size={13} /> {course.days} · {course.time}</small></div>
                        <strong>{course.credits} cr</strong>
                      </div>
                    ))}
                  </div>
                ) : <p className="empty-state">No courses selected yet.</p>}
                <div className="credit-total"><span>Total selected credits</span><b>{totalCredits}</b></div>
                <div className="not-registered"><Icon name="info" size={18} /><p><b>Not registered yet.</b> Adding a course only saves it to this list.</p></div>
                <button className="button primary wide" disabled={!selected.length} onClick={() => navigate('review')}>Review selected courses <Icon name="arrow" size={18} /></button>
              </aside>
              <section className="quick-actions" aria-labelledby="quick-heading">
                <div className="section-heading"><div><p className="eyebrow purple">SHORTCUTS</p><h2 id="quick-heading">Quick actions</h2></div></div>
                <div className="action-grid">
                  <button onClick={() => navigate('search')}><span><Icon name="search" /></span><div><b>Find a course</b><small>Search by subject, code, or title</small></div><Icon name="chevron" /></button>
                  <button onClick={() => navigate('classes')}><span><Icon name="calendar" /></span><div><b>View my classes</b><small>See your registered schedule</small></div><Icon name="chevron" /></button>
                  <button onClick={() => navigate('help')}><span><Icon name="help" /></span><div><b>Get registration help</b><small>Answers and troubleshooting</small></div><Icon name="chevron" /></button>
                </div>
              </section>
            </div>
          </>
        )}

        {view === 'search' && (
          <div className="page-shell inner-page">
            <Breadcrumb items={['Register for Classes', 'Course Search']} onHome={() => navigate('dashboard')} />
            <div className="page-intro"><div><p className="eyebrow purple">SPRING 2026</p><h1>Find classes</h1><p>Search the course catalog and add classes to your selected list.</p></div><SelectionButton count={selected.length} onClick={() => navigate('review')} /></div>
            <section className="filter-card" aria-labelledby="search-filters">
              <h2 id="search-filters" className="sr-only">Course search filters</h2>
              <label className="search-field"><span>Course name, subject, or code</span><div><Icon name="search" size={19} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “COMM 1020” or “database”" /></div></label>
              <label><span>Academic term</span><select defaultValue="Spring 2026"><option>Spring 2026</option><option>Summer 2026</option><option>Fall 2026</option></select></label>
              <label><span>Subject</span><select value={subject} onChange={(e) => setSubject(e.target.value)}><option>All subjects</option><option>Communication</option><option>Computer Science</option><option>History</option><option>Mathematics</option></select></label>
              <label><span>Course level</span><select value={level} onChange={(e) => setLevel(e.target.value)}><option>All levels</option><option>1000</option><option>2000</option></select></label>
              <label className="checkbox-label"><input type="checkbox" checked={openSeats} onChange={(e) => setOpenSeats(e.target.checked)} /><span>Show classes with open seats only</span></label>
              <button className="button secondary" onClick={() => { setQuery(''); setSubject('All subjects'); setLevel('All levels') }}>Clear filters</button>
            </section>
            <div className="results-heading"><div><h2>{filteredCourses.length} classes found</h2><p>Spring 2026 · Ogden Campus and Online</p></div><select aria-label="Sort course results" defaultValue="Course code"><option>Course code</option><option>Most open seats</option></select></div>
            <div className="course-results">
              {filteredCourses.map((course) => {
                const isSelected = selected.some((item) => item.id === course.id)
                return (
                  <article className="course-card" key={course.id}>
                    <div className="course-main">
                      <div className="course-topline"><span className="course-code">{course.code}</span><StatusPill tone={course.seats <= 3 ? 'warning' : 'success'}>{course.seats} seats open</StatusPill></div>
                      <h3>{course.title}</h3><p className="section-code">{course.section}</p>
                      <div className="course-meta">
                        <span><Icon name="user" size={17} />{course.instructor}</span>
                        <span><Icon name="calendar" size={17} />{course.days}</span>
                        <span><Icon name="clock" size={17} />{course.time}</span>
                        <span><Icon name="home" size={17} />{course.location}</span>
                      </div>
                      {!course.prerequisiteMet && <div className="prereq-note"><Icon name="warning" size={17} /> Prerequisite required — review before adding</div>}
                    </div>
                    <div className="course-actions">
                      <div><b>{course.credits}</b><span style={{ fontSize: "16px" }}>credits</span></div>
                      <button className="button secondary" onClick={() => openDetails(course)}>Course details</button>
                      <button className={`button ${isSelected ? 'selected' : 'primary'}`} disabled={isSelected} onClick={() => addCourse(course)}>
                        {isSelected ? <><Icon name="check" size={17} /> Added</> : 'Add course'}
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        )}

        {view === 'details' && (
          <div className="page-shell inner-page">
            <Breadcrumb items={['Course Search', detailCourse.code]} onHome={() => navigate('search')} />
            <button className="back-link" onClick={() => navigate('search')}>← Back to course search</button>
            <section className="detail-header">
              <div><div className="course-topline"><span className="course-code">{detailCourse.code}</span><StatusPill>{detailCourse.seats} seats open</StatusPill></div><h1>{detailCourse.title}</h1><p>{detailCourse.section} · Spring 2026</p></div>
              <div className="credit-badge"><b>{detailCourse.credits}</b><span>credits</span></div>
            </section>
            <div className="detail-grid">
              <div className="detail-main">
                <section className="content-card"><h2>Course description</h2><p>{detailCourse.description}</p></section>
                <section className="content-card"><h2>Schedule and location</h2><div className="facts-grid"><Fact icon="calendar" label="Meeting days" value={detailCourse.days} /><Fact icon="clock" label="Meeting time" value={detailCourse.time} /><Fact icon="home" label="Location" value={detailCourse.location} /><Fact icon="user" label="Instructor" value={detailCourse.instructor} /></div></section>
                <section className={`content-card prereq-card ${!detailCourse.prerequisiteMet ? 'unmet' : ''}`}>
                  <div className="card-heading-icon"><span><Icon name={detailCourse.prerequisiteMet ? 'check' : 'warning'} /></span><div><h2>Prerequisites</h2><p>{detailCourse.prerequisiteMet ? 'Requirement satisfied' : 'Action may be required'}</p></div></div>
                  <p>{detailCourse.prerequisite}</p>
                  {!detailCourse.prerequisiteMet && <p className="plain-warning"><b>Our records do not show this prerequisite as complete.</b> You may add the course to review it, but registration cannot be completed until this is resolved.</p>}
                </section>
              </div>
              <aside className="enrollment-card">
                <h2>Enrollment</h2><div className="seat-count"><b>{detailCourse.seats}</b><span>of {detailCourse.capacity} seats available</span></div>
                <div className="capacity-bar"><span style={{ width: `${(detailCourse.seats / detailCourse.capacity) * 100}%` }} /></div>
                <p><Icon name="check" size={17} /> No schedule conflict found</p>
                <div className="enroll-divider" />
                <div className="not-registered"><Icon name="info" size={18} /><p><b>Adding is not registering.</b> You’ll submit your official registration after reviewing your list.</p></div>
                <button className="button primary wide" disabled={selected.some((item) => item.id === detailCourse.id)} onClick={() => addCourse(detailCourse)}>
                  {selected.some((item) => item.id === detailCourse.id) ? 'Added to selected courses' : 'Add course to my list'}
                </button>
              </aside>
            </div>
          </div>
        )}

        {view === 'review' && (
          <div className="page-shell inner-page">
            <Breadcrumb items={['Register for Classes', 'Registration Review']} onHome={() => navigate('dashboard')} />
            <div className="page-intro"><div><p className="eyebrow purple">STEP 2 OF 3</p><h1>Review your courses</h1><p>Confirm your selections before you submit your official registration.</p></div></div>
            <div className="review-callout"><span><Icon name="info" /></span><div><h2>You are not registered yet</h2><p>These courses are only in your selected list. Review the details below, then choose <b>Submit registration</b> to officially register.</p></div></div>
            <div className="review-layout">
              <section className="review-list" aria-label="Selected courses">
                {selected.map((course) => (
                  <article key={course.id}>
                    <div><span className="course-code">{course.code}</span><h2>{course.title}</h2><p>{course.section}</p><div className="course-meta"><span><Icon name="calendar" size={17} />{course.days}</span><span><Icon name="clock" size={17} />{course.time}</span><span><Icon name="home" size={17} />{course.location}</span></div>{!course.prerequisiteMet && <div className="prereq-note"><Icon name="warning" size={17} /> Prerequisite will be checked when you submit</div>}</div>
                    <div className="review-actions"><b>{course.credits} credits</b><button onClick={() => removeCourse(course.id)} aria-label={`Remove ${course.code}`}><Icon name="trash" size={18} /> Remove</button></div>
                  </article>
                ))}
                {!selected.length && <div className="content-card empty-state"><h2>Your list is empty</h2><p>Find a course to continue registration.</p><button className="button primary" onClick={() => navigate('search')}>Find classes</button></div>}
              </section>
              <aside className="submit-card">
                <p className="eyebrow purple">REGISTRATION SUMMARY</p><h2>Ready to register?</h2>
                <div className="summary-row"><span>Selected courses</span><b>{selected.length}</b></div>
                <div className="summary-row"><span>Total credits</span><b>{totalCredits}</b></div>
                <div className="summary-row"><span>Term</span><b>Spring 2026</b></div>
                <label className="confirm-check"><input type="checkbox" id="confirm" /><span>I reviewed my courses and understand that submitting will attempt to officially register me.</span></label>
                <button className="button primary wide submit-button" disabled={!selected.length} onClick={submitRegistration}>Submit registration <Icon name="arrow" size={18} /></button>
                <p className="submit-help"><Icon name="info" size={16} /> You’ll see a confirmation or clear next steps after submitting.</p>
              </aside>
            </div>
          </div>
        )}

        {view === 'confirmation' && (
          <div className="page-shell inner-page confirmation-page">
            <section className="success-panel" role="status">
              <span className="success-icon"><Icon name="check" size={36} /></span>
              <p className="eyebrow">REGISTRATION COMPLETE</p><h1>You’re registered, Jordan!</h1>
              <p>Your Spring 2026 registration was submitted successfully. These courses are now part of your official schedule.</p>
              <div><span>Confirmation number</span><b>WSU-260112-1847</b><span>Registered January 8, 2026 at 10:42 AM</span></div>
            </section>
            <section className="confirmation-list"><div className="section-heading"><div><h2>Registered courses</h2><p>{registered.length} courses · {registered.reduce((sum, c) => sum + c.credits, 0)} total credits</p></div><StatusPill>Registered</StatusPill></div>
              {registered.map((course) => <div className="confirmed-course" key={course.id}><span><Icon name="check" size={17} /></span><div><b>{course.code} · {course.title}</b><p>{course.days} · {course.time} · {course.location}</p></div><strong>{course.credits} cr</strong></div>)}
            </section>
            <div className="confirmation-actions"><button className="button primary" onClick={() => navigate('classes')}>View My Classes</button><button className="button secondary" onClick={() => navigate('search')}>Find another class</button></div>
          </div>
        )}

        {view === 'classes' && (
          <div className="page-shell inner-page">
            <Breadcrumb items={['My Classes']} onHome={() => navigate('dashboard')} />
            <div className="page-intro"><div><p className="eyebrow purple">SPRING 2026</p><h1>My classes</h1><p>Your official registration status and current schedule.</p></div><StatusPill>{registered.length ? 'Registration confirmed' : 'Registration open'}</StatusPill></div>
            <section className="content-card class-overview"><div><span className="round-icon"><Icon name="calendar" /></span><div><small>OFFICIALLY REGISTERED</small><h2>{registered.length} courses</h2></div></div><div><span>Total credits</span><b>{registered.reduce((sum, c) => sum + c.credits, 0)}</b></div></section>
            {registered.length ? <div className="course-results">{registered.map((course) => <article className="course-card" key={course.id}><div className="course-main"><div className="course-topline"><span className="course-code">{course.code}</span><StatusPill>Registered</StatusPill></div><h3>{course.title}</h3><div className="course-meta"><span><Icon name="calendar" size={17} />{course.days}</span><span><Icon name="clock" size={17} />{course.time}</span><span><Icon name="home" size={17} />{course.location}</span></div></div><div className="course-actions"><button className="button secondary" onClick={() => openDetails(course)}>View details</button></div></article>)}</div> : <section className="empty-classes"><span><Icon name="book" size={28} /></span><h2>No registered courses yet</h2><p>You have {selected.length} course{selected.length === 1 ? '' : 's'} in your selected list, but you have not submitted registration.</p><button className="button primary" onClick={() => selected.length ? navigate('review') : navigate('search')}>{selected.length ? 'Review selected courses' : 'Find classes'}</button></section>}
          </div>
        )}

        {view === 'help' && (
          <div className="page-shell inner-page">
            <Breadcrumb items={['Help & Support', registrationError ? 'Registration Error' : 'Registration Help']} onHome={() => navigate('dashboard')} />
            {registrationError ? (
              <>
                <section className="error-hero" role="alert"><span><Icon name="warning" size={28} /></span><div><p className="eyebrow">REGISTRATION NEEDS ATTENTION</p><h1>We couldn’t register you for {registrationError.code}</h1><p>Your other selections have not been submitted. Resolve the prerequisite below, then return to your review.</p></div></section>
                <div className="error-layout">
                  <section className="content-card error-detail"><p className="eyebrow purple">WHAT HAPPENED</p><h2>A required course is missing</h2><p><b>{registrationError.code}: {registrationError.title}</b> requires <b>{registrationError.prerequisite}</b>. Our records do not show that requirement as complete, so registration for this course was stopped.</p>
                    <div className="next-steps"><h3>What to do next</h3><ol><li><span>1</span><p><b>Check your academic record</b><br />Confirm whether CS 1410 appears with a grade of C or better.</p></li><li><span>2</span><p><b>If you completed an equivalent course</b><br />Contact your academic advisor to request a prerequisite override.</p></li><li><span>3</span><p><b>Update your selected courses</b><br />Remove this course to submit the rest now, or keep it while you request help.</p></li></ol></div>
                    <div className="help-actions"><button className="button primary" onClick={() => openDetails(registrationError)}>Return to course details</button><button className="button secondary" onClick={() => navigate('review')}>Return to registration review</button></div>
                  </section>
                  <aside className="support-card"><span className="round-icon"><Icon name="help" /></span><h2>Need help?</h2><p>An academic advisor can review transfer credit or help request an override.</p><b>Student Success Center</b><p>Monday–Friday<br />8:00 AM–5:00 PM</p><a href="mailto:advising@weber.edu">advising@weber.edu</a><a href="tel:8016266752">801-626-6752</a></aside>
                </div>
              </>
            ) : (
              <>
                <div className="page-intro"><div><p className="eyebrow purple">HELP & SUPPORT</p><h1>Registration help</h1><p>Find clear answers and next steps for common registration questions.</p></div></div>
                <div className="help-grid">
                  <section className="content-card"><span className="round-icon"><Icon name="book" /></span><h2>Adding vs. registering</h2><p><b>Add course</b> puts a class in your selected list. You are only officially enrolled after reviewing your list and choosing <b>Submit registration</b>.</p><button className="text-link" onClick={() => navigate('review')}>Review my selected courses <Icon name="arrow" size={17} /></button></section>
                  <section className="content-card"><span className="round-icon"><Icon name="warning" /></span><h2>Prerequisite issues</h2><p>If your completed coursework is not recognized, an advisor can review your record and help request an override.</p><a className="text-link" href="mailto:advising@weber.edu">Contact an advisor <Icon name="arrow" size={17} /></a></section>
                  <section className="content-card"><span className="round-icon"><Icon name="calendar" /></span><h2>Schedule conflicts</h2><p>Compare course meeting times and choose another section before you submit your registration.</p><button className="text-link" onClick={() => navigate('search')}>Search course sections <Icon name="arrow" size={17} /></button></section>
                </div>
              </>
            )}
          </div>
        )}
      </main>
      <footer><div className="page-shell"><div className="footer-brand"><img src="/assets/wsu-logo-footer.svg" alt="Weber State University" /></div><p>© 2026 Weber State University · Student Registration Prototype</p><nav aria-label="Footer"><a href="mailto:advising@weber.edu">Contact support</a><button onClick={() => navigate('help')}>Accessibility</button></nav></div></footer>
    </div>
  )
}

function Breadcrumb({ items, onHome }: { items: string[]; onHome: () => void }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb"><button onClick={onHome}>Home</button>{items.map((item) => <span key={item}><Icon name="chevron" size={14} />{item}</span>)}</nav>
}

function SelectionButton({ count, onClick }: { count: number; onClick: () => void }) {
  return <button className="selection-button" onClick={onClick}><span><Icon name="book" /></span><div><small>SELECTED COURSES</small><b>{count} course{count === 1 ? '' : 's'}</b></div><Icon name="chevron" /></button>
}

function Fact({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return <div className="fact"><span><Icon name={icon} size={19} /></span><div><small>{label}</small><b>{value}</b></div></div>
}

export default App
